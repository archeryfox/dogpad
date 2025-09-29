import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { format } from 'date-fns';
import Markdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import rehypeRaw from "rehype-raw";
import { useEvents } from '@/shared/hooks/UseEvents';
import { useAuth } from '@/shared/hooks/UseAuth';
import { useSubscriptions } from '@/shared/hooks/UseSubscriptions';
// import EventCard from '@/entities/event/ui/EventCard/EventCard';
import Button from '@/shared/ui/Button/Button';
import Modal from '@/shared/ui/Modal/Modal';
import { cn } from '@/shared/ui/Utils/cn';

const EventDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { user } = useAuth();
  const { getEventById, setCurrentEvent } = useEvents();
  const { subscriptions, createSubscription, createPaidSubscription, deleteSubscription } = useSubscriptions();
  
  const [event, setEvent] = useState(getEventById(Number(id)));
  const [isModalOpen, setModalOpen] = useState(false);
  const [modalConfig, setModalConfig] = useState({
    title: '',
    message: '',
    type: 'info' as 'info' | 'success' | 'error' | 'warning',
  });

  useEffect(() => {
    if (id) {
      const foundEvent = getEventById(Number(id));
      setEvent(foundEvent);
      setCurrentEvent(foundEvent);
    }
  }, [id, getEventById, setCurrentEvent]);

  const showModal = (title: string, message: string, type: 'info' | 'success' | 'error' | 'warning' = 'info') => {
    setModalConfig({ title, message, type });
    setModalOpen(true);
  };

  const handleSubscribe = async () => {
    if (!user || !event) {
      showModal('Требуется авторизация', 'Пожалуйста, войдите в систему для подписки!', 'warning');
      return;
    }

    try {
      if (event.isPaid && event.price > 0) {
        await createPaidSubscription(event.id, user.id, event.price);
      } else {
        await createSubscription(event.id, user.id);
      }
      showModal('Успешная подписка', 'Вы успешно подписались на мероприятие!', 'success');
    } catch (error) {
      showModal('Ошибка', 'Произошла ошибка при подписке на мероприятие.', 'error');
    }
  };

  const handleDeleteSubscription = async () => {
    if (!user || !event) return;
    
    const subscription = subscriptions.find(sub => sub.eventId === event.id && sub.userId === user.id);
    if (subscription) {
      try {
        await deleteSubscription(subscription.id);
        showModal('Отписка', 'Вы успешно отписались от мероприятия.', 'info');
      } catch (error) {
        showModal('Ошибка', 'Произошла ошибка при отписке от мероприятия.', 'error');
      }
    }
  };

  const formatDescription = (text: string) => {
    return text.replace(/\\n/g, '\n');
  };

  if (!event) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-600">Событие не найдено</h2>
          <Link to="/" className="text-blue-500 hover:text-blue-700 mt-4 inline-block">
            Вернуться к списку мероприятий
          </Link>
        </div>
      </div>
    );
  }

  const isSubscribed = subscriptions.some(sub => sub.eventId === event.id && sub.userId === user?.id);

  return (
    <div className="event-detail-container mx-auto max-w-4xl p-6">
      {/* Модальное окно */}
      <Modal 
        isOpen={isModalOpen} 
        onClose={() => setModalOpen(false)} 
        title={modalConfig.title}
        size="md"
      >
        <div className="space-y-4">
          <p className="text-gray-600">{modalConfig.message}</p>
          <div className="flex justify-end">
            <Button
              variant="primary"
              onClick={() => setModalOpen(false)}
            >
              ОК
            </Button>
          </div>
        </div>
      </Modal>

      {/* Баннер с изображением мероприятия */}
      {event.image && (
        <motion.div 
          className="event-banner mb-6 w-full h-[30em] relative rounded-lg overflow-hidden"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div style={{ paddingTop: '75%' }}>
            <img
              src={event.image}
              alt={event.name}
              className="absolute top-0 left-0 w-full h-full object-cover rounded-lg"
            />
          </div>
        </motion.div>
      )}

      {/* Название события */}
      <motion.h2 
        className="text-4xl font-bold text-center mb-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
      >
        {event.name}
      </motion.h2>

      {/* Дата и место */}
      <motion.div 
        className="flex justify-between text-gray-600 mb-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        <p className="text-lg">Дата: {format(new Date(event.date), 'dd.MM.yyyy HH:mm')}</p>
        <p className="text-lg">Место: {event?.venue?.address ?? "Онлайн"}</p>
      </motion.div>

      {/* Описание мероприятия */}
      <motion.div 
        className="event-description text-gray-800 mb-6"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
      >
        <Markdown rehypePlugins={[rehypeRaw]} remarkPlugins={[remarkGfm]}>
          {formatDescription(event.description)}
        </Markdown>
      </motion.div>

      {/* Организатор */}
      <motion.div 
        className="organizer-info bg-gray-100 p-4 rounded-lg mb-6"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.4 }}
      >
        <h3 className="text-2xl font-semibold">Организатор</h3>
        <div className="flex items-center mt-2">
          <img src={event.organizer.avatar} alt={event.organizer.name}
               className="w-12 h-12 rounded-full mr-4"/>
          <div>
            <p className="font-bold">{event.organizer.name}</p>
            <p className="text-gray-600">{event.organizer.email}</p>
          </div>
        </div>
      </motion.div>

      {/* Кнопка редактирования для организатора */}
      {event.organizer.id === user?.id && (
        <motion.div 
          className="text-center mb-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
        >
          <Link to={`/update-event/${event.id}`} className="text-blue-500 hover:text-blue-700">
            <span className="inline-block p-2 border rounded-full">
              🖊️ Редактировать
            </span>
          </Link>
        </motion.div>
      )}

      {/* Категории */}
      {event.categories.length > 0 && (
        <motion.div 
          className="categories-info bg-gray-100 p-4 rounded-lg mb-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.6 }}
        >
          <h3 className="text-2xl font-semibold">Категории</h3>
          <ul className="list-disc pl-5 mt-2">
            {event.categories.map((category, index) => (
              <li key={index} className="text-gray-700">{category.category.name}</li>
            ))}
          </ul>
        </motion.div>
      )}

      {/* Спикеры */}
      {event.speakers.length > 0 && (
        <motion.div 
          className="speakers-info bg-gray-100 p-4 rounded-lg mb-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.7 }}
        >
          <h3 className="text-2xl font-semibold">Спикеры</h3>
          <ul className="list-disc pl-5 mt-2">
            {event.speakers.map((speaker, index) => (
              <li key={index} className="text-gray-700">{speaker.speaker.name}</li>
            ))}
          </ul>
        </motion.div>
      )}

      {/* Подписчики */}
      <motion.div 
        className="subscriptions-info bg-gray-100 p-4 rounded-lg mb-6"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.8 }}
      >
        <h3 className="text-2xl font-semibold">
          Подписчики {event.subscriptions.length}
        </h3>
        {event.subscriptions.length === 0 && (
          <p className="text-gray-600 mt-2">Пока никто не записался</p>
        )}
      </motion.div>

      {/* Цена подписки */}
      {event.price > 0 && (
        <motion.div 
          className="text-center mb-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.9 }}
        >
          <span className="text-lg text-red-600">Цена подписки: {event.price} ₽</span>
        </motion.div>
      )}

      {/* Кнопки подписки/отписки */}
      <motion.div 
        className="text-center"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 1.0 }}
      >
        {user && !isSubscribed && event.price > 0 && (
          <Button 
            onClick={handleSubscribe} 
            variant="primary"
            size="lg"
            className="shadow-md"
          >
            Подписаться на мероприятие
          </Button>
        )}

        {user && isSubscribed && event.price > 0 && (
          <Button 
            onClick={handleDeleteSubscription} 
            variant="danger"
            size="lg"
            className="shadow-md"
          >
            Отписаться от мероприятия
          </Button>
        )}

        {!user && (
          <Button 
            onClick={handleSubscribe} 
            variant="secondary"
            size="lg"
            className="shadow-md"
          >
            Войдите, чтобы подписаться
          </Button>
        )}
      </motion.div>
    </div>
  );
};

export default EventDetail;
