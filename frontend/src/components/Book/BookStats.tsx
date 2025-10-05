  import React from 'react';
  import styles from './BookStats.module.css'; // ← ДОБАВИЛИ

  interface BookStatsProps {
    quotesCount: number;
    rating: number | null;
    pages: number | null;
  }

  const BookStats: React.FC<BookStatsProps> = ({ quotesCount, rating, pages }) => {
    return (
      <div className={styles.bookStats}>
        <div className={styles.statItem}>
          <span className={styles.statLabel}>Цитат</span>
          <span className={styles.statValue}>{quotesCount}</span>
        </div>
        {rating && (
          <div className={styles.statItem}>
            <span className={styles.statLabel}>Рейтинг</span>
            <span className={styles.statValue}>⭐ {rating}</span>
          </div>
        )}
        {pages && (
          <div className={styles.statItem}>
            <span className={styles.statLabel}>Страниц</span>
            <span className={styles.statValue}>{pages}</span>
          </div>
        )}
      </div>
    );
  };

  export default BookStats;