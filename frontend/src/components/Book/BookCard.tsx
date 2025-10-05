import React from 'react';
import styles from './BookCard.module.css';
import { API_BASE_URL } from '../../constants/config';
import { BookCardItem } from '../types';

interface Props {
  book: BookCardItem;
  onSelect: (book: BookCardItem) => void;
}

const BookCard: React.FC<Props> = ({ book, onSelect }) => {
  const handleCardClick = () => {
    onSelect(book);
  };

  return (
    <div className={styles.card} onClick={handleCardClick}>
      {/* Обложка книги */}
      <div className={styles.coverContainer}>
        {book.coverImageUrl ? (
          <img 
            src={`${API_BASE_URL}${book.coverImageUrl}`} 
            alt={book.title}
            className={styles.coverImage}
          />
        ) : (
          <div className={styles.coverPlaceholder}>
            <span className={styles.bookIcon}>📖</span>
          </div>
        )}
        
        {/* Рейтинг поверх картинки */}
        {book.rating !== null && (
          <div className={styles.ratingBadge}>
            ⭐ {book.rating}
          </div>
        )}
      </div>

      {/* Информация о книге */}
      <div className={styles.infoContainer}>
        <h3 className={styles.title}>{book.title}</h3>
        <p className={styles.author}>{book.author}</p>
        
        {book.pages !== null && (
          <p className={styles.pages}>{book.pages} стр.</p>
        )}
      </div>
    </div>
  );
};

export default BookCard;