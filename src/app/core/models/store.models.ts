export interface UserProfile {
  id: string;
  email: string;
  name: string;
  roles?: string[];
  shippingAddress?: string;
}

export interface AuthResponse {
  user: UserProfile;
  token: string;
}

export interface Album {
  id: number;
  title?: string;
  name?: string;
  artist?: string;
  band?: string;
  genre?: string;
  releaseYear?: number;
  price: number;
  stock: number;
  image?: string;
  coverUrl?: string;
  imageUrl?: string;
  description?: string;
}

export interface CartItem {
  album: Album;
  quantity: number;
}

export interface Order {
  id: string;
  userId: string;
  totalAmount: number;
  totalItems: number;
  status: 'PENDING' | 'PAID' | 'DELIVERED' | 'CANCELLED';
  shippingAddress: string;
  paid: boolean;
  paidAt?: string;
  createdAt: string;
}
