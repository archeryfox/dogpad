import { useDispatch, useSelector } from 'react-redux';
import { useCallback } from 'react';
import { RootState } from '@/app/providers/store';
import { 
  useGetSpeakersQuery,
  useCreateSpeakerMutation,
  useUpdateSpeakerMutation,
  useDeleteSpeakerMutation
} from '../api/SpeakerApi';
import { useNotification } from '@/app/providers/NotificationProvider';

export const useSpeakers = () => {
  const { showNotification } = useNotification();
  
  const { data: speakers = [], refetch: refetchSpeakers } = useGetSpeakersQuery();
  const [createSpeakerMutation] = useCreateSpeakerMutation();
  const [updateSpeakerMutation] = useUpdateSpeakerMutation();
  const [deleteSpeakerMutation] = useDeleteSpeakerMutation();

  const createSpeaker = useCallback(async (speakerData: { name: string; biography: string; avatar?: string }) => {
    try {
      const newSpeaker = await createSpeakerMutation(speakerData).unwrap();
      showNotification('Спикер успешно создан!', 'success');
      refetchSpeakers();
      return newSpeaker;
    } catch (error: any) {
      const errorMessage = error.data?.error || 'Ошибка при создании спикера';
      showNotification(errorMessage, 'error');
      throw error;
    }
  }, [createSpeakerMutation, showNotification, refetchSpeakers]);

  const updateSpeaker = useCallback(async (id: number, speakerData: Partial<{ name: string; biography: string; avatar?: string }>) => {
    try {
      const updatedSpeaker = await updateSpeakerMutation({ id, data: speakerData }).unwrap();
      showNotification('Спикер успешно обновлен!', 'success');
      refetchSpeakers();
      return updatedSpeaker;
    } catch (error: any) {
      const errorMessage = error.data?.error || 'Ошибка при обновлении спикера';
      showNotification(errorMessage, 'error');
      throw error;
    }
  }, [updateSpeakerMutation, showNotification, refetchSpeakers]);

  const deleteSpeaker = useCallback(async (id: number) => {
    try {
      await deleteSpeakerMutation(id).unwrap();
      showNotification('Спикер успешно удален!', 'success');
      refetchSpeakers();
    } catch (error: any) {
      const errorMessage = error.data?.error || 'Ошибка при удалении спикера';
      showNotification(errorMessage, 'error');
      throw error;
    }
  }, [deleteSpeakerMutation, showNotification, refetchSpeakers]);

  const getSpeakerById = useCallback((id: number) => {
    return speakers.find(speaker => speaker.id === id);
  }, [speakers]);

  return {
    speakers,
    createSpeaker,
    updateSpeaker,
    deleteSpeaker,
    getSpeakerById,
    refetchSpeakers,
  };
};
