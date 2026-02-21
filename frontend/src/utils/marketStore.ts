import { create } from "zustand";

interface Stock {
    symbol: string;
    name: string;
    price: number;
    change: number;
}

interface marketState {
    stocks: Stock[];
    selectedSymbol: string;
    setSelectedSymbol: (symbol: string) => void;
    updatePrices: () => void;
}

const INITIAL_STOCKS = [
    {symbol: 'AAPL', name: 'Apple Inc', price: 183.48, change: 2.65},
    {symbol: 'TSLA', name: 'Tesla Inc.', price: 246.16, change: -1.98},
    {symbol: 'GOOGL', name: 'Alphabet', price: 138.88, change: 0.92},
    {symbol: 'MSFT', name: 'Microsoft', price: 379.03, change: 1.48},
    {symbol: 'AMZN', name: 'Amazon', price: 175.99, change: -0.57},
    {symbol: 'NVDA', name: 'NVIDIA', price: 504.54, change: 3.78},
    {symbol: 'META', name: 'Meta', price: 385.5, change: 1.68},
    {symbol: 'JPM', name: 'JP Morgan', price: 166.72, change: -0.67},
    {symbol: 'BTC', name: 'Bitcoin', price: 43250, change: 1.2},
    {symbol: 'ETH', name: 'Ethereum', price: 2340, change: -0.4},
]

export const useMarketStore = create<marketState>((set) => ({
  stocks: INITIAL_STOCKS,
  selectedSymbol: 'AAPL',
  setSelectedSymbol: (symbol) => set({ selectedSymbol: symbol }),

  updatePrices: () => set((state) => ({
    stocks: state.stocks.map((stock) => {

      const volatility = 0.005; 
      const move = (Math.random() - 0.5) * volatility; 
      const newPrice = stock.price * (1 + move);
      
      const newChange = stock.change + (move * 100);

      return {
        ...stock,
        price: parseFloat(newPrice.toFixed(2)),
        change: parseFloat(newChange.toFixed(2))
      };
    })
  }))
}));