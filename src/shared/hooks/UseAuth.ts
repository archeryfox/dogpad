import { useDispatch, useSelector } from 'react-redux';
import { useCallback } from 'react';
import { RootState } from '@/app/providers/store';
import { 
  setLoading, 
  setError, 
  setUser, 
  setToken, 
  updateUserBalance, 
  logout, 
  clearError 
} from '@/entities/auth/model/AuthSlice';
import { 
  useLoginMutation, 
  useRegisterMutation, 
  useGetProfileQuery,
  useUpdateProfileMutation,
  useRequestRoleChangeMutation,
  useLogoutMutation 
} from '../api/AuthApi';
import { LoginFormData, RegisterFormData, User } from '../types';
import { useNotification } from '@/app/providers/NotificationProvider';

export const useAuth = () => {
  const dispatch = useDispatch();
  const { showNotification } = useNotification();
  
  const { user, token, isAuthenticated, isLoading, error } = useSelector(
    (state: RootState) => state.auth
  );

  const [loginMutation] = useLoginMutation();
  const [registerMutation] = useRegisterMutation();
  const [updateProfileMutation] = useUpdateProfileMutation();
  const [requestRoleChangeMutation] = useRequestRoleChangeMutation();
  const [logoutMutation] = useLogoutMutation();

  const { data: profileData, refetch: refetchProfile } = useGetProfileQuery(undefined, {
    skip: !isAuthenticated,
  });

  const handleLogin = useCallback(async (credentials: LoginFormData) => {
    try {
      dispatch(setLoading(true));
      dispatch(clearError());
      
      const response = await loginMutation(credentials).unwrap();
      
      dispatch(setUser(response.data.user));
      dispatch(setToken(response.data.token));
      
      showNotification('Успешная авторизация!', 'success');
      return response.data;
    } catch (error: any) {
      const errorMessage = error.data?.error || 'Ошибка при авторизации';
      dispatch(setError(errorMessage));
      showNotification(errorMessage, 'error');
      throw error;
    } finally {
      dispatch(setLoading(false));
    }
  }, [dispatch, loginMutation, showNotification]);

  const handleRegister = useCallback(async (userData: RegisterFormData) => {
    try {
      dispatch(setLoading(true));
      dispatch(clearError());
      
      const response = await registerMutation(userData).unwrap();
      
      dispatch(setUser(response.data.user));
      dispatch(setToken(response.data.token));
      
      showNotification('Успешная регистрация!', 'success');
      return response.data;
    } catch (error: any) {
      const errorMessage = error.data?.error || 'Ошибка при регистрации';
      dispatch(setError(errorMessage));
      showNotification(errorMessage, 'error');
      throw error;
    } finally {
      dispatch(setLoading(false));
    }
  }, [dispatch, registerMutation, showNotification]);

  const handleUpdateProfile = useCallback(async (id: number, data: Partial<User>) => {
    try {
      dispatch(setLoading(true));
      dispatch(clearError());
      
      const updatedUser = await updateProfileMutation({ id, data }).unwrap();
      dispatch(setUser(updatedUser));
      
      showNotification('Профиль успешно обновлен!', 'success');
      return updatedUser;
    } catch (error: any) {
      const errorMessage = error.data?.error || 'Ошибка при обновлении профиля';
      dispatch(setError(errorMessage));
      showNotification(errorMessage, 'error');
      throw error;
    } finally {
      dispatch(setLoading(false));
    }
  }, [dispatch, updateProfileMutation, showNotification]);

  const handleRequestRoleChange = useCallback(async (userId: number, requestedRoleId: number) => {
    try {
      dispatch(setLoading(true));
      dispatch(clearError());
      
      await requestRoleChangeMutation({ userId, requestedRoleId }).unwrap();
      
      showNotification('Запрос на смену роли отправлен администратору!', 'success');
    } catch (error: any) {
      const errorMessage = error.data?.error || 'Ошибка при отправке запроса на смену роли';
      dispatch(setError(errorMessage));
      showNotification(errorMessage, 'error');
      throw error;
    } finally {
      dispatch(setLoading(false));
    }
  }, [dispatch, requestRoleChangeMutation, showNotification]);

  const handleLogout = useCallback(async () => {
    try {
      await logoutMutation().unwrap();
    } catch (error) {
      console.error('Ошибка при выходе:', error);
    } finally {
      dispatch(logout());
      showNotification('Вы вышли из системы', 'info');
    }
  }, [dispatch, logoutMutation, showNotification]);

  const updateBalance = useCallback((newBalance: number) => {
    dispatch(updateUserBalance(newBalance));
  }, [dispatch]);

  const clearAuthError = useCallback(() => {
    dispatch(clearError());
  }, [dispatch]);

  return {
    user,
    token,
    isAuthenticated,
    isLoading,
    error,
    login: handleLogin,
    register: handleRegister,
    updateProfile: handleUpdateProfile,
    requestRoleChange: handleRequestRoleChange,
    logout: handleLogout,
    updateBalance,
    clearError: clearAuthError,
    refetchProfile,
  };
};
