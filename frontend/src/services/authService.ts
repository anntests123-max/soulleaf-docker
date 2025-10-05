import apiClient from './apiClient';

export interface LoginData {
  username: string;
  password: string;
}

export interface RegisterData {
  username: string;
  email: string;
  password: string;
}

export interface AuthResponse {
  userName: string;
  email: string;
  token: string;
}

export const authService = {
  // Вход
  async login(loginData: LoginData): Promise<AuthResponse> {
    try {
      return await apiClient<AuthResponse>('/api/Account/login', {
        method: 'POST',
        body: JSON.stringify(loginData),
      });
    } catch (error) {
      if (error instanceof Error) {
        if (error.message.includes('Неверное имя пользователя или пароль')) {
          throw new Error('Неверное имя пользователя или пароль');
        }
        if (error.message.includes('401')) {
          throw new Error('Неверное имя пользователя или пароль');
        }
        throw new Error(`Ошибка входа: ${error.message}`);
      }
      throw new Error('Произошла неизвестная ошибка при входе');
    }
  },

  async register(registerData: RegisterData): Promise<AuthResponse> {
    try {
      return await apiClient<AuthResponse>('/api/Account/register', {
        method: 'POST',
        body: JSON.stringify(registerData),
      });
    } catch (error) {
      if (error instanceof Error) {
        if (error.message.includes('Пользователь с таким email уже существует') ||
            error.message.includes('Пользователь с таким именем уже существует') ||
            error.message.includes('Пароль должен')) {
          throw error;
        }
        
        if (error.message.includes('400')) {
          throw new Error('Ошибка регистрации. Проверьте введенные данные');
        }
        
        throw new Error(`Ошибка регистрации: ${error.message}`);
      }
      throw new Error('Произошла неизвестная ошибка при регистрации');
    }
  }
};