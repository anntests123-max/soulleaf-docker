import React, { useState } from 'react';
import './Auth.css';
import { useNavigate } from 'react-router-dom';
import { authService } from '../../services/authService';

interface Props {
  onLogin: () => void;
}

const Register: React.FC<Props> = ({ onLogin }) => {
  const navigate = useNavigate();
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setIsLoading(true);

    try {
      const data = await authService.register({
        username: username,
        email: email,
        password: password
      });

      console.log('Успешная регистрация! Ответ:', data);

      localStorage.setItem('token', data.token);
      localStorage.setItem('userName', data.userName);

      onLogin();
    } catch (error) {
      console.error('Ошибка регистрации:', error);
      alert(error instanceof Error ? error.message : 'Произошла ошибка при регистрации');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="login-form">
      <h2>Создать аккаунт</h2>

      <div className="input-group">
        <label htmlFor="reg-username">Имя пользователя:</label>
        <input
          type="text"
          id="reg-username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
          disabled={isLoading}
        />
      </div>

      <div className="input-group">
        <label htmlFor="reg-email">Email:</label>
        <input
          type="email"
          id="reg-email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          disabled={isLoading}
        />
      </div>

      <div className="input-group">
        <label htmlFor="reg-password">Пароль:</label>
        <input
          type="password"
          id="reg-password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          disabled={isLoading}
          placeholder="Минимум 12 символов, заглавные, строчные, цифры и спецсимволы"
        />
      </div>

      <button type="submit" disabled={isLoading}>
        {isLoading ? 'Регистрация...' : 'Зарегистрироваться'}
      </button>

      <p className="switch-text">
        Уже есть аккаунт?{' '}
        <button 
          type="button" 
          onClick={() => navigate('/login')} 
          className="switch-button"
          disabled={isLoading}
        >
          Войдите здесь
        </button>
      </p>
    </form>
  );
};

export default Register;