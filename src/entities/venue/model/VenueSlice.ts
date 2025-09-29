import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Venue } from '@/shared/types';

interface VenueState {
  venues: Venue[];
  isLoading: boolean;
  error: string | null;
}

const initialState: VenueState = {
  venues: [],
  isLoading: false,
  error: null,
};

const venueSlice = createSlice({
  name: 'venue',
  initialState,
  reducers: {
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload;
    },
    
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    },
    
    setVenues: (state, action: PayloadAction<Venue[]>) => {
      state.venues = action.payload;
    },
    
    addVenue: (state, action: PayloadAction<Venue>) => {
      state.venues.push(action.payload);
    },
    
    updateVenue: (state, action: PayloadAction<Venue>) => {
      const index = state.venues.findIndex(venue => venue.id === action.payload.id);
      if (index !== -1) {
        state.venues[index] = action.payload;
      }
    },
    
    removeVenue: (state, action: PayloadAction<number>) => {
      state.venues = state.venues.filter(venue => venue.id !== action.payload);
    },
    
    clearError: (state) => {
      state.error = null;
    },
  },
});

export const {
  setLoading,
  setError,
  setVenues,
  addVenue,
  updateVenue,
  removeVenue,
  clearError,
} = venueSlice.actions;

export default venueSlice;
