// src/services/authService.ts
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
    return apiClient<AuthResponse>('/api/Account/login', {
      method: 'POST',
      body: JSON.stringify(loginData),
    });
  },

  // Регистрация
  async register(registerData: RegisterData): Promise<AuthResponse> {
    return apiClient<AuthResponse>('/api/Account/register', {
      method: 'POST',
      body: JSON.stringify(registerData),
    });
  }
};