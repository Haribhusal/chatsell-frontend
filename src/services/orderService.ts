import axios from 'axios';
import { Order, OrderStatus } from '../types/order';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

const getAuthHeader = () => {
  const token = localStorage.getItem('token');
  return {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };
};

export const getOrders = async (): Promise<Order[]> => {
  const response = await axios.get(`${API_URL}/orders`, getAuthHeader());
  return response.data;
};

export const updateOrderStatus = async (id: string, status: OrderStatus): Promise<Order> => {
  const response = await axios.put(`${API_URL}/orders/${id}/status`, { status }, getAuthHeader());
  return response.data;
};
