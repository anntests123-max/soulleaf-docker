// ==================== КНИГИ ====================

// Полная книга с API
export interface Book {
  id: number;
  title: string;
  author: string;
  series: string | null;
  description: string | null;
  rating: number | null;
  pages: number | null;
  readDate: string | null;
  coverImageUrl: string | null;
  userId: string;
}

// Для создания книги (форма)
export interface CreateBookDto {
  title: string;
  author: string;
  series?: string;
  description?: string;
  rating?: number;
  pages?: number;
  readDate?: string;
  coverImage?: File;
}

// Для обновления книги (форма)
export interface UpdateBookDto {
  title?: string;
  author?: string;
  series?: string;
  description?: string;
  rating?: number;
  pages?: number;
  readDate?: string;
  coverImage?: File;
  removeCover?: boolean;
}

// Укороченная версия для карточки
export interface BookCardItem {
  id: number;
  title: string;
  author: string;
  rating: number | null;
  pages: number | null;
  coverImageUrl: string | null;
}

// ==================== ЦИТАТЫ ====================

// Цитата с API
export interface Quote {
  id: number;
  content: string;
  pageNumber: number | null;
  createdAt: string;
  bookId: number;
}

// Для создания/обновления цитаты (используем в сервисах)
export interface CreateQuoteDto {
  content: string;
  pageNumber?: number; // Здесь меняем null на undefined для совместимости
}

export interface UpdateQuoteDto {
  content: string;
  pageNumber?: number; // Здесь меняем null на undefined
}

// ==================== АУТЕНТИФИКАЦИЯ ====================

export interface LoginDto {
  username: string;
  password: string;
}

export interface RegisterDto {
  username: string;
  email: string;
  password: string;
}

export interface AuthResponse {
  userName: string;
  email: string;
  token: string;
}

// ==================== ПОИСК И ФИЛЬТРЫ ====================

export interface BookQuery {
  title?: string;
  author?: string;
  minRating?: number;
  maxRating?: number;
  sortBy?: string;
  isDescending?: boolean;
  pageNumber: number;
  pageSize: number;
}