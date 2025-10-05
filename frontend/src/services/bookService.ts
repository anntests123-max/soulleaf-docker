import apiClient from './apiClient';
import { Book } from '../components/types';
import { BookQuery } from '../components/Book/BookSearch';

export interface BooksResponse {
  books: Book[];
  totalCount: number;
}

export const bookService = {
  // Получить все книги с пагинацией и фильтрами
  async getAll(query: BookQuery): Promise<BooksResponse> {
    const params = new URLSearchParams();
    
    if (query.title) params.append('title', query.title);
    if (query.author) params.append('author', query.author);
    if (query.minRating !== undefined) params.append('minRating', query.minRating.toString());
    if (query.maxRating !== undefined) params.append('maxRating', query.maxRating.toString());
    if (query.sortBy) params.append('sortBy', query.sortBy);
    if (query.isDescending !== undefined) params.append('isDesending', query.isDescending.toString());
    
    params.append('pageNumber', query.pageNumber.toString());
    params.append('pageSize', query.pageSize.toString());

    const books = await apiClient<Book[]>(`/api/Book?${params.toString()}`);
    return {
      books: books,
      totalCount: 0 // Заполним в компоненте
    };
  },

  // Получить одну книгу
  async getById(id: number): Promise<Book> {
    return apiClient<Book>(`/api/Book/${id}`);
  },

  // Создать книгу
  async create(formData: FormData): Promise<Book> {
    return apiClient<Book>('/api/Book', {
      method: 'POST',
      body: formData,
    });
  },

  // Обновить книгу
  async update(id: number, formData: FormData): Promise<Book> {
    return apiClient<Book>(`/api/Book/${id}`, {
      method: 'PUT',
      body: formData,
    });
  },

  // Удалить книгу
  async delete(id: number): Promise<void> {
    await apiClient(`/api/Book/${id}`, {
      method: 'DELETE',
    });
  }
};