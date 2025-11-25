import { api } from './api';
import { IContact } from '../types';

export const getContacts = async (): Promise<IContact[]> => {
  const response = await api.get<IContact[]>('/contacts');
  return response.data;
};

export const getContact = async (id: number): Promise<IContact> => {
  const response = await api.get<IContact>(`/contacts/${id}`);
  return response.data;
};

export const createContact = async (contact: Omit<IContact, 'id' | 'created_at' | 'updated_at'>): Promise<IContact> => {
  const response = await api.post<IContact>('/contacts', contact);
  return response.data;
};

export const updateContact = async (id: number, contact: Partial<IContact>): Promise<IContact> => {
  const response = await api.put<IContact>(`/contacts/${id}`, contact);
  return response.data;
};

export const deleteContact = async (id: number): Promise<void> => {
  await api.delete(`/contacts/${id}`);
};

