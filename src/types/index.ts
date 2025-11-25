export interface IUser {
  id: number;
  email: string;
  name: string;
}

export interface IContact {
  id: number;
  name: string;
  email?: string;
  phone?: string;
  address?: string;
  notes?: string;
  created_at: string;
  updated_at: string;
}

export interface IProduct {
  id: number;
  name: string;
  description?: string;
  price: number;
  stock: number;
  sku?: string;
  created_at: string;
  updated_at: string;
}

export interface IShippingZone {
  id: number;
  name: string;
  description?: string;
  price: number;
  estimated_days?: number;
  active: number;
  created_at: string;
  updated_at: string;
}

export interface IPromotion {
  id: number;
  name: string;
  description?: string;
  discount_percentage?: number;
  discount_amount?: number;
  start_date?: string;
  end_date?: string;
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

