import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useEvents } from '@/shared/hooks/UseEvents';
import { useAuth } from '@/shared/hooks/UseAuth';
import Button from '@/shared/ui/Button/Button';
import Modal from '@/shared/ui/Modal/Modal';

const MyEvents: React.FC = () => {
  const { user } = useAuth();
  const { events, deleteEvent, isLoading } = useEvents();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [eventToDelete, setEventToDelete] = useState<number | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  // Фильтруем мероприятия текущего пользователя
  const myEvents = events.filter(event => event.organizerId === user?.id);

  const openModal = (eventId: number) => {
    setEventToDelete(eventId);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEventToDelete(null);
  };

  const handleDelete = async () => {
    if (eventToDelete) {
      setIsDeleting(true);
      try {
        await deleteEvent(eventToDelete);
        closeModal();
      } catch (error) {
        console.error('Ошибка при удалении мероприятия:', error);
      } finally {
        setIsDeleting(false);
      }
    }
  };

  if (!user) {
    return (
      <div className="text-center">
        <h2 className="text-xl font-semibold text-gray-700">Вы не авторизованы</h2>
        <p>Пожалуйста, войдите в систему, чтобы увидеть свои мероприятия.</p>
      </div>
    );
  }

  return (
    <div className="my-events-container max-w-4xl mx-auto p-6">
      <motion.h2 
        className="text-2xl font-semibold text-gray-700 mb-6"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        Мои мероприятия
      </motion.h2>

      {isLoading && (
        <div className="text-center py-4">
          <div className="inline-block animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-blue-500"></div>
          <p className="mt-2 text-gray-600">Загрузка мероприятий...</p>
        </div>
      )}

      {!isLoading && myEvents.length === 0 ? (
        <motion.div 
          className="text-center py-12"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          <p className="text-gray-500 mb-4">У вас пока нет мероприятий.</p>
          <Link to="/create-event">
            <Button variant="primary">
              Создать мероприятие
            </Button>
          </Link>
        </motion.div>
      ) : (
        <motion.div 
          className="space-y-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          {myEvents.map((event, index) => (
            <motion.div 
              key={event.id} 
              className="event-card p-6 border border-gray-200 rounded-lg shadow-md bg-white"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -5, boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.1)" }}
            >
              {event.image && (
                <img
                  src={event.image}
                  alt={event.name}
                  className="w-full h-48 object-cover mb-4 rounded"
                />
              )}
              <h3 className="text-xl font-semibold text-gray-800 mb-2">{event.name}</h3>
              <p className="text-gray-600 mb-3">{event.description.substring(0, 100)}...</p>
              <p className="text-gray-500 mb-4">
                Дата: {new Date(event.date).toLocaleString()}
              </p>
              
              <div className="flex justify-between items-center flex-wrap gap-2">
                <div className="flex space-x-4">
                  <Link
                    to={`/event/${event.id}`}
                    className="text-blue-500 hover:text-blue-700 font-medium"
                  >
                    🔎 Подробнее
                  </Link>
                  <Link
                    to={`/update-event/${event.id}`}
                    className="text-blue-500 hover:text-blue-700 font-medium"
                  >
                    🖊️ Редактировать
                  </Link>
                </div>
                
                <div className="flex items-center space-x-4">
                  <span className="text-gray-500">
                    Статус: {event.isPaid ? 'Платное 💰' : 'Бесплатное 🆓'}
                  </span>
                  <Button
                    variant="danger"
                    size="sm"
                    onClick={() => openModal(event.id)}
                  >
                    🗑️ Удалить
                  </Button>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      )}

      {/* Модальное окно подтверждения удаления */}
      <Modal
        isOpen={isModalOpen}
        onClose={closeModal}
        title="Подтверждение удаления"
        size="sm"
      >
        <div className="space-y-4">
          <p className="text-gray-600">Вы уверены, что хотите удалить это мероприятие?</p>
          <div className="flex justify-end space-x-3">
            <Button
              variant="secondary"
              onClick={closeModal}
              disabled={isDeleting}
            >
              Отмена
            </Button>
            <Button
              variant="danger"
              onClick={handleDelete}
              loading={isDeleting}
            >
              Удалить
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default MyEvents;
