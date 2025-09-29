import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Speaker } from '@/shared/types';

interface SpeakerState {
  speakers: Speaker[];
  isLoading: boolean;
  error: string | null;
}

const initialState: SpeakerState = {
  speakers: [],
  isLoading: false,
  error: null,
};

const speakerSlice = createSlice({
  name: 'speaker',
  initialState,
  reducers: {
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload;
    },
    
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    },
    
    setSpeakers: (state, action: PayloadAction<Speaker[]>) => {
      state.speakers = action.payload;
    },
    
    addSpeaker: (state, action: PayloadAction<Speaker>) => {
      state.speakers.push(action.payload);
    },
    
    updateSpeaker: (state, action: PayloadAction<Speaker>) => {
      const index = state.speakers.findIndex(speaker => speaker.id === action.payload.id);
      if (index !== -1) {
        state.speakers[index] = action.payload;
      }
    },
    
    removeSpeaker: (state, action: PayloadAction<number>) => {
      state.speakers = state.speakers.filter(speaker => speaker.id !== action.payload);
    },
    
    clearError: (state) => {
      state.error = null;
    },
  },
});

export const {
  setLoading,
  setError,
  setSpeakers,
  addSpeaker,
  updateSpeaker,
  removeSpeaker,
  clearError,
} = speakerSlice.actions;

export default speakerSlice;
