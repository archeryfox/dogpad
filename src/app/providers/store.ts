import { configureStore } from '@reduxjs/toolkit';
import authSlice from '@/entities/auth/model/AuthSlice';
import eventSlice from '@/entities/event/model/EventSlice';
import userSlice from '@/entities/user/model/UserSlice';
import categorySlice from '@/entities/category/model/CategorySlice';
import subscriptionSlice from '@/entities/subscription/model/SubscriptionSlice';
import transactionSlice from '@/entities/transaction/model/TransactionSlice';
import venueSlice from '@/entities/venue/model/VenueSlice';
import speakerSlice from '@/entities/speaker/model/SpeakerSlice';
import { api } from './api';

export const store = configureStore({
  reducer: {
    auth: authSlice.reducer,
    event: eventSlice.reducer,
    user: userSlice.reducer,
    category: categorySlice.reducer,
    subscription: subscriptionSlice.reducer,
    transaction: transactionSlice.reducer,
    venue: venueSlice.reducer,
    speaker: speakerSlice.reducer,
    [api.reducerPath]: api.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [api.util.resetApiState.type],
      },
    }).concat(api.middleware),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
