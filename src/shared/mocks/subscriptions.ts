import { Subscription } from '../types';
import { mockUsers } from './users';
import { mockEvents } from './events';

export const mockSubscriptions: Subscription[] = [
  {
    id: 1,
    userId: 4,
    eventId: 1,
    user: mockUsers[3], // Анна Козлова
    event: mockEvents[0], // Конференция по ИИ
    createdAt: '2024-02-01T10:00:00Z',
    updatedAt: '2024-02-01T10:00:00Z'
  },
  {
    id: 2,
    userId: 6,
    eventId: 1,
    user: mockUsers[5], // Сергей Морозов
    event: mockEvents[0], // Конференция по ИИ
    createdAt: '2024-02-02T14:30:00Z',
    updatedAt: '2024-02-02T14:30:00Z'
  },
  {
    id: 3,
    userId: 8,
    eventId: 1,
    user: mockUsers[7], // Игорь Лебедев
    event: mockEvents[0], // Конференция по ИИ
    createdAt: '2024-02-03T09:15:00Z',
    updatedAt: '2024-02-03T09:15:00Z'
  },
  {
    id: 4,
    userId: 4,
    eventId: 2,
    user: mockUsers[3], // Анна Козлова
    event: mockEvents[1], // Саммит цифровой трансформации
    createdAt: '2024-02-05T16:45:00Z',
    updatedAt: '2024-02-05T16:45:00Z'
  },
  {
    id: 5,
    userId: 6,
    eventId: 3,
    user: mockUsers[5], // Сергей Морозов
    event: mockEvents[2], // Мастер-класс по веб-разработке
    createdAt: '2024-02-10T11:20:00Z',
    updatedAt: '2024-02-10T11:20:00Z'
  },
  {
    id: 6,
    userId: 8,
    eventId: 3,
    user: mockUsers[7], // Игорь Лебедев
    event: mockEvents[2], // Мастер-класс по веб-разработке
    createdAt: '2024-02-12T13:10:00Z',
    updatedAt: '2024-02-12T13:10:00Z'
  },
  {
    id: 7,
    userId: 4,
    eventId: 4,
    user: mockUsers[3], // Анна Козлова
    event: mockEvents[3], // Семинар по здоровому образу жизни
    createdAt: '2024-02-15T08:30:00Z',
    updatedAt: '2024-02-15T08:30:00Z'
  },
  {
    id: 8,
    userId: 6,
    eventId: 5,
    user: mockUsers[5], // Сергей Морозов
    event: mockEvents[4], // Выставка современного искусства
    createdAt: '2024-02-18T15:00:00Z',
    updatedAt: '2024-02-18T15:00:00Z'
  },
  {
    id: 9,
    userId: 8,
    eventId: 6,
    user: mockUsers[7], // Игорь Лебедев
    event: mockEvents[5], // Турнир по киберспорту
    createdAt: '2024-02-20T12:00:00Z',
    updatedAt: '2024-02-20T12:00:00Z'
  },
  {
    id: 10,
    userId: 4,
    eventId: 7,
    user: mockUsers[3], // Анна Козлова
    event: mockEvents[6], // Бесплатный вебинар по маркетингу
    createdAt: '2024-02-22T17:30:00Z',
    updatedAt: '2024-02-22T17:30:00Z'
  },
  {
    id: 11,
    userId: 6,
    eventId: 7,
    user: mockUsers[5], // Сергей Морозов
    event: mockEvents[6], // Бесплатный вебинар по маркетингу
    createdAt: '2024-02-23T10:15:00Z',
    updatedAt: '2024-02-23T10:15:00Z'
  },
  {
    id: 12,
    userId: 8,
    eventId: 8,
    user: mockUsers[7], // Игорь Лебедев
    event: mockEvents[7], // Воркшоп по дизайну интерфейсов
    createdAt: '2024-02-25T14:45:00Z',
    updatedAt: '2024-02-25T14:45:00Z'
  }
];
