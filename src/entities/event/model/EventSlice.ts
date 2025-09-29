import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Event, EventFilters } from '@/shared/types';

interface EventState {
  events: Event[];
  currentEvent: Event | null;
  filters: EventFilters;
  isLoading: boolean;
  error: string | null;
}

const initialState: EventState = {
  events: [],
  currentEvent: null,
  filters: {
    sortBy: 'date',
  },
  isLoading: false,
  error: null,
};

const eventSlice = createSlice({
  name: 'event',
  initialState,
  reducers: {
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload;
    },
    
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    },
    
    setEvents: (state, action: PayloadAction<Event[]>) => {
      state.events = action.payload;
    },
    
    addEvent: (state, action: PayloadAction<Event>) => {
      state.events.push(action.payload);
    },
    
    updateEvent: (state, action: PayloadAction<Event>) => {
      const index = state.events.findIndex(event => event.id === action.payload.id);
      if (index !== -1) {
        state.events[index] = action.payload;
      }
    },
    
    removeEvent: (state, action: PayloadAction<number>) => {
      state.events = state.events.filter(event => event.id !== action.payload);
    },
    
    setCurrentEvent: (state, action: PayloadAction<Event | null>) => {
      state.currentEvent = action.payload;
    },
    
    setFilters: (state, action: PayloadAction<Partial<EventFilters>>) => {
      state.filters = { ...state.filters, ...action.payload };
    },
    
    clearFilters: (state) => {
      state.filters = { sortBy: 'date' };
    },
    
    clearError: (state) => {
      state.error = null;
    },
  },
});

export const {
  setLoading,
  setError,
  setEvents,
  addEvent,
  updateEvent,
  removeEvent,
  setCurrentEvent,
  setFilters,
  clearFilters,
  clearError,
} = eventSlice.actions;

export default eventSlice;
