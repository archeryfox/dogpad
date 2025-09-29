import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Transaction } from '@/shared/types';

interface TransactionState {
  transactions: Transaction[];
  isLoading: boolean;
  error: string | null;
}

const initialState: TransactionState = {
  transactions: [],
  isLoading: false,
  error: null,
};

const transactionSlice = createSlice({
  name: 'transaction',
  initialState,
  reducers: {
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload;
    },
    
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    },
    
    setTransactions: (state, action: PayloadAction<Transaction[]>) => {
      state.transactions = action.payload;
    },
    
    addTransaction: (state, action: PayloadAction<Transaction>) => {
      state.transactions.push(action.payload);
    },
    
    removeTransaction: (state, action: PayloadAction<number>) => {
      state.transactions = state.transactions.filter(transaction => transaction.id !== action.payload);
    },
    
    clearError: (state) => {
      state.error = null;
    },
  },
});

export const {
  setLoading,
  setError,
  setTransactions,
  addTransaction,
  removeTransaction,
  clearError,
} = transactionSlice.actions;

export default transactionSlice;
