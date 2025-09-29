import { useDispatch, useSelector } from 'react-redux';
import { useCallback } from 'react';
import { RootState } from '@/app/providers/store';
import { 
  useGetCategoriesQuery,
  useCreateCategoryMutation,
  useUpdateCategoryMutation,
  useDeleteCategoryMutation
} from '../api/CategoryApi';
import { useNotification } from '@/app/providers/NotificationProvider';

export const useCategories = () => {
  const { showNotification } = useNotification();
  
  const { data: categories = [], refetch: refetchCategories, isLoading: loading } = useGetCategoriesQuery();
  const [createCategoryMutation] = useCreateCategoryMutation();
  const [updateCategoryMutation] = useUpdateCategoryMutation();
  const [deleteCategoryMutation] = useDeleteCategoryMutation();

  const createCategory = useCallback(async (name: string) => {
    try {
      const newCategory = await createCategoryMutation({ name }).unwrap();
      showNotification('Категория успешно создана!', 'success');
      refetchCategories();
      return newCategory;
    } catch (error: any) {
      const errorMessage = error.data?.error || 'Ошибка при создании категории';
      showNotification(errorMessage, 'error');
      throw error;
    }
  }, [createCategoryMutation, showNotification, refetchCategories]);

  const updateCategory = useCallback(async (id: number, name: string) => {
    try {
      const updatedCategory = await updateCategoryMutation({ id, data: { name } }).unwrap();
      showNotification('Категория успешно обновлена!', 'success');
      refetchCategories();
      return updatedCategory;
    } catch (error: any) {
      const errorMessage = error.data?.error || 'Ошибка при обновлении категории';
      showNotification(errorMessage, 'error');
      throw error;
    }
  }, [updateCategoryMutation, showNotification, refetchCategories]);

  const deleteCategory = useCallback(async (id: number) => {
    try {
      await deleteCategoryMutation(id).unwrap();
      showNotification('Категория успешно удалена!', 'success');
      refetchCategories();
    } catch (error: any) {
      const errorMessage = error.data?.error || 'Ошибка при удалении категории';
      showNotification(errorMessage, 'error');
      throw error;
    }
  }, [deleteCategoryMutation, showNotification, refetchCategories]);

  const getCategoryById = useCallback((id: number) => {
    return categories.find(category => category.id === id);
  }, [categories]);

  return {
    categories,
    loading,
    createCategory,
    updateCategory,
    deleteCategory,
    getCategoryById,
    refetchCategories,
  };
};
