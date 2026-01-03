import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Check } from 'lucide-react';

const benefits = [
  'Earn money on your own schedule.',
  'Travel to new places.',
  'Help people in your community.',
  'Simple and easy-to-use platform.',
];

export default function BecomeCourierPage() {
  return (
    <div className="mx-auto max-w-3xl space-y-8">
      <div className="space-y-2 text-center">
        <h1 className="text-4xl font-bold tracking-tight">
          Become a SwiftCarry Courier
        </h1>
        <p className="text-lg text-muted-foreground">
          Turn your travels into earnings. Deliver items for people in need and
          get paid.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Why Become a Courier?</CardTitle>
          <CardDescription>
            Joining our network of trusted couriers comes with great benefits.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <ul className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {benefits.map((benefit, index) => (
              <li key={index} className="flex items-start gap-3">
                <div className="mt-1 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
                  <Check className="h-3.5 w-3.5" />
                </div>
                <span>{benefit}</span>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>

      <div className="text-center">
        <Button size="lg">Sign Up to Become a Courier</Button>
      </div>
    </div>
  );
}
