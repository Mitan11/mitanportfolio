import { configureStore } from '@reduxjs/toolkit';
import portfolioReducer, { initializePortfolio } from './slices/portfolioSlice';

export function createPortfolioStore(initialPortfolioData) {
  const portfolioStore = configureStore({
    reducer: {
      portfolio: portfolioReducer,
    },
  });

  if (initialPortfolioData) {
    portfolioStore.dispatch(initializePortfolio(initialPortfolioData));
  }

  return portfolioStore;
}

export const store = createPortfolioStore();
