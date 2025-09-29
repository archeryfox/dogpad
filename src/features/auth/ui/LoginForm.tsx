import React, { useState } from 'react';
import { useAuth } from '@/shared/hooks/UseAuth';
import { Button, Input } from '@/shared/ui';

interface LoginFormProps {
  onSuccess?: () => void;
}

const LoginForm: React.FC<LoginFormProps> = ({ onSuccess }) => {
  const { login, isLoading, error } = useAuth();
  const [formData, setFormData] = useState({
    name: '',
    password: '',
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      await login(formData);
      onSuccess?.();
    } catch (error) {
      // Ошибка уже обрабатывается в useAuth
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <Input
        label="Имя пользователя"
        name="name"
        type="text"
        value={formData.name}
        onChange={handleInputChange}
        required
        error={error}
      />

      <Input
        label="Пароль"
        name="password"
        type="password"
        value={formData.password}
        onChange={handleInputChange}
        required
      />

      <Button
        type="submit"
        variant="primary"
        loading={isLoading}
        className="w-full"
      >
        Войти
      </Button>
    </form>
  );
};

export default LoginForm;
