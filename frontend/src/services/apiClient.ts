import { API_BASE_URL } from '../constants/config';

const transformValidationErrors = (errorData: any): string => {
  if (errorData.errors && Array.isArray(errorData.errors)) {
    const russianErrors = errorData.errors.map((err: any) => {
      switch (err.code) {
        case 'PasswordTooShort':
          return 'Пароль должен быть не менее 12 символов';
        case 'PasswordRequiresNonAlphanumeric':
          return 'Пароль должен содержать хотя бы один специальный символ (!, @, #, $, %)';
        case 'PasswordRequiresLower':
          return 'Пароль должен содержать хотя бы одну строчную букву (a-z)';
        case 'PasswordRequiresUpper':
          return 'Пароль должен содержать хотя бы одну заглавную букву (A-Z)';
        case 'PasswordRequiresDigit':
          return 'Пароль должен содержать хотя бы одну цифру (0-9)';
        case 'DuplicateUserName':
          return 'Пользователь с таким именем уже существует';
        case 'DuplicateEmail':
          return 'Пользователь с таким email уже существует';
        case 'InvalidUserName':
          return 'Некорректное имя пользователя';
        case 'InvalidEmail':
          return 'Некорректный email адрес';
        default:
          return err.description || 'Ошибка валидации';
      }
    });
    return russianErrors.join('\n');
  }

  if (errorData.error) {
    const errorMessages: { [key: string]: string } = {
      'Некорректное имя пользователя': 'Неверное имя пользователя или пароль',
      'Имя пользователя не привязано либо пароль не верный': 'Неверное имя пользователя или пароль',
      'Пользователь с таким email уже существует': 'Пользователь с таким email уже существует',
      'Пользователь с таким именем уже существует': 'Пользователь с таким именем уже существует'
    };
    return errorMessages[errorData.error] || errorData.error;
  }

  return 'Произошла ошибка';
};

async function apiClient<T>(
  endpoint: string, 
  options: RequestInit = {}
): Promise<T> {
  const token = localStorage.getItem('token');
  const url = `${API_BASE_URL}${endpoint}`;

  const defaultHeaders: HeadersInit = {
    'Authorization': `Bearer ${token}`,
  };

  if (!(options.body instanceof FormData)) {
    defaultHeaders['Content-Type'] = 'application/json';
  }

  const config: RequestInit = {
    ...options,
    headers: {
      ...defaultHeaders,
      ...options.headers,
    },
  };

  try {
    const response = await fetch(url, config);

    if (!response.ok) {
      let errorMessage = 'Произошла ошибка';
      
      try {
        const errorText = await response.text();
        
        if (errorText) {
          try {
            const errorData = JSON.parse(errorText);
            errorMessage = transformValidationErrors(errorData);
          } catch {
            if (errorText.includes('Некорректное имя пользователя')) {
              errorMessage = 'Неверное имя пользователя или пароль';
            } else if (errorText.includes('Пользователь с таким email уже существует')) {
              errorMessage = 'Пользователь с таким email уже существует';
            } else {
              errorMessage = errorText;
            }
          }
        }
      } catch {
        errorMessage = 'Ошибка соединения с сервером';
      }

      if (response.status === 401) {
        localStorage.removeItem('token');
        localStorage.removeItem('userName');
        window.location.href = '/login';
        errorMessage = 'Сессия истекла. Пожалуйста, войдите снова';
      }

      throw new Error(errorMessage);
    }

    if (response.status === 204) {
      return undefined as unknown as T;
    }

    return response.json();
  } catch (error) {
    if (error instanceof Error) {
      throw error;
    }
    throw new Error('Неизвестная ошибка');
  }
}

export default apiClient;