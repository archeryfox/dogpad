import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '@/shared/hooks/UseAuth';
import { useSubscriptions } from '@/shared/hooks/UseSubscriptions';
import Button from '@/shared/ui/Button/Button';
import Input from '@/shared/ui/Input/Input';
import Modal from '@/shared/ui/Modal/Modal';
import { cn } from '@/shared/ui/Utils/cn';

const Profile: React.FC = () => {
  const { user, logout, updateProfile, requestRoleChange } = useAuth();
  const { subscriptions, getUserSubscriptions } = useSubscriptions();
  const navigate = useNavigate();

  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    roleId: user?.roleId || 1,
    avatar: user?.avatar || '',
  });
  const [roleChangeStatus, setRoleChangeStatus] = useState<string | null>(null);

  useEffect(() => {
    if (user) {
      setEditData({
        name: user.name,
        email: user.email,
        roleId: user.roleId,
        avatar: user.avatar || '',
      });
    }
  }, [user]);

  useEffect(() => {
    if (user?.roleId !== editData.roleId) {
      setRoleChangeStatus("В обработке");
    } else {
      setRoleChangeStatus(null);
    }
  }, [user?.roleId, editData.roleId]);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const handleEditToggle = () => {
    setIsEditing(!isEditing);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setEditData((prevData) => ({ ...prevData, [name]: value }));
  };

  const handleSaveChanges = async () => {
    if (!user) return;

    try {
      if (editData.roleId !== user.roleId) {
        await requestRoleChange(user.id, editData.roleId);
        setRoleChangeStatus("В обработке");
      }
      await updateProfile(user.id, editData);
      setIsEditing(false);
    } catch (error) {
      console.error('Ошибка при обновлении профиля:', error);
    }
  };

  const localRole = (role: string) => {
    const roles: Record<string, string> = {
      "user": "Пользователь",
      'admin': 'Админ',
      'speaker': 'Спикер',
      'organizer': 'Организатор',
      'db_admin': 'Админ базы данных'
    };
    return roles[role];
  };

  const userSubscriptions = user ? getUserSubscriptions(user.id) : [];

  if (!user) {
    return (
      <div className="text-center">
        <h2 className="text-xl font-semibold text-gray-700">Вы не авторизованы</h2>
        <p>Пожалуйста, войдите в систему, чтобы увидеть свой профиль.</p>
      </div>
    );
  }

  return (
    <div className="p-10 items-center">
      <div className="profile-container h-full items-center">
        <motion.h1 
          className="text-3xl font-bold text-center mb-6"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          Профиль пользователя
        </motion.h1>

        <motion.div 
          className="profile-info bg-white rounded-lg p-6 mb-6 shadow-md"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <div className="flex flex-row-reverse items-start mb-4">
            {/* Профиль спикера справа */}
            <div className="ml-8 w-1/3">
              {user?.Speaker && user.Speaker.length > 0 && (
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.3 }}
                >
                  <h2 className="text-xl font-semibold mb-2">Профиль спикера</h2>
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <p className="font-medium">{user.Speaker[0].name}</p>
                    <p className="text-gray-600 text-sm">{user.Speaker[0].biography}</p>
                  </div>
                </motion.div>
              )}
            </div>

            {/* Информация о пользователе слева */}
            <div className="w-2/3">
              <div className="flex items-center mb-4">
                {editData.avatar ? (
                  <img src={editData.avatar} alt="Avatar"
                       className="w-24 h-24 rounded-full object-cover mr-4"/>
                ) : (
                  <div className="w-24 h-24 rounded-full bg-gray-300 flex items-center justify-center text-white mr-4">
                    <span className="text-xl">{user.name.charAt(0).toUpperCase()}</span>
                  </div>
                )}

                <div className="flex-1">
                  {isEditing ? (
                    <div className="space-y-3">
                      <Input
                        label="Имя"
                        name="name"
                        value={editData.name}
                        onChange={handleInputChange}
                      />
                      <Input
                        label="Email"
                        name="email"
                        type="email"
                        value={editData.email}
                        onChange={handleInputChange}
                      />
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Роль
                        </label>
                        <select
                          name="roleId"
                          value={editData.roleId}
                          onChange={handleInputChange}
                          className="block w-full px-3 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                        >
                          <option value={1}>Пользователь</option>
                          <option value={2}>Администратор</option>
                          <option value={3}>Спикер</option>
                          <option value={4}>Организатор</option>
                          <option value={5}>DB Админ</option>
                        </select>
                      </div>
                      <Input
                        label="Аватарка (URL)"
                        name="avatar"
                        type="url"
                        value={editData.avatar}
                        onChange={handleInputChange}
                      />
                    </div>
                  ) : (
                    <div>
                      <p className="text-lg font-semibold"><b>Имя: </b>{user.name}</p>
                      <p className="text-gray-600"><b>Почта:</b> {user.email}</p>
                      <p className="text-gray-600 mt-2"><strong>Баланс:</strong> {user.balance}₽</p>
                      <p className="text-gray-600 mt-2">
                        <strong>Роль:</strong> {localRole(user.role) || 'Не указана'}
                      </p>
                      {roleChangeStatus && (
                        <p className="text-yellow-500 mt-1">
                          <strong>Статус запроса на смену роли:</strong> {roleChangeStatus}
                        </p>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          <div className="text-center flex space-x-2 justify-center">
            {isEditing ? (
              <>
                <Button onClick={handleSaveChanges} variant="success">
                  Сохранить
                </Button>
                <Button onClick={handleEditToggle} variant="secondary">
                  Отменить
                </Button>
              </>
            ) : (
              <Button onClick={handleEditToggle} variant="primary">
                Редактировать
              </Button>
            )}
            <Button onClick={handleLogout} variant="danger">
              Выйти
            </Button>
          </div>
        </motion.div>

        {/* Подписки пользователя */}
        <motion.div 
          className="container mx-auto px-4 py-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <h2 className="text-2xl font-bold text-center mb-6">Ваши подписки</h2>
          {userSubscriptions.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {userSubscriptions.map((subscription) => (
                <div key={subscription.id} className="bg-white p-4 rounded-lg shadow-md">
                  <h3 className="font-semibold">{subscription.event?.name}</h3>
                  <p className="text-gray-600 text-sm">
                    {subscription.event?.date && new Date(subscription.event.date).toLocaleDateString()}
                  </p>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8 text-gray-500">
              <p>У вас пока нет подписок на мероприятия</p>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
};

export default Profile;
