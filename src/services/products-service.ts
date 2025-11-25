import { api } from './api';
import { IProduct } from '../types';

export const getProducts = async (): Promise<IProduct[]> => {
  const response = await api.get<IProduct[]>('/products');
  return response.data;
};

export const getProduct = async (id: number): Promise<IProduct> => {
  const response = await api.get<IProduct>(`/products/${id}`);
  return response.data;
};

export const createProduct = async (product: Omit<IProduct, 'id' | 'created_at' | 'updated_at'>): Promise<IProduct> => {
  const response = await api.post<IProduct>('/products', product);
  return response.data;
};

export const updateProduct = async (id: number, product: Partial<IProduct>): Promise<IProduct> => {
  const response = await api.put<IProduct>(`/products/${id}`, product);
  return response.data;
};

export const deleteProduct = async (id: number): Promise<void> => {
  await api.delete(`/products/${id}`);
};

