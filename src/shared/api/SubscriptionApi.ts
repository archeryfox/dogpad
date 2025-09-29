import { api } from '@/app/providers/api';
import { Subscription, ApiResponse } from '../types';

export const subscriptionApi = api.injectEndpoints({
  endpoints: (builder) => ({
    getSubscriptions: builder.query<Subscription[], void>({
      query: () => '/subscriptions',
      providesTags: ['Subscription'],
    }),
    
    getSubscriptionsByUser: builder.query<Subscription[], number>({
      query: (userId) => `/subscriptions?userId=${userId}`,
      providesTags: ['Subscription'],
    }),
    
    getSubscriptionsByEvent: builder.query<Subscription[], number>({
      query: (eventId) => `/subscriptions?eventId=${eventId}`,
      providesTags: ['Subscription'],
    }),
    
    createSubscription: builder.mutation<Subscription, { eventId: number; userId: number }>({
      query: (data) => ({
        url: '/subscriptions',
        method: 'POST',
        body: data,
      }),
      invalidatesTags: ['Subscription', 'Event'],
    }),
    
    createPaidSubscription: builder.mutation<ApiResponse<{ subscription: Subscription; transaction: any }>, { 
      eventId: number; 
      userId: number; 
      amount: number 
    }>({
      query: (data) => ({
        url: '/subscriptions/paid',
        method: 'POST',
        body: data,
      }),
      invalidatesTags: ['Subscription', 'Transaction', 'Event', 'User'],
    }),
    
    deleteSubscription: builder.mutation<void, number>({
      query: (id) => ({
        url: `/subscriptions/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['Subscription', 'Event'],
    }),
  }),
});

export const {
  useGetSubscriptionsQuery,
  useGetSubscriptionsByUserQuery,
  useGetSubscriptionsByEventQuery,
  useCreateSubscriptionMutation,
  useCreatePaidSubscriptionMutation,
  useDeleteSubscriptionMutation,
} = subscriptionApi;
