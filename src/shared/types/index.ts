// Базовые типы
export interface BaseEntity {
  id: number;
  createdAt: string;
  updatedAt: string;
}

// Типы для пользователей
export interface User extends BaseEntity {
  name: string;
  email: string;
  password?: string;
  balance: number;
  roleId: number;
  avatar?: string;
  role?: Role;
  Speaker?: Speaker[];
  RoleChangeRequest?: RoleChangeRequest[];
}

export interface Role extends BaseEntity {
  name: string;
}

export interface RoleChangeRequest extends BaseEntity {
  userId: number;
  requestedRoleId: number;
  status: 'pending' | 'approved' | 'rejected';
  user?: User;
  role?: Role;
}

// Типы для мероприятий
export interface Event extends BaseEntity {
  name: string;
  description: string;
  date: string;
  image?: string;
  price: number;
  isPaid: boolean;
  organizerId: number;
  venueId?: number;
  organizer: User;
  venue?: Venue;
  categories: EventCategory[];
  speakers: EventSpeaker[];
  subscriptions: Subscription[];
}

export interface Venue extends BaseEntity {
  name: string;
  address: string;
  capacity: number;
  image?: string;
}

export interface Category extends BaseEntity {
  name: string;
}

export interface EventCategory extends BaseEntity {
  eventId: number;
  categoryId: number;
  event?: Event;
  category: Category;
}

export interface Speaker extends BaseEntity {
  name: string;
  biography: string;
  userId: number;
  avatar?: string;
  user?: User;
  events?: EventSpeaker[];
}

export interface EventSpeaker extends BaseEntity {
  eventId: number;
  speakerId: number;
  event?: Event;
  speaker: Speaker;
}

// Типы для подписок и транзакций
export interface Subscription extends BaseEntity {
  userId: number;
  eventId: number;
  user?: User;
  event?: Event;
}

export interface Transaction extends BaseEntity {
  amount: number;
  userId: number;
  eventId: number;
  user?: User;
  event?: Event;
}

// Типы для API ответов
export interface ApiResponse<T> {
  data: T;
  message?: string;
  error?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

// Типы для форм
export interface LoginFormData {
  name: string;
  password: string;
}

export interface RegisterFormData {
  name: string;
  email: string;
  password: string;
}

export interface EventFormData {
  name: string;
  description: string;
  date: string;
  image?: string;
  price: number;
  isPaid: boolean;
  venueId?: number;
  categoryIds: number[];
  speakerIds: number[];
}

export interface VenueFormData {
  name: string;
  address: string;
  capacity: number;
  image?: string;
}

export interface CategoryFormData {
  name: string;
}

export interface SpeakerFormData {
  name: string;
  biography: string;
  avatar?: string;
}

// Типы для фильтров и поиска
export interface EventFilters {
  categoryId?: number;
  searchQuery?: string;
  sortBy?: 'date' | 'name' | 'price';
  isPaid?: boolean;
  dateFrom?: string;
  dateTo?: string;
}

export interface PaginationParams {
  page: number;
  limit: number;
}

// Типы для состояний загрузки
export interface LoadingState {
  isLoading: boolean;
  error: string | null;
}

// Типы для уведомлений
export type NotificationType = 'success' | 'error' | 'warning' | 'info';

export interface Notification {
  id: string;
  message: string;
  type: NotificationType;
}

// Типы для координат
export interface Coordinates {
  latitude: number;
  longitude: number;
}

// Типы для адресов
export interface AddressSuggestion {
  name: string;
  coordinates: [number, number];
}

// Типы для экспорта/импорта
export interface ExportData {
  events?: Event[];
  users?: User[];
  categories?: Category[];
  venues?: Venue[];
  speakers?: Speaker[];
}

export interface ImportResult {
  success: boolean;
  message: string;
  importedCount: number;
  errors?: string[];
}