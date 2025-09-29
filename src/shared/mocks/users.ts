import { User } from '../types';
import { mockRoles } from './roles';

export const mockUsers: User[] = [
  {
    id: 1,
    name: 'Александр Иванов',
    email: 'admin@dogpad.ru',
    balance: 10000,
    roleId: 1,
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150',
    role: mockRoles[0],
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-01T00:00:00Z'
  },
  {
    id: 2,
    name: 'Мария Петрова',
    email: 'organizer@dogpad.ru',
    balance: 5000,
    roleId: 2,
    avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150',
    role: mockRoles[1],
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-01T00:00:00Z'
  },
  {
    id: 3,
    name: 'Дмитрий Сидоров',
    email: 'speaker@dogpad.ru',
    balance: 3000,
    roleId: 3,
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150',
    role: mockRoles[2],
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-01T00:00:00Z'
  },
  {
    id: 4,
    name: 'Анна Козлова',
    email: 'participant@dogpad.ru',
    balance: 1500,
    roleId: 4,
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150',
    role: mockRoles[3],
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-01T00:00:00Z'
  },
  {
    id: 5,
    name: 'Елена Волкова',
    email: 'elena@dogpad.ru',
    balance: 2500,
    roleId: 2,
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150',
    role: mockRoles[1],
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-01T00:00:00Z'
  },
  {
    id: 6,
    name: 'Сергей Морозов',
    email: 'sergey@dogpad.ru',
    balance: 800,
    roleId: 4,
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150',
    role: mockRoles[3],
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-01T00:00:00Z'
  },
  {
    id: 7,
    name: 'Ольга Новикова',
    email: 'olga@dogpad.ru',
    balance: 2000,
    roleId: 3,
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150',
    role: mockRoles[2],
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-01T00:00:00Z'
  },
  {
    id: 8,
    name: 'Игорь Лебедев',
    email: 'igor@dogpad.ru',
    balance: 1200,
    roleId: 4,
    avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150',
    role: mockRoles[3],
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-01T00:00:00Z'
  }
];
