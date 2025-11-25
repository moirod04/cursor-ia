import { api } from './api';
import { IUser } from '../types';

export const login = async (email: string, password: string) => {
  const response = await api.post<{ token: string; user: IUser }>('/auth/login', {
    email,
    password,
  });
  return response.data;
};

export const register = async (email: string, password: string, name: string) => {
  const response = await api.post<{ token: string; user: IUser }>('/auth/register', {
    email,
    password,
    name,
  });
  return response.data;
};

