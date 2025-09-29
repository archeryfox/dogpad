import { api } from '@/app/providers/api';
import { Speaker, SpeakerFormData, ApiResponse } from '../types';

export const speakerApi = api.injectEndpoints({
  endpoints: (builder) => ({
    getSpeakers: builder.query<Speaker[], void>({
      query: () => '/speakers',
      providesTags: ['Speaker'],
    }),
    
    getSpeakerById: builder.query<Speaker, number>({
      query: (id) => `/speakers/${id}`,
      providesTags: (result, error, id) => [{ type: 'Speaker', id }],
    }),
    
    createSpeaker: builder.mutation<Speaker, SpeakerFormData>({
      query: (speakerData) => ({
        url: '/speakers',
        method: 'POST',
        body: speakerData,
      }),
      invalidatesTags: ['Speaker'],
    }),
    
    updateSpeaker: builder.mutation<Speaker, { id: number; data: Partial<SpeakerFormData> }>({
      query: ({ id, data }) => ({
        url: `/speakers/${id}`,
        method: 'PUT',
        body: data,
      }),
      invalidatesTags: (result, error, { id }) => [{ type: 'Speaker', id }],
    }),
    
    deleteSpeaker: builder.mutation<void, number>({
      query: (id) => ({
        url: `/speakers/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['Speaker'],
    }),
  }),
});

export const {
  useGetSpeakersQuery,
  useGetSpeakerByIdQuery,
  useCreateSpeakerMutation,
  useUpdateSpeakerMutation,
  useDeleteSpeakerMutation,
} = speakerApi;
