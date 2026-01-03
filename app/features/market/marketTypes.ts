export interface Item {
  date: string;
  time: string;
  time_unix: number;
  symbol: string;
  name_en: string;
  name: string;
  price: number;
  change_value: number;
  change_percent: number;
  unit: string;
}

export interface MarketData {
  gold: Item[];
  currency: Item[];
  cryptocurrency: Item[];
}

export interface MarketState {
  data: MarketData | null;
  lastUpdate: number;
  loading: boolean;
  error: string | null;
}
