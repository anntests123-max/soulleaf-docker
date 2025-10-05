import React from 'react';
import { useNavigate } from 'react-router-dom';
import styles from './AppHeader.module.css';

interface AppHeaderProps {
  onLogout: () => void;
}

const AppHeader: React.FC<AppHeaderProps> = ({ onLogout }) => {
  const navigate = useNavigate();
  const userName = localStorage.getItem('userName');

  const handleLogoClick = () => {
    navigate('/books');
  };

  const handleLogoutClick = () => {
    onLogout();
  };

  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <h1 className={styles.title} onClick={handleLogoClick}>
          Soulleaf
        </h1>

        <div className={styles.userSection}>
          <span className={styles.userName}>Привет, {userName}!</span>
          <button onClick={handleLogoutClick} className={styles.logoutButton}>
            Выйти
          </button>
        </div>
      </div>
    </header>
  );
};

export default AppHeader;