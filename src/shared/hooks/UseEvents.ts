import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useCallback } from 'react';
import { RootState } from '@/app/providers/store';
import { 
  setLoading, 
  setError, 
  setEvents, 
  addEvent, 
  updateEvent, 
  removeEvent, 
  setCurrentEvent,
  setFilters,
  clearFilters,
  clearError 
} from '@/entities/event/model/EventSlice';
import { 
  useGetEventsQuery,
  useGetEventByIdQuery,
  useGetEventsByCategoryQuery,
  useGetEventsWithFiltersQuery,
  useCreateEventMutation,
  useUpdateEventMutation,
  useDeleteEventMutation,
  useExportEventsMutation,
  useImportEventsMutation
} from '../api/EventApi';
import { Event, EventFormData, EventFilters, PaginationParams } from '../types';
import { useNotification } from '@/app/providers/NotificationProvider';

export const useEvents = () => {
  const dispatch = useDispatch();
  const { showNotification } = useNotification();
  
  const { events, currentEvent, filters, isLoading, error } = useSelector(
    (state: RootState) => state.event
  );

  const { data: eventsData, refetch: refetchEvents } = useGetEventsQuery();
  const [createEventMutation] = useCreateEventMutation();
  const [updateEventMutation] = useUpdateEventMutation();
  const [deleteEventMutation] = useDeleteEventMutation();
  const [exportEventsMutation] = useExportEventsMutation();
  const [importEventsMutation] = useImportEventsMutation();

  // Обновляем локальное состояние при получении данных из API
  React.useEffect(() => {
    if (eventsData) {
      dispatch(setEvents(eventsData));
    }
  }, [eventsData, dispatch]);

  const getEventById = useCallback((id: number) => {
    return events.find(event => event.id === id);
  }, [events]);

  const getEventsByCategory = useCallback((categoryId: number) => {
    return events.filter(event => 
      event.categories.some(cat => cat.categoryId === categoryId)
    );
  }, [events]);

  const getFilteredEvents = useCallback((customFilters?: Partial<EventFilters>) => {
    const activeFilters = { ...filters, ...customFilters };
    let filtered = [...events];

    if (activeFilters.categoryId) {
      filtered = filtered.filter(event =>
        event.categories.some(cat => cat.categoryId === activeFilters.categoryId)
      );
    }

    if (activeFilters.searchQuery) {
      filtered = filtered.filter(event =>
        event.name.toLowerCase().includes(activeFilters.searchQuery!.toLowerCase())
      );
    }

    if (activeFilters.isPaid !== undefined) {
      filtered = filtered.filter(event => event.isPaid === activeFilters.isPaid);
    }

    if (activeFilters.dateFrom) {
      filtered = filtered.filter(event => new Date(event.date) >= new Date(activeFilters.dateFrom!));
    }

    if (activeFilters.dateTo) {
      filtered = filtered.filter(event => new Date(event.date) <= new Date(activeFilters.dateTo!));
    }

    // Сортировка
    if (activeFilters.sortBy === 'date') {
      filtered.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
    } else if (activeFilters.sortBy === 'name') {
      filtered.sort((a, b) => a.name.localeCompare(b.name));
    } else if (activeFilters.sortBy === 'price') {
      filtered.sort((a, b) => {
        if (!a.isPaid && b.isPaid) return -1;
        if (a.isPaid && !b.isPaid) return 1;
        if (a.isPaid && b.isPaid) return a.price - b.price;
        return 0;
      });
    }

    return filtered;
  }, [events, filters]);

  const createEvent = useCallback(async (eventData: EventFormData) => {
    try {
      dispatch(setLoading(true));
      dispatch(clearError());
      
      const newEvent = await createEventMutation(eventData).unwrap();
      dispatch(addEvent(newEvent));
      
      showNotification('Мероприятие успешно создано!', 'success');
      return newEvent;
    } catch (error: any) {
      const errorMessage = error.data?.error || 'Ошибка при создании мероприятия';
      dispatch(setError(errorMessage));
      showNotification(errorMessage, 'error');
      throw error;
    } finally {
      dispatch(setLoading(false));
    }
  }, [dispatch, createEventMutation, showNotification]);

  const updateEvent = useCallback(async (id: number, data: Partial<EventFormData>) => {
    try {
      dispatch(setLoading(true));
      dispatch(clearError());
      
      const updatedEvent = await updateEventMutation({ id, data }).unwrap();
      dispatch(updateEvent(updatedEvent));
      
      showNotification('Мероприятие успешно обновлено!', 'success');
      return updatedEvent;
    } catch (error: any) {
      const errorMessage = error.data?.error || 'Ошибка при обновлении мероприятия';
      dispatch(setError(errorMessage));
      showNotification(errorMessage, 'error');
      throw error;
    } finally {
      dispatch(setLoading(false));
    }
  }, [dispatch, updateEventMutation, showNotification]);

  const deleteEvent = useCallback(async (id: number) => {
    try {
      dispatch(setLoading(true));
      dispatch(clearError());
      
      await deleteEventMutation(id).unwrap();
      dispatch(removeEvent(id));
      
      showNotification('Мероприятие успешно удалено!', 'success');
    } catch (error: any) {
      const errorMessage = error.data?.error || 'Ошибка при удалении мероприятия';
      dispatch(setError(errorMessage));
      showNotification(errorMessage, 'error');
      throw error;
    } finally {
      dispatch(setLoading(false));
    }
  }, [dispatch, deleteEventMutation, showNotification]);

  const exportEvents = useCallback(async (format: 'csv' | 'sql') => {
    try {
      const blob = await exportEventsMutation(format).unwrap();
      
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `events-export.${format}`;
      a.click();
      window.URL.revokeObjectURL(url);
      
      showNotification('Экспорт завершен успешно!', 'success');
    } catch (error: any) {
      const errorMessage = error.data?.error || 'Ошибка при экспорте мероприятий';
      showNotification(errorMessage, 'error');
      throw error;
    }
  }, [exportEventsMutation, showNotification]);

  const importEvents = useCallback(async (file: File) => {
    try {
      const formData = new FormData();
      formData.append('file', file);
      
      const result = await importEventsMutation(formData).unwrap();
      
      showNotification(`Импортировано ${result.data.importedCount} мероприятий!`, 'success');
      refetchEvents();
    } catch (error: any) {
      const errorMessage = error.data?.error || 'Ошибка при импорте мероприятий';
      showNotification(errorMessage, 'error');
      throw error;
    }
  }, [importEventsMutation, showNotification, refetchEvents]);

  const setEventFilters = useCallback((newFilters: Partial<EventFilters>) => {
    dispatch(setFilters(newFilters));
  }, [dispatch]);

  const clearEventFilters = useCallback(() => {
    dispatch(clearFilters());
  }, [dispatch]);

  const setCurrentEventById = useCallback((id: number) => {
    const event = getEventById(id);
    dispatch(setCurrentEvent(event || null));
  }, [dispatch, getEventById]);

  const clearCurrentEvent = useCallback(() => {
    dispatch(setCurrentEvent(null));
  }, [dispatch]);

  const clearEventError = useCallback(() => {
    dispatch(clearError());
  }, [dispatch]);

  return {
    events,
    currentEvent,
    filters,
    isLoading,
    error,
    getEventById,
    getEventsByCategory,
    getFilteredEvents,
    createEvent,
    updateEvent,
    deleteEvent,
    exportEvents,
    importEvents,
    setFilters: setEventFilters,
    clearFilters: clearEventFilters,
    setCurrentEvent: setCurrentEventById,
    clearCurrentEvent,
    clearError: clearEventError,
    refetchEvents,
  };
};
