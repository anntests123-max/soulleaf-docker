  import React, { useState } from 'react';
  import './Auth.css';
  import { useNavigate } from 'react-router-dom';
  import { authService } from '../../services/authService';

  interface Props {
    onLogin: () => void;
  }

  const Login: React.FC<Props> = ({ onLogin }) => {
    const navigate = useNavigate();
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');

    const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();

    try {
      const data = await authService.login({
        username: username,
        password: password
      });

      console.log('Успешный вход! Ответ от сервера:', data);

      localStorage.setItem('token', data.token);
      localStorage.setItem('userName', data.userName);

      onLogin();
    } catch (error) {
      console.error('Ошибка входа:', error);
      alert(error instanceof Error ? error.message : 'Ошибка входа');
    }
  };

    return (
      <form onSubmit={handleSubmit} className="login-form">
        <h2>Вход в аккаунт</h2>

        <div className="input-group">
          <label htmlFor="username">Имя пользователя:</label>
          <input
            type="text"
            id="username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />
        </div>

        <div className="input-group">
          <label htmlFor="password">Пароль:</label>
          <input
            type="password"
            id="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        <button type="submit">Войти</button>

        <p className="switch-text">
    Нет аккаунта?{' '}
    <button 
      type="button" 
      onClick={() => navigate('/register')} 
      className="switch-button"
    >
      Зарегистрируйтесь здесь
    </button>
  </p>
      </form>
    );
  };

  export default Login;