// Пример использования мок данных
import { 
  mockEvents, 
  mockUsers, 
  mockCategories,
  mockDataUtils 
} from './index';

// Пример 1: Получение всех мероприятий
export const getAllEvents = () => {
  console.log('Все мероприятия:', mockEvents);
  return mockEvents;
};

// Пример 2: Поиск мероприятий
export const searchEventsExample = () => {
  const techEvents = mockDataUtils.searchEvents('технологии');
  console.log('Мероприятия по технологиям:', techEvents);
  return techEvents;
};

// Пример 3: Получение пользователя и его подписок
export const getUserWithSubscriptions = (userId: number) => {
  const user = mockDataUtils.getUserById(userId);
  const subscriptions = mockDataUtils.getUserSubscriptions(userId);
  
  console.log('Пользователь:', user);
  console.log('Подписки:', subscriptions);
  
  return { user, subscriptions };
};

// Пример 4: Статистика
export const getStatistics = () => {
  const stats = mockDataUtils.getStats();
  console.log('Статистика:', stats);
  return stats;
};

// Пример 5: Фильтрация мероприятий
export const getFilteredEvents = () => {
  const paidEvents = mockDataUtils.getPaidEvents(true);
  const freeEvents = mockDataUtils.getPaidEvents(false);
  const techEvents = mockDataUtils.getEventsByCategory(1); // Технологии
  
  console.log('Платные мероприятия:', paidEvents);
  console.log('Бесплатные мероприятия:', freeEvents);
  console.log('Технологические мероприятия:', techEvents);
  
  return { paidEvents, freeEvents, techEvents };
};

// Пример 6: Получение мероприятий организатора
export const getOrganizerEvents = (organizerId: number) => {
  const events = mockDataUtils.getEventsByOrganizer(organizerId);
  console.log(`Мероприятия организатора ${organizerId}:`, events);
  return events;
};

// Пример 7: Работа с категориями
export const getCategoryInfo = (categoryId: number) => {
  const category = mockDataUtils.getCategoryById(categoryId);
  const events = mockDataUtils.getEventsByCategory(categoryId);
  
  console.log('Категория:', category);
  console.log('Мероприятия в категории:', events);
  
  return { category, events };
};
