import axios from 'axios';
import { Customer } from '../types/customer';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

const getAuthHeader = () => {
  const token = localStorage.getItem('token');
  return {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };
};

export const getCustomers = async (): Promise<Customer[]> => {
  const response = await axios.get(`${API_URL}/customers`, getAuthHeader());
  return response.data.data;
};
