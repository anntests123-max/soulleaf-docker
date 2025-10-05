import { bookService } from './services/bookService';

// Проверка работы API
export const testAPI = async () => {
  try {
    const token = localStorage.getItem('token');
    console.log('Токен в localStorage:', token);
    
    // Простой запрос для проверки
    const books = await bookService.getAll({
      pageNumber: 1,
      pageSize: 25
    });
    
    console.log('Книги получены:', books);
    return true;
  } catch (error) {
    console.error('Ошибка API:', error);
    return false;
  }
};