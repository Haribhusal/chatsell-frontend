import axios from 'axios';
import { Product, CreateProductInput, UpdateProductInput } from '../types/product';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

const getAuthHeader = () => {
  const token = localStorage.getItem('token');
  return {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };
};

export const getProducts = async (): Promise<Product[]> => {
  const response = await axios.get(`${API_URL}/products`, getAuthHeader());
  return response.data;
};

export const getProduct = async (id: string): Promise<Product> => {
  const response = await axios.get(`${API_URL}/products/${id}`, getAuthHeader());
  return response.data;
};

export const createProduct = async (product: CreateProductInput): Promise<Product> => {
  const response = await axios.post(`${API_URL}/products`, product, getAuthHeader());
  return response.data;
};

export const updateProduct = async (id: string, product: UpdateProductInput): Promise<Product> => {
  const response = await axios.put(`${API_URL}/products/${id}`, product, getAuthHeader());
  return response.data;
};

export const deleteProduct = async (id: string): Promise<void> => {
  await axios.delete(`${API_URL}/products/${id}`, getAuthHeader());
};
