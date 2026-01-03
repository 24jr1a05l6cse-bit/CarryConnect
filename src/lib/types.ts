import type { ImagePlaceholder } from './placeholder-images';

export type User = {
  id: string;
  name: string;
  avatar: ImagePlaceholder;
  rating: number;
  reviews: number;
};

export type DeliveryRequest = {
  id: string;
  user: User;
  itemDescription: string;
  itemImage: ImagePlaceholder;
  origin: string;
  destination: string;
  deliveryBy: Date;
  reward: number;
  status: 'Pending' | 'In-Transit' | 'Delivered' | 'Cancelled';
  weightKg: number;
  isUrgent: boolean;
};

export type TravelerInfo = {
  id: string;
  user: User;
  route: string; // e.g., "New York to Boston"
  availableDate: Date;
};
