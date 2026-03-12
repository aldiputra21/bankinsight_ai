
export interface Merchant {
  id: string;
  name: string;
  region: string;
  rmId: string;
  volume: number;
  transactions: number;
  category: string;
}

export interface Region {
  id: string;
  name: string;
  totalVolume: number;
  merchantCount: number;
}

export interface RM {
  id: string;
  name: string;
  region: string;
  performance: number; // 0-100
  portfolioSize: number;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  chartData?: {
    type: 'bar' | 'line' | 'pie' | 'area';
    data: any[];
    title: string;
    xAxisKey?: string;
    dataKeys: string[];
  };
}
