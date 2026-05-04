export interface Customer {
  _id: string;
  userId: string;
  phone: string;
  name?: string;
  tags: string[];
  createdAt: string;
  updatedAt: string;
  totalOrders: number;
  totalSpend: number;
  lastOrder?: string;
}
