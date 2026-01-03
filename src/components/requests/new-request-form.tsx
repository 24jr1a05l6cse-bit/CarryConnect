'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Wand2, Loader2 } from 'lucide-react';

import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Checkbox } from '@/components/ui/checkbox';
import { useToast } from '@/hooks/use-toast';
import {
  calculateTravelerReward,
  type CalculateTravelerRewardOutput,
} from '@/ai/flows/calculate-traveler-reward';

const formSchema = z.object({
  itemDescription: z.string().min(10, {
    message: 'Description must be at least 10 characters.',
  }),
  startLocation: z.string().min(2, 'Start location is required.'),
  endLocation: z.string().min(2, 'End location is required.'),
  distanceMiles: z.coerce.number().min(1, 'Distance must be at least 1 mile.'),
  itemWeightKg: z.coerce.number().min(0.1, 'Weight must be at least 0.1 kg.'),
  isUrgent: z.boolean().default(false),
});

export function NewRequestForm() {
  const [isCalculating, setIsCalculating] = useState(false);
  const [reward, setReward] = useState<CalculateTravelerRewardOutput | null>(
    null
  );
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      itemDescription: '',
      startLocation: '',
      endLocation: '',
      distanceMiles: 100,
      itemWeightKg: 1,
      isUrgent: false,
    },
  });

  async function handleCalculateReward() {
    const values = form.getValues();
    const validation = formSchema.safeParse(values);
    if (!validation.success) {
      form.trigger();
      toast({
        title: 'Please fill in all fields',
        description: 'We need all the details to suggest a fair reward.',
        variant: 'destructive',
      });
      return;
    }

    setIsCalculating(true);
    setReward(null);
    try {
      const result = await calculateTravelerReward(values);
      setReward(result);
    } catch (error) {
      console.error(error);
      toast({
        title: 'Error calculating reward',
        description: 'Could not connect to the AI service. Please try again.',
        variant: 'destructive',
      });
    } finally {
      setIsCalculating(false);
    }
  }

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsSubmitting(true);
    console.log(values);

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));

    toast({
      title: 'Request Submitted!',
      description: 'Your request has been posted and travelers will be notified.',
      className: 'bg-accent text-accent-foreground',
    });

    setIsSubmitting(false);
    form.reset();
    setReward(null);
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        <FormField
          control={form.control}
          name="itemDescription"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Item Description</FormLabel>
              <FormControl>
                <Textarea
                  placeholder="e.g., A box of important documents, about the size of a shoebox."
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <FormField
            control={form.control}
            name="startLocation"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Origin</FormLabel>
                <FormControl>
                  <Input placeholder="New York, NY" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="endLocation"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Destination</FormLabel>
                <FormControl>
                  <Input placeholder="Boston, MA" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <FormField
            control={form.control}
            name="distanceMiles"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Distance (miles)</FormLabel>
                <FormControl>
                  <Input type="number" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="itemWeightKg"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Item Weight (kg)</FormLabel>
                <FormControl>
                  <Input type="number" step="0.1" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <FormField
          control={form.control}
          name="isUrgent"
          render={({ field }) => (
            <FormItem className="flex flex-row items-start space-x-3 space-y-0 rounded-md border p-4">
              <FormControl>
                <Checkbox
                  checked={field.value}
                  onCheckedChange={field.onChange}
                />
              </FormControl>
              <div className="space-y-1 leading-none">
                <FormLabel>This is an urgent delivery</FormLabel>
                <FormDescription>
                  Urgent deliveries are prioritized and may offer a higher reward.
                </FormDescription>
              </div>
            </FormItem>
          )}
        />

        <div className="space-y-4 rounded-lg border bg-card-foreground/5 p-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-semibold">Suggested Reward</h3>
              <p className="text-sm text-muted-foreground">
                Let our AI suggest a fair price for your delivery.
              </p>
            </div>
            <Button
              type="button"
              variant="outline"
              onClick={handleCalculateReward}
              disabled={isCalculating}
            >
              {isCalculating ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : (
                <Wand2 className="mr-2 h-4 w-4" />
              )}
              Calculate
            </Button>
          </div>

          {reward && (
            <div className="rounded-md border border-accent bg-accent/20 p-4">
              <p className="font-bold text-lg text-accent-foreground">
                Suggested Reward: ${reward.rewardAmountUSD.toFixed(2)}
              </p>
              <p className="mt-1 text-sm text-muted-foreground">
                {reward.reasoning}
              </p>
            </div>
          )}
        </div>

        <Button type="submit" className="w-full" disabled={isSubmitting}>
          {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
          Post Request
        </Button>
      </form>
    </Form>
  );
}
