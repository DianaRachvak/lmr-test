import { Trade } from '../models/LmrTestModels';
import { Portfolio } from '../models/LmrTestModels';

async function fetchData<T>(url: string, init?: RequestInit): Promise<T> {
  const res = await fetch(url, init);
  if (!res.ok) throw new Error(`${res.status} ${res.statusText}`);
  return res.json() as Promise<T>;
}

export async function fetchPortfolios(): Promise<Portfolio[]> {
  return fetchData<Portfolio[]>('/portfolios');
}

export async function fetchTrades(ticker?: string): Promise<Trade[]> {
  const url = ticker ? `/trades?ticker=${ticker}` : '/trades';
  return fetchData<Trade[]>(url);
}
