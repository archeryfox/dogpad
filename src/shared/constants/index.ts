// API endpoints
export const API_ENDPOINTS = {
  AUTH: {
    LOGIN: '/auth/login',
    REGISTER: '/auth/register',
    LOGOUT: '/auth/logout',
    PROFILE: '/profile',
  },
  EVENTS: {
    BASE: '/events',
    EXPORT: '/events/export',
    IMPORT: '/events/import',
  },
  USERS: {
    BASE: '/users',
    EXPORT: '/users/export',
    IMPORT: '/users/import',
  },
  CATEGORIES: {
    BASE: '/categories',
  },
  VENUES: {
    BASE: '/venues',
  },
  SPEAKERS: {
    BASE: '/speakers',
  },
  SUBSCRIPTIONS: {
    BASE: '/subscriptions',
    PAID: '/subscriptions/paid',
  },
  TRANSACTIONS: {
    BASE: '/transactions',
    PAYMENT: '/transactions/payment',
  },
  ROLE_CHANGE_REQUESTS: {
    BASE: '/role-change-requests',
  },
} as const;

// User roles
export const USER_ROLES = {
  USER: 'user',
  ADMIN: 'admin',
  SPEAKER: 'speaker',
  ORGANIZER: 'organizer',
  DB_ADMIN: 'db_admin',
} as const;

export const USER_ROLE_IDS = {
  USER: 1,
  ADMIN: 2,
  SPEAKER: 3,
  ORGANIZER: 4,
  DB_ADMIN: 5,
} as const;

// Event types
export const EVENT_TYPES = {
  FREE: 'free',
  PAID: 'paid',
} as const;

// Subscription status
export const SUBSCRIPTION_STATUS = {
  ACTIVE: 'active',
  CANCELLED: 'cancelled',
} as const;

// Transaction types
export const TRANSACTION_TYPES = {
  PAYMENT: 'payment',
  REFUND: 'refund',
} as const;

// Notification types
export const NOTIFICATION_TYPES = {
  SUCCESS: 'success',
  ERROR: 'error',
  WARNING: 'warning',
  INFO: 'info',
} as const;

// Pagination
export const PAGINATION = {
  DEFAULT_PAGE_SIZE: 9,
  PAGE_SIZES: [6, 9, 12, 24],
} as const;

// Sort options
export const SORT_OPTIONS = {
  DATE: 'date',
  NAME: 'name',
  PRICE: 'price',
} as const;

// File types
export const FILE_TYPES = {
  CSV: 'csv',
  SQL: 'sql',
} as const;

// Animation durations
export const ANIMATION_DURATION = {
  FAST: 0.2,
  NORMAL: 0.3,
  SLOW: 0.5,
} as const;

// Breakpoints
export const BREAKPOINTS = {
  SM: '640px',
  MD: '768px',
  LG: '1024px',
  XL: '1280px',
  '2XL': '1536px',
} as const;