import { api } from '@/app/providers/api';
import { Event, EventFormData, EventFilters, PaginationParams, PaginatedResponse, ApiResponse } from '../types';

export const eventApi = api.injectEndpoints({
  endpoints: (builder) => ({
    getEvents: builder.query<Event[], void>({
      query: () => '/events',
      providesTags: ['Event'],
    }),
    
    getEventById: builder.query<Event, number>({
      query: (id) => `/events/${id}`,
      providesTags: (result, error, id) => [{ type: 'Event', id }],
    }),
    
    getEventsByCategory: builder.query<Event[], number>({
      query: (categoryId) => `/events?categoryId=${categoryId}`,
      providesTags: ['Event'],
    }),
    
    getEventsWithFilters: builder.query<PaginatedResponse<Event>, EventFilters & PaginationParams>({
      query: (params) => {
        const searchParams = new URLSearchParams();
        Object.entries(params).forEach(([key, value]) => {
          if (value !== undefined && value !== null) {
            searchParams.append(key, value.toString());
          }
        });
        return `/events?${searchParams.toString()}`;
      },
      providesTags: ['Event'],
    }),
    
    createEvent: builder.mutation<Event, EventFormData>({
      query: (eventData) => ({
        url: '/events',
        method: 'POST',
        body: eventData,
      }),
      invalidatesTags: ['Event'],
    }),
    
    updateEvent: builder.mutation<Event, { id: number; data: Partial<EventFormData> }>({
      query: ({ id, data }) => ({
        url: `/events/${id}`,
        method: 'PUT',
        body: data,
      }),
      invalidatesTags: (result, error, { id }) => [{ type: 'Event', id }],
    }),
    
    deleteEvent: builder.mutation<void, number>({
      query: (id) => ({
        url: `/events/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['Event'],
    }),
    
    exportEvents: builder.mutation<Blob, 'csv' | 'sql'>({
      query: (format) => ({
        url: `/events/export-${format}`,
        method: 'GET',
        responseHandler: (response) => response.blob(),
      }),
    }),
    
    importEvents: builder.mutation<ApiResponse<{ importedCount: number }>, FormData>({
      query: (formData) => ({
        url: '/events/import-csv',
        method: 'POST',
        body: formData,
      }),
      invalidatesTags: ['Event'],
    }),
  }),
});

export const {
  useGetEventsQuery,
  useGetEventByIdQuery,
  useGetEventsByCategoryQuery,
  useGetEventsWithFiltersQuery,
  useCreateEventMutation,
  useUpdateEventMutation,
  useDeleteEventMutation,
  useExportEventsMutation,
  useImportEventsMutation,
} = eventApi;
