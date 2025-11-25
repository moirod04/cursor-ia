import { Request, Response, NextFunction } from 'express';
import Database from 'better-sqlite3';

export interface IUser {
  id: number;
  email: string;
  password: string;
  name: string;
  created_at: string;
}

export interface IUserPublic {
  id: number;
  email: string;
  name: string;
}

export interface IContact {
  id: number;
  name: string;
  email: string | null;
  phone: string | null;
  address: string | null;
  notes: string | null;
  created_at: string;
  updated_at: string;
}

export interface IProduct {
  id: number;
  name: string;
  description: string | null;
  price: number;
  stock: number;
  sku: string | null;
  created_at: string;
  updated_at: string;
}

export interface IShippingZone {
  id: number;
  name: string;
  description: string | null;
  price: number;
  estimated_days: number | null;
  active: number;
  created_at: string;
  updated_at: string;
}

export interface IPromotion {
  id: number;
  name: string;
  description: string | null;
  discount_percentage: number | null;
  discount_amount: number | null;
  start_date: string | null;
  end_date: string | null;
  active: number;
  created_at: string;
  updated_at: string;
}

export interface IStats {
  contacts: number;
  products: number;
  shippingZones: number;
  promotions: number;
  activePromotions: number;
  lowStockProducts: number;
  totalProductsValue: number;
}

export interface IAuthRequest extends Request {
  user?: {
    id: number;
    email: string;
  };
}

export interface IRegisterRequest {
  email: string;
  password: string;
  name: string;
}

export interface ILoginRequest {
  email: string;
  password: string;
}

export interface IAuthResponse {
  token: string;
  user: IUserPublic;
}

export interface IErrorResponse {
  error: string;
}

export type DatabaseInstance = Database.Database;

