import { useDispatch, useSelector } from 'react-redux';
import { useCallback } from 'react';
import { RootState } from '@/app/providers/store';
import { 
  useGetTransactionsQuery,
  useGetTransactionsByUserQuery,
  useCreateTransactionMutation,
  useCreatePaymentMutation
} from '../api/TransactionApi';
import { useNotification } from '@/app/providers/NotificationProvider';

export const useTransactions = () => {
  const { showNotification } = useNotification();
  
  const { data: transactions = [], refetch: refetchTransactions } = useGetTransactionsQuery();
  const [createTransactionMutation] = useCreateTransactionMutation();
  const [createPaymentMutation] = useCreatePaymentMutation();

  const createTransaction = useCallback(async (amount: number, userId: number, eventId: number) => {
    try {
      const result = await createTransactionMutation({ amount, userId, eventId }).unwrap();
      showNotification('Транзакция успешно создана!', 'success');
      refetchTransactions();
      return result;
    } catch (error: any) {
      const errorMessage = error.data?.error || 'Ошибка при создании транзакции';
      showNotification(errorMessage, 'error');
      throw error;
    }
  }, [createTransactionMutation, showNotification, refetchTransactions]);

  const createPayment = useCallback(async (amount: number, userId: number, eventId: number) => {
    try {
      const result = await createPaymentMutation({ amount, userId, eventId }).unwrap();
      showNotification('Платеж успешно обработан!', 'success');
      refetchTransactions();
      return result;
    } catch (error: any) {
      const errorMessage = error.data?.error || 'Ошибка при обработке платежа';
      showNotification(errorMessage, 'error');
      throw error;
    }
  }, [createPaymentMutation, showNotification, refetchTransactions]);

  const getUserTransactions = useCallback((userId: number) => {
    return transactions.filter(transaction => transaction.userId === userId);
  }, [transactions]);

  const getEventTransactions = useCallback((eventId: number) => {
    return transactions.filter(transaction => transaction.eventId === eventId);
  }, [transactions]);

  return {
    transactions,
    createTransaction,
    createPayment,
    getUserTransactions,
    getEventTransactions,
    refetchTransactions,
  };
};
