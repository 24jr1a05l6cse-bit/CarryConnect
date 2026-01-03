'use client';

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { mockRequests } from '@/lib/data';
import { useToast } from '@/hooks/use-toast';
import { Truck } from 'lucide-react';

export default function CourierRequestsPage() {
  const { toast } = useToast();
  const availableRequests = mockRequests.filter(
    (req) => req.status === 'Pending'
  );

  const handleAcceptRequest = (requestId: string) => {
    toast({
      title: 'Request Accepted!',
      description: 'You can now view this delivery in your dashboard.',
      className: 'bg-accent text-accent-foreground',
    });
    // Here you would typically update the request status in your backend
    console.log(`Accepted request ${requestId}`);
  };

  return (
    <div className="space-y-8">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">
          Available Deliveries
        </h1>
        <p className="text-muted-foreground">
          Find a delivery request that matches your route and earn a reward.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Open Requests</CardTitle>
          <CardDescription>
            These are the most recent requests from users in the community.
          </CardDescription>
        </CardHeader>
        <CardContent>
          {availableRequests.length > 0 ? (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Item</TableHead>
                  <TableHead className="hidden md:table-cell">Route</TableHead>
                  <TableHead className="hidden sm:table-cell">
                    Delivery By
                  </TableHead>
                  <TableHead>Reward</TableHead>
                  <TableHead>
                    <span className="sr-only">Actions</span>
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {availableRequests.map((request) => (
                  <TableRow key={request.id}>
                    <TableCell>
                      <div className="flex items-center gap-4">
                        <Avatar className="hidden h-12 w-12 rounded-md sm:flex">
                          <AvatarImage
                            src={request.itemImage.imageUrl}
                            alt={request.itemDescription}
                            className="rounded-md object-cover"
                          />
                          <AvatarFallback className="rounded-md">
                            {request.itemDescription.charAt(0)}
                          </AvatarFallback>
                        </Avatar>
                        <div className="font-medium">
                          {request.itemDescription}
                        </div>
                      </div>
                    </TableCell>
                    <TableCell className="hidden md:table-cell">
                      {request.origin} &rarr; {request.destination}
                    </TableCell>
                    <TableCell className="hidden sm:table-cell">
                      {request.deliveryBy.toLocaleDateString()}
                    </TableCell>
                    <TableCell>
                      <Badge variant="secondary">
                        ${request.reward.toFixed(2)}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <Button
                        size="sm"
                        onClick={() => handleAcceptRequest(request.id)}
                      >
                        <Truck className="mr-2 h-4 w-4" />
                        Accept
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          ) : (
            <div className="py-16 text-center text-muted-foreground">
              <p>No available delivery requests at the moment.</p>
              <p>Check back later!</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
