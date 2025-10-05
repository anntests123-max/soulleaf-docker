import { useState, useEffect } from 'react';
import { bookService } from '../services/bookService';
import { Book } from '../components/types';

export const useBookDetails = (bookId?: string) => {
  const [book, setBook] = useState<Book | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);

  // Загрузка книги
  useEffect(() => {
    const loadBook = async () => {
      if (!bookId) return;
      
      try {
        setIsLoading(true);
        const bookData = await bookService.getById(parseInt(bookId));
        setBook(bookData);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Ошибка загрузки');
      } finally {
        setIsLoading(false);
      }
    };

    loadBook();
  }, [bookId]);

  // Обновление книги
  const updateBook = async (formData: FormData): Promise<Book> => {
  if (!bookId) throw new Error('Book ID is required');
  
  try {
    setIsSaving(true);
    const updatedBook = await bookService.update(parseInt(bookId), formData);
    setBook(updatedBook); // Обновляем состояние
    return updatedBook; // ВОЗВРАЩАЕМ книгу!
  } catch (err) {
    setError(err instanceof Error ? err.message : 'Ошибка сохранения');
    throw err; // Пробрасываем ошибку дальше
  } finally {
    setIsSaving(false);
  }
};

  // Удаление книги
  const deleteBook = async (): Promise<boolean> => {
    if (!bookId) return false;
    
    try {
      await bookService.delete(parseInt(bookId));
      return true;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Ошибка удаления');
      return false;
    }
  };

  return {
    book,
    isLoading,
    error,
    isSaving,
    updateBook,
    deleteBook,
    setBook // Для локальных изменений
  };
};