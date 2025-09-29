import { useDispatch, useSelector } from 'react-redux';
import { useCallback } from 'react';
import { RootState } from '@/app/providers/store';
import { 
  useGetSubscriptionsQuery,
  useGetSubscriptionsByUserQuery,
  useGetSubscriptionsByEventQuery,
  useCreateSubscriptionMutation,
  useCreatePaidSubscriptionMutation,
  useDeleteSubscriptionMutation
} from '../api/SubscriptionApi';
import { useNotification } from '@/app/providers/NotificationProvider';

export const useSubscriptions = () => {
  const { showNotification } = useNotification();
  
  const { data: subscriptions = [], refetch: refetchSubscriptions } = useGetSubscriptionsQuery();
  const [createSubscriptionMutation] = useCreateSubscriptionMutation();
  const [createPaidSubscriptionMutation] = useCreatePaidSubscriptionMutation();
  const [deleteSubscriptionMutation] = useDeleteSubscriptionMutation();

  const createSubscription = useCallback(async (eventId: number, userId: number) => {
    try {
      await createSubscriptionMutation({ eventId, userId }).unwrap();
      showNotification('Вы успешно подписались на мероприятие!', 'success');
      refetchSubscriptions();
    } catch (error: any) {
      const errorMessage = error.data?.error || 'Ошибка при подписке на мероприятие';
      showNotification(errorMessage, 'error');
      throw error;
    }
  }, [createSubscriptionMutation, showNotification, refetchSubscriptions]);

  const createPaidSubscription = useCallback(async (eventId: number, userId: number, amount: number) => {
    try {
      const result = await createPaidSubscriptionMutation({ eventId, userId, amount }).unwrap();
      showNotification('Вы успешно подписались на платное мероприятие!', 'success');
      refetchSubscriptions();
      return result;
    } catch (error: any) {
      const errorMessage = error.data?.error || 'Ошибка при подписке на платное мероприятие';
      showNotification(errorMessage, 'error');
      throw error;
    }
  }, [createPaidSubscriptionMutation, showNotification, refetchSubscriptions]);

  const deleteSubscription = useCallback(async (id: number) => {
    try {
      await deleteSubscriptionMutation(id).unwrap();
      showNotification('Вы отписались от мероприятия', 'info');
      refetchSubscriptions();
    } catch (error: any) {
      const errorMessage = error.data?.error || 'Ошибка при отписке от мероприятия';
      showNotification(errorMessage, 'error');
      throw error;
    }
  }, [deleteSubscriptionMutation, showNotification, refetchSubscriptions]);

  const isSubscribed = useCallback((eventId: number, userId?: number) => {
    return subscriptions.some(sub => sub.eventId === eventId && sub.userId === userId);
  }, [subscriptions]);

  const getUserSubscriptions = useCallback((userId: number) => {
    return subscriptions.filter(sub => sub.userId === userId);
  }, [subscriptions]);

  const getEventSubscriptions = useCallback((eventId: number) => {
    return subscriptions.filter(sub => sub.eventId === eventId);
  }, [subscriptions]);

  return {
    subscriptions,
    createSubscription,
    createPaidSubscription,
    deleteSubscription,
    isSubscribed,
    getUserSubscriptions,
    getEventSubscriptions,
    refetchSubscriptions,
  };
};
