import { api } from './api';
import { IShippingZone } from '../types';

export const getShippingZones = async (): Promise<IShippingZone[]> => {
  const response = await api.get<IShippingZone[]>('/shipping-zones');
  return response.data;
};

export const getShippingZone = async (id: number): Promise<IShippingZone> => {
  const response = await api.get<IShippingZone>(`/shipping-zones/${id}`);
  return response.data;
};

export const createShippingZone = async (
  zone: Omit<IShippingZone, 'id' | 'created_at' | 'updated_at'>
): Promise<IShippingZone> => {
  const response = await api.post<IShippingZone>('/shipping-zones', zone);
  return response.data;
};

export const updateShippingZone = async (id: number, zone: Partial<IShippingZone>): Promise<IShippingZone> => {
  const response = await api.put<IShippingZone>(`/shipping-zones/${id}`, zone);
  return response.data;
};

export const deleteShippingZone = async (id: number): Promise<void> => {
  await api.delete(`/shipping-zones/${id}`);
};

