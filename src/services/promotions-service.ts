import { api } from './api';
import { IPromotion } from '../types';

export const getPromotions = async (): Promise<IPromotion[]> => {
  const response = await api.get<IPromotion[]>('/promotions');
  return response.data;
};

export const getPromotion = async (id: number): Promise<IPromotion> => {
  const response = await api.get<IPromotion>(`/promotions/${id}`);
  return response.data;
};

export const createPromotion = async (
  promotion: Omit<IPromotion, 'id' | 'created_at' | 'updated_at'>
): Promise<IPromotion> => {
  const response = await api.post<IPromotion>('/promotions', promotion);
  return response.data;
};

export const updatePromotion = async (id: number, promotion: Partial<IPromotion>): Promise<IPromotion> => {
  const response = await api.put<IPromotion>(`/promotions/${id}`, promotion);
  return response.data;
};

export const deletePromotion = async (id: number): Promise<void> => {
  await api.delete(`/promotions/${id}`);
};

