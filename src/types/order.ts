import { Product } from './product';

export type OrderStatus = 'pending' | 'confirmed' | 'delivered' | 'cancelled';

export interface OrderProduct {
  productId: Product | string;
  quantity: number;
}

export interface Order {
  _id: string;
  userId: string;
  customerPhone: string;
  products: OrderProduct[];
  totalAmount: number;
  status: OrderStatus;
  address: string;
  createdAt: string;
  updatedAt: string;
}

export interface UpdateOrderStatusInput {
  status: OrderStatus;
}
