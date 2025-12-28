export const API_URL = 'http://192.168.1.100:8000';
export const METER_ID = 'MTR001';

export interface MeterData {
  balance: number;
  consumption: number;
  status: 'active' | 'blocked';
  dailyUsage: number;
  lastRecharge: string;
  pricePerLiter: number;
}

export interface Recharge {
  id: number;
  date: string;
  amount: number;
  method: 'OM' | 'MOMO';
  status: string;
}

export interface Notification {
  id: number;
  type: 'warning' | 'success' | 'info';
  message: string;
  time: string;
  read: boolean;
}

export interface ConsumptionDay {
  day: string;
  liters: number;
}

export type Tab = 'home' | 'history' | 'notifications' | 'settings';