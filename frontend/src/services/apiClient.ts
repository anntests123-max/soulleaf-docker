import { API_BASE_URL } from '../constants/config';

async function apiClient<T>(
  endpoint: string, 
  options: RequestInit = {}
): Promise<T> {
  const token = localStorage.getItem('token');
  const url = `${API_BASE_URL}${endpoint}`;

  const defaultHeaders: HeadersInit = {
    'Authorization': `Bearer ${token}`,
  };

  // Добавляем Content-Type только если это не FormData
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

  const response = await fetch(url, config);

  if (!response.ok) {
    // Если 401 - перенаправляем на логин
    if (response.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('userName');
      window.location.href = '/login';
    }

    const errorText = await response.text();
    throw new Error(`HTTP ${response.status}: ${errorText || 'Unknown error'}`);
  }

  // Если ответ пустой (например, при DELETE)
  if (response.status === 204) {
    return undefined as unknown as T;
  }

  return response.json();
}

export default apiClient;