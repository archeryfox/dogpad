import { api } from '@/app/providers/api';
import { Venue, VenueFormData, ApiResponse } from '../types';

export const venueApi = api.injectEndpoints({
  endpoints: (builder) => ({
    getVenues: builder.query<Venue[], void>({
      query: () => '/venues',
      providesTags: ['Venue'],
    }),
    
    getVenueById: builder.query<Venue, number>({
      query: (id) => `/venues/${id}`,
      providesTags: (result, error, id) => [{ type: 'Venue', id }],
    }),
    
    createVenue: builder.mutation<Venue, VenueFormData>({
      query: (venueData) => ({
        url: '/venues',
        method: 'POST',
        body: venueData,
      }),
      invalidatesTags: ['Venue'],
    }),
    
    updateVenue: builder.mutation<Venue, { id: number; data: Partial<VenueFormData> }>({
      query: ({ id, data }) => ({
        url: `/venues/${id}`,
        method: 'PUT',
        body: data,
      }),
      invalidatesTags: (result, error, { id }) => [{ type: 'Venue', id }],
    }),
    
    deleteVenue: builder.mutation<void, number>({
      query: (id) => ({
        url: `/venues/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['Venue'],
    }),
  }),
});

export const {
  useGetVenuesQuery,
  useGetVenueByIdQuery,
  useCreateVenueMutation,
  useUpdateVenueMutation,
  useDeleteVenueMutation,
} = venueApi;
