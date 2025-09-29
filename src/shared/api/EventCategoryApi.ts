import { api } from './api';

export interface EventCategory {
  id: number;
  eventId: number;
  categoryId: number;
}

export interface CreateEventCategoryRequest {
  eventId: number;
  categoryId: number;
}

export const eventCategoryApi = api.injectEndpoints({
  endpoints: (builder) => ({
    getEventCategories: builder.query<EventCategory[], void>({
      query: () => 'event-categories',
      providesTags: ['EventCategory'],
    }),
    
    addEventCategory: builder.mutation<EventCategory, CreateEventCategoryRequest>({
      query: (body) => ({
        url: 'event-categories',
        method: 'POST',
        body,
      }),
      invalidatesTags: ['EventCategory'],
    }),
    
    deleteEventCategory: builder.mutation<void, number>({
      query: (id) => ({
        url: `event-categories/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['EventCategory'],
    }),
  }),
});

export const {
  useGetEventCategoriesQuery,
  useAddEventCategoryMutation,
  useDeleteEventCategoryMutation,
} = eventCategoryApi;
