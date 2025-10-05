import { useState, useEffect } from 'react';
import { quoteService } from '../services/quoteService';
import { Quote, CreateQuoteDto, UpdateQuoteDto } from '../components/types';

export const useQuotes = (bookId?: string) => {
  const [quotes, setQuotes] = useState<Quote[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Загрузка всех цитат пользователя
  useEffect(() => {
    const loadQuotes = async () => {
      try {
        setIsLoading(true);
        const allQuotes = await quoteService.getAll();
        // Фильтруем цитаты только для этой книги
        const bookQuotes = allQuotes.filter(quote => 
          bookId && quote.bookId === parseInt(bookId)
        );
        setQuotes(bookQuotes);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Ошибка загрузки цитат');
      } finally {
        setIsLoading(false);
      }
    };

    loadQuotes();
  }, [bookId]);

  // Добавление цитаты
  const addQuote = async (content: string, pageNumber?: number): Promise<Quote> => {
    if (!bookId) throw new Error('Book ID is required');
    
    const createDto: CreateQuoteDto = {
      content,
      pageNumber: pageNumber || undefined // Преобразуем null/undefined в undefined
    };
    
    const newQuote = await quoteService.create(parseInt(bookId), createDto);
    setQuotes(prev => [...prev, newQuote]);
    return newQuote;
  };

  // Обновление цитаты
  const updateQuote = async (id: number, content: string, pageNumber?: number): Promise<Quote> => {
    const updateDto: UpdateQuoteDto = {
      content,
      pageNumber: pageNumber || undefined // Преобразуем null/undefined в undefined
    };
    
    const updatedQuote = await quoteService.update(id, updateDto);
    setQuotes(prev => prev.map(quote => 
      quote.id === id ? updatedQuote : quote
    ));
    return updatedQuote;
  };

  // Удаление цитаты
  const deleteQuote = async (id: number): Promise<void> => {
    await quoteService.delete(id);
    setQuotes(prev => prev.filter(quote => quote.id !== id));
  };

  return {
    quotes,
    isLoading,
    error,
    addQuote,
    updateQuote,
    deleteQuote,
    setQuotes
  };
};