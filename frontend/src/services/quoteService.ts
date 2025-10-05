import apiClient from './apiClient';
import { Quote, CreateQuoteDto, UpdateQuoteDto } from '../components/types';

export const quoteService = {
  async getAll(): Promise<Quote[]> {
    try {
      return await apiClient<Quote[]>('/api/Quote');
    } catch (error) {
      if (error instanceof Error) {
        throw new Error(`Не удалось загрузить цитаты: ${error.message}`);
      }
      throw new Error('Произошла ошибка при загрузке цитат');
    }
  },

  async getById(id: number): Promise<Quote> {
    try {
      return await apiClient<Quote>(`/api/Quote/${id}`);
    } catch (error) {
      if (error instanceof Error) {
        if (error.message.includes('404')) {
          throw new Error('Цитата не найдена');
        }
        throw new Error(`Не удалось загрузить цитату: ${error.message}`);
      }
      throw new Error('Произошла ошибка при загрузке цитаты');
    }
  },

  async create(bookId: number, createDto: CreateQuoteDto): Promise<Quote> {
    try {
      return await apiClient<Quote>(`/api/Quote/${bookId}`, {
        method: 'POST',
        body: JSON.stringify(createDto),
      });
    } catch (error) {
      if (error instanceof Error) {
        if (error.message.includes('400')) {
          throw new Error('Книга не существует или не принадлежит вам');
        }
        throw new Error(`Не удалось создать цитату: ${error.message}`);
      }
      throw new Error('Произошла ошибка при создании цитаты');
    }
  },

  async update(id: number, updateDto: UpdateQuoteDto): Promise<Quote> {
    try {
      return await apiClient<Quote>(`/api/Quote/${id}`, {
        method: 'PUT',
        body: JSON.stringify(updateDto),
      });
    } catch (error) {
      if (error instanceof Error) {
        if (error.message.includes('404')) {
          throw new Error('Цитата не найдена');
        }
        throw new Error(`Не удалось обновить цитату: ${error.message}`);
      }
      throw new Error('Произошла ошибка при обновлении цитаты');
    }
  },

  async delete(id: number): Promise<void> {
    try {
      await apiClient(`/api/Quote/${id}`, {
        method: 'DELETE',
      });
    } catch (error) {
      if (error instanceof Error) {
        if (error.message.includes('404')) {
          throw new Error('Цитата не найдена');
        }
        throw new Error(`Не удалось удалить цитату: ${error.message}`);
      }
      throw new Error('Произошла ошибка при удалении цитаты');
    }
  }
};