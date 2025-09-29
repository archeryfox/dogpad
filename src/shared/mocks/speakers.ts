import { Speaker } from '../types';
import { mockUsers } from './users';

export const mockSpeakers: Speaker[] = [
  {
    id: 1,
    name: 'Дмитрий Сидоров',
    biography: 'Эксперт в области искусственного интеллекта и машинного обучения. Более 10 лет опыта в разработке AI-решений для крупных корпораций.',
    userId: 3,
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150',
    user: mockUsers[2],
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-01T00:00:00Z'
  },
  {
    id: 2,
    name: 'Ольга Новикова',
    biography: 'Специалист по цифровой трансформации бизнеса. Помогает компаниям адаптироваться к цифровой эре и внедрять инновационные решения.',
    userId: 7,
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150',
    user: mockUsers[6],
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-01T00:00:00Z'
  },
  {
    id: 3,
    name: 'Алексей Козлов',
    biography: 'Ведущий разработчик с опытом работы в топ-5 IT-компаниях. Эксперт по архитектуре микросервисов и DevOps практикам.',
    userId: 1,
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150',
    user: mockUsers[0],
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-01T00:00:00Z'
  },
  {
    id: 4,
    name: 'Татьяна Смирнова',
    biography: 'Маркетинг-директор с 15-летним опытом. Специализируется на digital-маркетинге, брендинге и стратегическом планировании.',
    userId: 2,
    avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150',
    user: mockUsers[1],
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-01T00:00:00Z'
  },
  {
    id: 5,
    name: 'Михаил Волков',
    biography: 'Финансовый аналитик и инвестиционный консультант. Эксперт по криптовалютам и блокчейн-технологиям.',
    userId: 4,
    avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150',
    user: mockUsers[3],
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-01T00:00:00Z'
  },
  {
    id: 6,
    name: 'Екатерина Морозова',
    biography: 'UX/UI дизайнер с международным опытом. Создавала интерфейсы для продуктов с аудиторией более 10 млн пользователей.',
    userId: 5,
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150',
    user: mockUsers[4],
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-01T00:00:00Z'
  }
];
