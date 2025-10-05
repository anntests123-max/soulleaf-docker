// Для Docker используем относительные пути
export const API_BASE_URL = process.env.NODE_ENV === 'production' 
  ? ''  // Пустую строку - запросы будут идти напрямую
  : 'http://localhost:8080';  // HTTP на порту 8080