import type { DeliveryRequest, User, TravelerInfo } from './types';
import { PlaceHolderImages } from './placeholder-images';

const users: User[] = [
  { id: 'user-1', name: 'Alice Johnson', avatar: PlaceHolderImages.find(img => img.id === 'user1')!, rating: 4.8, reviews: 12 },
  { id: 'user-2', name: 'Bob Williams', avatar: PlaceHolderImages.find(img => img.id === 'user2')!, rating: 4.9, reviews: 25 },
  { id: 'user-3', name: 'Charlie Brown', avatar: PlaceHolderImages.find(img => img.id === 'user3')!, rating: 4.5, reviews: 5 },
  { id: 'user-4', name: 'Diana Prince', avatar: PlaceHolderImages.find(img => img.id === 'user4')!, rating: 5.0, reviews: 30 },
];

export const mockRequests: DeliveryRequest[] = [
  {
    id: 'req-1',
    user: users[0],
    itemDescription: 'Urgent prescription medicine',
    itemImage: PlaceHolderImages.find(img => img.id === 'package3')!,
    origin: 'New York, NY',
    destination: 'Boston, MA',
    deliveryBy: new Date(new Date().setDate(new Date().getDate() + 2)),
    reward: 50,
    status: 'Pending',
    weightKg: 0.5,
    isUrgent: true,
  },
  {
    id: 'req-2',
    user: users[1],
    itemDescription: 'Signed legal documents',
    itemImage: PlaceHolderImages.find(img => img.id === 'package2')!,
    origin: 'San Francisco, CA',
    destination: 'Los Angeles, CA',
    deliveryBy: new Date(new Date().setDate(new Date().getDate() + 5)),
    reward: 30,
    status: 'In-Transit',
    weightKg: 0.2,
    isUrgent: false,
  },
  {
    id: 'req-3',
    user: users[2],
    itemDescription: 'A small gift box for a birthday',
    itemImage: PlaceHolderImages.find(img => img.id === 'package1')!,
    origin: 'Chicago, IL',
    destination: 'Detroit, MI',
    deliveryBy: new Date(new Date().setDate(new Date().getDate() + 7)),
    reward: 25,
    status: 'Delivered',
    weightKg: 1.5,
    isUrgent: false,
  },
];

export const mockTravelers: TravelerInfo[] = [
  {
    id: 'travel-1',
    user: users[1],
    route: 'Daily commute from New York, NY to Boston, MA',
    availableDate: new Date(),
  },
  {
    id: 'travel-2',
    user: users[3],
    route: 'Traveling from San Francisco, CA to Los Angeles, CA next week',
    availableDate: new Date(new Date().setDate(new Date().getDate() + 3)),
  },
  {
    id: 'travel-3',
    user: users[0],
    route: 'Road trip from Miami, FL to Orlando, FL this weekend',
    availableDate: new Date(new Date().setDate(new Date().getDate() + 1)),
  },
];

export const mockCurrentUser = users[0];
