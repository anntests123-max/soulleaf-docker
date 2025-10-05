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

export interface BookCardItem {
  id: number;
  title: string;
  author: string;
  rating: number | null;
  pages: number | null;
  coverImageUrl: string | null;
}

export interface Quote {
  id: number;
  content: string;
  pageNumber: number | null;
  createdAt: string;
  bookId: number;
}

export interface CreateQuoteDto {
  content: string;
  pageNumber?: number; 
}

export interface UpdateQuoteDto {
  content: string;
  pageNumber?: number; 
}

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