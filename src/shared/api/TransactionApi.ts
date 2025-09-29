import { api } from '@/app/providers/api';
import { Transaction, ApiResponse } from '../types';

export const transactionApi = api.injectEndpoints({
  endpoints: (builder) => ({
    getTransactions: builder.query<Transaction[], void>({
      query: () => '/transactions',
      providesTags: ['Transaction'],
    }),
    
    getTransactionById: builder.query<Transaction, number>({
      query: (id) => `/transactions/${id}`,
      providesTags: (result, error, id) => [{ type: 'Transaction', id }],
    }),
    
    getTransactionsByUser: builder.query<Transaction[], number>({
      query: (userId) => `/transactions?userId=${userId}`,
      providesTags: ['Transaction'],
    }),
    
    createTransaction: builder.mutation<ApiResponse<{ transaction: Transaction; user: any }>, {
      amount: number;
      userId: number;
      eventId: number;
    }>({
      query: (data) => ({
        url: '/transactions',
        method: 'POST',
        body: data,
      }),
      invalidatesTags: ['Transaction', 'User'],
    }),
    
    createPayment: builder.mutation<ApiResponse<{ transaction: Transaction; user: any }>, {
      amount: number;
      userId: number;
      eventId: number;
    }>({
      query: (data) => ({
        url: '/transactions/payment',
        method: 'POST',
        body: data,
      }),
      invalidatesTags: ['Transaction', 'User', 'Subscription'],
    }),
  }),
});

export const {
  useGetTransactionsQuery,
  useGetTransactionByIdQuery,
  useGetTransactionsByUserQuery,
  useCreateTransactionMutation,
  useCreatePaymentMutation,
} = transactionApi;
