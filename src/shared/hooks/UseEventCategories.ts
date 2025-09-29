import { useCallback } from 'react';
import { 
  useGetEventCategoriesQuery,
  useAddEventCategoryMutation,
  useDeleteEventCategoryMutation
} from '../api/EventCategoryApi';
import { useNotification } from '@/app/providers/NotificationProvider';

export const useEventCategories = () => {
  const { showNotification } = useNotification();
  
  const { data: eventCategories = [], refetch: fetchEventCategories, isLoading: loading, error } = useGetEventCategoriesQuery();
  const [addEventCategoryMutation] = useAddEventCategoryMutation();
  const [deleteEventCategoryMutation] = useDeleteEventCategoryMutation();

  const addEventCategory = useCallback(async (eventId: number, categoryId: number) => {
    try {
      const newEventCategory = await addEventCategoryMutation({ eventId, categoryId }).unwrap();
      showNotification('Связь мероприятия и категории успешно создана!', 'success');
      fetchEventCategories();
      return newEventCategory;
    } catch (error: any) {
      const errorMessage = error.data?.error || 'Ошибка при создании связи';
      showNotification(errorMessage, 'error');
      throw error;
    }
  }, [addEventCategoryMutation, showNotification, fetchEventCategories]);

  const deleteEventCategory = useCallback(async (id: number) => {
    try {
      await deleteEventCategoryMutation(id).unwrap();
      showNotification('Связь мероприятия и категории успешно удалена!', 'success');
      fetchEventCategories();
    } catch (error: any) {
      const errorMessage = error.data?.error || 'Ошибка при удалении связи';
      showNotification(errorMessage, 'error');
      throw error;
    }
  }, [deleteEventCategoryMutation, showNotification, fetchEventCategories]);

  return {
    eventCategories,
    loading,
    error: error?.message || null,
    fetchEventCategories,
    addEventCategory,
    deleteEventCategory,
  };
};

