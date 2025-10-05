import apiClient from './apiClient';
import { Quote, CreateQuoteDto, UpdateQuoteDto } from '../components/types';

export const quoteService = {
  // Получить все цитаты пользователя
  async getAll(): Promise<Quote[]> {
    return apiClient<Quote[]>('/api/Quote');
  },

  // Получить цитату по ID
  async getById(id: number): Promise<Quote> {
    return apiClient<Quote>(`/api/Quote/${id}`);
  },

  // Создать цитату
  async create(bookId: number, createDto: CreateQuoteDto): Promise<Quote> {
    return apiClient<Quote>(`/api/Quote/${bookId}`, {
      method: 'POST',
      body: JSON.stringify(createDto),
    });
  },

  // Обновить цитату
  async update(id: number, updateDto: UpdateQuoteDto): Promise<Quote> {
    return apiClient<Quote>(`/api/Quote/${id}`, {
      method: 'PUT',
      body: JSON.stringify(updateDto),
    });
  },

  // Удалить цитату
  async delete(id: number): Promise<void> {
    await apiClient(`/api/Quote/${id}`, {
      method: 'DELETE',
    });
  }
};