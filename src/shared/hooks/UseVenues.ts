import { useDispatch, useSelector } from 'react-redux';
import { useCallback } from 'react';
import { RootState } from '@/app/providers/store';
import { 
  useGetVenuesQuery,
  useCreateVenueMutation,
  useUpdateVenueMutation,
  useDeleteVenueMutation
} from '../api/VenueApi';
import { useNotification } from '@/app/providers/NotificationProvider';

export const useVenues = () => {
  const { showNotification } = useNotification();
  
  const { data: venues = [], refetch: refetchVenues } = useGetVenuesQuery();
  const [createVenueMutation] = useCreateVenueMutation();
  const [updateVenueMutation] = useUpdateVenueMutation();
  const [deleteVenueMutation] = useDeleteVenueMutation();

  const createVenue = useCallback(async (venueData: { name: string; address: string; capacity: number; image?: string }) => {
    try {
      const newVenue = await createVenueMutation(venueData).unwrap();
      showNotification('Место проведения успешно создано!', 'success');
      refetchVenues();
      return newVenue;
    } catch (error: any) {
      const errorMessage = error.data?.error || 'Ошибка при создании места проведения';
      showNotification(errorMessage, 'error');
      throw error;
    }
  }, [createVenueMutation, showNotification, refetchVenues]);

  const updateVenue = useCallback(async (id: number, venueData: Partial<{ name: string; address: string; capacity: number; image?: string }>) => {
    try {
      const updatedVenue = await updateVenueMutation({ id, data: venueData }).unwrap();
      showNotification('Место проведения успешно обновлено!', 'success');
      refetchVenues();
      return updatedVenue;
    } catch (error: any) {
      const errorMessage = error.data?.error || 'Ошибка при обновлении места проведения';
      showNotification(errorMessage, 'error');
      throw error;
    }
  }, [updateVenueMutation, showNotification, refetchVenues]);

  const deleteVenue = useCallback(async (id: number) => {
    try {
      await deleteVenueMutation(id).unwrap();
      showNotification('Место проведения успешно удалено!', 'success');
      refetchVenues();
    } catch (error: any) {
      const errorMessage = error.data?.error || 'Ошибка при удалении места проведения';
      showNotification(errorMessage, 'error');
      throw error;
    }
  }, [deleteVenueMutation, showNotification, refetchVenues]);

  const getVenueById = useCallback((id: number) => {
    return venues.find(venue => venue.id === id);
  }, [venues]);

  return {
    venues,
    createVenue,
    updateVenue,
    deleteVenue,
    getVenueById,
    refetchVenues,
  };
};
