import React, { useState } from 'react';
import { API_BASE_URL } from '../../constants/config';
import styles from './BookCover.module.css'; 

interface BookCoverProps {
  coverUrl: string | null;
  onImageChange: (file: File) => void;
  onRemoveImage: () => void;
}

const BookCover: React.FC<BookCoverProps> = ({ coverUrl, onImageChange, onRemoveImage }) => {
  const [coverPreview, setCoverPreview] = useState<string | null>(null);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (!file.type.startsWith('image/')) {
        alert('Пожалуйста, выберите файл изображения');
        return;
      }
      if (file.size > 5 * 1024 * 1024) {
        alert('Размер файла не должен превышать 5MB');
        return;
      }
      onImageChange(file);
      setCoverPreview(URL.createObjectURL(file));
    }
  };

  return (
    <div className={styles.coverContainer}>
      {coverPreview ? (
        <img src={coverPreview} alt="Новая обложка" className={styles.bookCover} />
      ) : coverUrl ? (
        <img src={`${API_BASE_URL}${coverUrl}`} alt="Обложка книги" className={styles.bookCover} />
      ) : (
        <div className={styles.coverPlaceholder}>
          <span className={styles.bookIcon}>📚</span>
          <p>Нет обложки</p>
        </div>
      )}

      <div className={styles.coverActions}>
        <label htmlFor="cover-upload" className={`${styles.coverBtn} ${styles.uploadBtn}`}>
          Сменить обложку
          <input
            id="cover-upload"
            type="file"
            accept="image/*"
            onChange={handleImageChange}
            className={styles.fileInput}
          />
        </label>
        
        {(coverUrl || coverPreview) && (
          <button onClick={() => { 
            setCoverPreview(null); 
            onRemoveImage(); 
          }} className={`${styles.coverBtn} ${styles.removeBtn}`}>
            🗑️ Удалить обложку
          </button>
        )}
      </div>
    </div>
  );
};

export default BookCover;