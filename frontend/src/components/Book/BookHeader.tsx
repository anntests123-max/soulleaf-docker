import React from 'react';
import styles from './BookHeader.module.css'; // ← ДОБАВИЛИ

interface BookHeaderProps {
  onBack: () => void;
  onSave: () => Promise<boolean>;
  hasUnsavedChanges: boolean;
}

const BookHeader: React.FC<BookHeaderProps> = ({ onBack, onSave, hasUnsavedChanges }) => {
  return (
    <div className={styles.bookHeader}>
      <button onClick={onBack} className={styles.backBtn}>
        ← Назад к библиотеке
      </button>
      <div className={styles.headerActions}>
        {hasUnsavedChanges && (
          <button onClick={onSave} className={styles.saveBtn}>
            💾 Сохранить
          </button>
        )}
      </div>
    </div>
  );
};

export default BookHeader;