// Экспорт всех мок данных
export { mockRoles } from './roles';
export { mockUsers } from './users';
export { mockCategories } from './categories';
export { mockVenues } from './venues';
export { mockSpeakers } from './speakers';
export { mockEvents, mockEventCategories, mockEventSpeakers } from './events';
export { mockSubscriptions } from './subscriptions';
export { mockTransactions } from './transactions';

// Типы для мок данных
export type {
  Role,
  User,
  Category,
  Venue,
  Speaker,
  Event,
  EventCategory,
  EventSpeaker,
  Subscription,
  Transaction,
  EventFormData,
  VenueFormData,
  CategoryFormData,
  SpeakerFormData,
  LoginFormData,
  RegisterFormData,
  EventFilters,
  PaginationParams,
  ApiResponse,
  PaginatedResponse
} from '../types';

// Утилиты для работы с мок данными
export const mockDataUtils = {
  // Получить пользователя по ID
  getUserById: (id: number) => {
    const { mockUsers } = require('./users');
    return mockUsers.find((user: any) => user.id === id);
  },
  
  // Получить событие по ID
  getEventById: (id: number) => {
    const { mockEvents } = require('./events');
    return mockEvents.find((event: any) => event.id === id);
  },
  
  // Получить категорию по ID
  getCategoryById: (id: number) => {
    const { mockCategories } = require('./categories');
    return mockCategories.find((category: any) => category.id === id);
  },
  
  // Получить площадку по ID
  getVenueById: (id: number) => {
    const { mockVenues } = require('./venues');
    return mockVenues.find((venue: any) => venue.id === id);
  },
  
  // Получить спикера по ID
  getSpeakerById: (id: number) => {
    const { mockSpeakers } = require('./speakers');
    return mockSpeakers.find((speaker: any) => speaker.id === id);
  },
  
  // Получить подписки пользователя
  getUserSubscriptions: (userId: number) => {
    const { mockSubscriptions } = require('./subscriptions');
    return mockSubscriptions.filter((sub: any) => sub.userId === userId);
  },
  
  // Получить транзакции пользователя
  getUserTransactions: (userId: number) => {
    const { mockTransactions } = require('./transactions');
    return mockTransactions.filter((trans: any) => trans.userId === userId);
  },
  
  // Получить события по категории
  getEventsByCategory: (categoryId: number) => {
    const { mockEvents } = require('./events');
    return mockEvents.filter((event: any) => 
      event.categories.some((cat: any) => cat.categoryId === categoryId)
    );
  },
  
  // Получить события организатора
  getEventsByOrganizer: (organizerId: number) => {
    const { mockEvents } = require('./events');
    return mockEvents.filter((event: any) => event.organizerId === organizerId);
  },
  
  // Получить платные/бесплатные события
  getPaidEvents: (isPaid: boolean) => {
    const { mockEvents } = require('./events');
    return mockEvents.filter((event: any) => event.isPaid === isPaid);
  },
  
  // Получить события по дате
  getEventsByDateRange: (startDate: string, endDate: string) => {
    const { mockEvents } = require('./events');
    return mockEvents.filter((event: any) => 
      event.date >= startDate && event.date <= endDate
    );
  },
  
  // Поиск событий по названию
  searchEvents: (query: string) => {
    const { mockEvents } = require('./events');
    return mockEvents.filter((event: any) => 
      event.name.toLowerCase().includes(query.toLowerCase()) ||
      event.description.toLowerCase().includes(query.toLowerCase())
    );
  },
  
  // Получить статистику
  getStats: () => {
    const { mockEvents } = require('./events');
    const { mockUsers } = require('./users');
    const { mockSubscriptions } = require('./subscriptions');
    const { mockTransactions } = require('./transactions');
    
    return {
      totalEvents: mockEvents.length,
      totalUsers: mockUsers.length,
      totalSubscriptions: mockSubscriptions.length,
      totalTransactions: mockTransactions.length,
      totalRevenue: mockTransactions.reduce((sum: number, trans: any) => sum + trans.amount, 0),
      paidEvents: mockEvents.filter((event: any) => event.isPaid).length,
      freeEvents: mockEvents.filter((event: any) => !event.isPaid).length
    };
  }
};

// Константы для тестирования
export const MOCK_CONSTANTS = {
  DEFAULT_PAGE_SIZE: 10,
  MAX_EVENTS_PER_PAGE: 20,
  DEFAULT_SORT_BY: 'date' as const,
  DATE_FORMAT: 'YYYY-MM-DD',
  DATETIME_FORMAT: 'YYYY-MM-DDTHH:mm:ssZ'
};
