import { Event, EventCategory, EventSpeaker } from '../types';
import { mockUsers } from './users';
import { mockVenues } from './venues';
import { mockCategories } from './categories';
import { mockSpeakers } from './speakers';

// Создаем связи между событиями и категориями
const mockEventCategories: EventCategory[] = [
  {
    id: 1,
    eventId: 1,
    categoryId: 1,
    category: mockCategories[0], // Технологии
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-01T00:00:00Z'
  },
  {
    id: 2,
    eventId: 1,
    categoryId: 7,
    category: mockCategories[6], // Наука
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-01T00:00:00Z'
  },
  {
    id: 3,
    eventId: 2,
    categoryId: 2,
    category: mockCategories[1], // Бизнес
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-01T00:00:00Z'
  },
  {
    id: 4,
    eventId: 3,
    categoryId: 3,
    category: mockCategories[2], // Образование
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-01T00:00:00Z'
  },
  {
    id: 5,
    eventId: 4,
    categoryId: 4,
    category: mockCategories[3], // Здоровье
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-01T00:00:00Z'
  },
  {
    id: 6,
    eventId: 5,
    categoryId: 5,
    category: mockCategories[4], // Искусство
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-01T00:00:00Z'
  },
  {
    id: 7,
    eventId: 6,
    categoryId: 6,
    category: mockCategories[5], // Спорт
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-01T00:00:00Z'
  }
];

// Создаем связи между событиями и спикерами
const mockEventSpeakers: EventSpeaker[] = [
  {
    id: 1,
    eventId: 1,
    speakerId: 1,
    speaker: mockSpeakers[0], // Дмитрий Сидоров
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-01T00:00:00Z'
  },
  {
    id: 2,
    eventId: 1,
    speakerId: 3,
    speaker: mockSpeakers[2], // Алексей Козлов
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-01T00:00:00Z'
  },
  {
    id: 3,
    eventId: 2,
    speakerId: 4,
    speaker: mockSpeakers[3], // Татьяна Смирнова
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-01T00:00:00Z'
  },
  {
    id: 4,
    eventId: 3,
    speakerId: 2,
    speaker: mockSpeakers[1], // Ольга Новикова
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-01T00:00:00Z'
  },
  {
    id: 5,
    eventId: 4,
    speakerId: 5,
    speaker: mockSpeakers[4], // Михаил Волков
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-01T00:00:00Z'
  },
  {
    id: 6,
    eventId: 5,
    speakerId: 6,
    speaker: mockSpeakers[5], // Екатерина Морозова
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-01T00:00:00Z'
  }
];

export const mockEvents: Event[] = [
  {
    id: 1,
    name: 'Конференция по искусственному интеллекту',
    description: 'Крупнейшая конференция по ИИ в России. Обсуждение последних достижений в области машинного обучения, нейронных сетей и их практического применения.',
    date: '2024-03-15T10:00:00Z',
    image: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=800',
    price: 5000,
    isPaid: true,
    organizerId: 2,
    venueId: 1,
    organizer: mockUsers[1],
    venue: mockVenues[0],
    categories: [mockEventCategories[0], mockEventCategories[1]],
    speakers: [mockEventSpeakers[0], mockEventSpeakers[1]],
    subscriptions: [],
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-01T00:00:00Z'
  },
  {
    id: 2,
    name: 'Саммит цифровой трансформации бизнеса',
    description: 'Практические кейсы внедрения цифровых технологий в бизнес-процессы. Опыт ведущих компаний и экспертные рекомендации.',
    date: '2024-03-20T09:00:00Z',
    image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800',
    price: 3000,
    isPaid: true,
    organizerId: 5,
    venueId: 2,
    organizer: mockUsers[4],
    venue: mockVenues[1],
    categories: [mockEventCategories[2]],
    speakers: [mockEventSpeakers[2]],
    subscriptions: [],
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-01T00:00:00Z'
  },
  {
    id: 3,
    name: 'Мастер-класс по веб-разработке',
    description: 'Интенсивный курс по современным технологиям веб-разработки. React, Node.js, TypeScript и лучшие практики разработки.',
    date: '2024-03-25T14:00:00Z',
    image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800',
    price: 0,
    isPaid: false,
    organizerId: 1,
    venueId: 3,
    organizer: mockUsers[0],
    venue: mockVenues[2],
    categories: [mockEventCategories[3]],
    speakers: [mockEventSpeakers[3]],
    subscriptions: [],
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-01T00:00:00Z'
  },
  {
    id: 4,
    name: 'Семинар по здоровому образу жизни',
    description: 'Современные подходы к здоровому питанию, фитнесу и ментальному здоровью. Практические советы от экспертов.',
    date: '2024-04-01T11:00:00Z',
    image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800',
    price: 1500,
    isPaid: true,
    organizerId: 2,
    venueId: 4,
    organizer: mockUsers[1],
    venue: mockVenues[3],
    categories: [mockEventCategories[4]],
    speakers: [mockEventSpeakers[4]],
    subscriptions: [],
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-01T00:00:00Z'
  },
  {
    id: 5,
    name: 'Выставка современного искусства',
    description: 'Экспозиция работ молодых художников и скульпторов. Интерактивные инсталляции и мастер-классы по живописи.',
    date: '2024-04-05T12:00:00Z',
    image: 'https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=800',
    price: 800,
    isPaid: true,
    organizerId: 5,
    venueId: 6,
    organizer: mockUsers[4],
    venue: mockVenues[5],
    categories: [mockEventCategories[5]],
    speakers: [mockEventSpeakers[5]],
    subscriptions: [],
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-01T00:00:00Z'
  },
  {
    id: 6,
    name: 'Турнир по киберспорту',
    description: 'Соревнования по популярным киберспортивным дисциплинам. Призовой фонд 100,000 рублей.',
    date: '2024-04-10T16:00:00Z',
    image: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=800',
    price: 2000,
    isPaid: true,
    organizerId: 1,
    venueId: 2,
    organizer: mockUsers[0],
    venue: mockVenues[1],
    categories: [mockEventCategories[6]],
    speakers: [],
    subscriptions: [],
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-01T00:00:00Z'
  },
  {
    id: 7,
    name: 'Бесплатный вебинар по маркетингу',
    description: 'Основы digital-маркетинга для начинающих. SEO, контекстная реклама, социальные сети.',
    date: '2024-04-15T19:00:00Z',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800',
    price: 0,
    isPaid: false,
    organizerId: 2,
    venueId: 5,
    organizer: mockUsers[1],
    venue: mockVenues[4],
    categories: [mockEventCategories[2]],
    speakers: [mockEventSpeakers[2]],
    subscriptions: [],
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-01T00:00:00Z'
  },
  {
    id: 8,
    name: 'Воркшоп по дизайну интерфейсов',
    description: 'Практический курс по созданию пользовательских интерфейсов. Figma, принципы UX/UI дизайна.',
    date: '2024-04-20T13:00:00Z',
    image: 'https://images.unsplash.com/photo-1558655146-d09347e92766?w=800',
    price: 2500,
    isPaid: true,
    organizerId: 5,
    venueId: 3,
    organizer: mockUsers[4],
    venue: mockVenues[2],
    categories: [mockEventCategories[0]],
    speakers: [mockEventSpeakers[5]],
    subscriptions: [],
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-01T00:00:00Z'
  }
];

export { mockEventCategories, mockEventSpeakers };
