import Link from 'next/link';
import {
  ArrowUpRight,
  Package,
  Truck,
  DollarSign,
} from 'lucide-react';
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
import { mockRequests, mockCurrentUser } from '@/lib/data';

export default function DashboardPage() {
  const userRequests = mockRequests.filter(
    (req) => req.user.id === mockCurrentUser.id
  );

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight">
          Welcome back, {mockCurrentUser.name}!
        </h1>
        <p className="text-muted-foreground">
          Here's a summary of your SwiftCarry activity.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Requests</CardTitle>
            <Package className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {
                userRequests.filter(
                  (r) => r.status === 'Pending' || r.status === 'In-Transit'
                ).length
              }
            </div>
            <p className="text-xs text-muted-foreground">
              Your items are on their way.
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Deliveries Made</CardTitle>
            <Truck className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">5</div>
            <p className="text-xs text-muted-foreground">+2 this month</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Earnings</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">$125.00</div>
            <p className="text-xs text-muted-foreground">From completed deliveries</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader className="flex flex-row items-center">
          <div className="grid gap-2">
            <CardTitle>Recent Requests</CardTitle>
            <CardDescription>
              A list of your recent delivery requests.
            </CardDescription>
          </div>
          <Button asChild size="sm" className="ml-auto gap-1">
            <Link href="/requests/new">
              New Request
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </Button>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Item</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="hidden md:table-cell">Reward</TableHead>
                <TableHead className="hidden md:table-cell">
                  Destination
                </TableHead>
                <TableHead>
                  <span className="sr-only">Actions</span>
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {userRequests.map((request) => (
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
                      <div className="font-medium">{request.itemDescription}</div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline">{request.status}</Badge>
                  </TableCell>
                  <TableCell className="hidden md:table-cell">
                    ${request.reward.toFixed(2)}
                  </TableCell>
                  <TableCell className="hidden md:table-cell">
                    {request.destination}
                  </TableCell>
                  <TableCell>
                    <Button asChild size="sm" variant="outline">
                      <Link href="#">View Details</Link>
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
