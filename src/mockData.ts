import { Merchant, Region, RM } from './types';

export const regions: Region[] = [
  { id: 'reg-1', name: 'Jakarta Pusat', totalVolume: 1500000000, merchantCount: 450 },
  { id: 'reg-2', name: 'Jakarta Selatan', totalVolume: 2100000000, merchantCount: 620 },
  { id: 'reg-3', name: 'Surabaya', totalVolume: 1200000000, merchantCount: 380 },
  { id: 'reg-4', name: 'Bandung', totalVolume: 950000000, merchantCount: 310 },
  { id: 'reg-5', name: 'Medan', totalVolume: 800000000, merchantCount: 240 },
];

export const rms: RM[] = [
  { id: 'rm-1', name: 'Budi Santoso', region: 'Jakarta Pusat', performance: 85, portfolioSize: 120 },
  { id: 'rm-2', name: 'Siti Aminah', region: 'Jakarta Selatan', performance: 92, portfolioSize: 150 },
  { id: 'rm-3', name: 'Andi Wijaya', region: 'Surabaya', performance: 78, portfolioSize: 95 },
  { id: 'rm-4', name: 'Dewi Lestari', region: 'Bandung', performance: 88, portfolioSize: 110 },
  { id: 'rm-5', name: 'Rian Hidayat', region: 'Jakarta Selatan', performance: 95, portfolioSize: 140 },
];

export const merchants: Merchant[] = [
  { id: 'm-1', name: 'Indomaret Sudirman', region: 'Jakarta Pusat', rmId: 'rm-1', volume: 50000000, transactions: 1200, category: 'Retail' },
  { id: 'm-2', name: 'Alfamart Kemang', region: 'Jakarta Selatan', rmId: 'rm-2', volume: 45000000, transactions: 1100, category: 'Retail' },
  { id: 'm-3', name: 'Starbucks Grand Indonesia', region: 'Jakarta Pusat', rmId: 'rm-1', volume: 120000000, transactions: 3500, category: 'F&B' },
  { id: 'm-4', name: 'H&M Pondok Indah', region: 'Jakarta Selatan', rmId: 'rm-5', volume: 300000000, transactions: 1500, category: 'Fashion' },
  { id: 'm-5', name: 'Restoran Sederhana Surabaya', region: 'Surabaya', rmId: 'rm-3', volume: 80000000, transactions: 2000, category: 'F&B' },
  { id: 'm-6', name: 'Electronic City Bandung', region: 'Bandung', rmId: 'rm-4', volume: 500000000, transactions: 400, category: 'Electronics' },
];
