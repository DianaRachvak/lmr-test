export interface Trade {
    ticker: string;
    quantity: number; // +ve for a BUY, -ve for a SELL
    priceUSD: number;
    portfolioId: number;
}

export interface Portfolio {
    portfolioId: number;
    portfolioName: string;
}