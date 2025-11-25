import { api } from './api';
import { IStats } from '../types';

export const getStats = async (): Promise<IStats> => {
  const response = await api.get<IStats>('/stats');
  return response.data;
};

