import apiClient from './apiClient';
import { Book } from '../components/types';
import { BookQuery } from '../components/Book/BookSearch';

export interface BooksResponse {
  books: Book[];
  totalCount: number;
}

export const bookService = {
  async getAll(query: BookQuery): Promise<BooksResponse> {
    try {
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
        totalCount: 0 
      };
    } catch (error) {
      if (error instanceof Error) {
        throw new Error(`Не удалось загрузить книги: ${error.message}`);
      }
      throw new Error('Произошла ошибка при загрузке книг');
    }
  },

  async getById(id: number): Promise<Book> {
    try {
      return await apiClient<Book>(`/api/Book/${id}`);
    } catch (error) {
      if (error instanceof Error) {
        if (error.message.includes('404')) {
          throw new Error('Книга не найдена');
        }
        throw new Error(`Не удалось загрузить книгу: ${error.message}`);
      }
      throw new Error('Произошла ошибка при загрузке книги');
    }
  },

  async create(formData: FormData): Promise<Book> {
    try {
      return await apiClient<Book>('/api/Book', {
        method: 'POST',
        body: formData,
      });
    } catch (error) {
      if (error instanceof Error) {
        throw new Error(`Не удалось создать книгу: ${error.message}`);
      }
      throw new Error('Произошла ошибка при создании книги');
    }
  },

  async update(id: number, formData: FormData): Promise<Book> {
    try {
      return await apiClient<Book>(`/api/Book/${id}`, {
        method: 'PUT',
        body: formData,
      });
    } catch (error) {
      if (error instanceof Error) {
        if (error.message.includes('404')) {
          throw new Error('Книга не найдена');
        }
        throw new Error(`Не удалось обновить книгу: ${error.message}`);
      }
      throw new Error('Произошла ошибка при обновлении книги');
    }
  },

  async delete(id: number): Promise<void> {
    try {
      await apiClient(`/api/Book/${id}`, {
        method: 'DELETE',
      });
    } catch (error) {
      if (error instanceof Error) {
        if (error.message.includes('404')) {
          throw new Error('Книга не найдена');
        }
        throw new Error(`Не удалось удалить книгу: ${error.message}`);
      }
      throw new Error('Произошла ошибка при удалении книги');
    }
  }
};