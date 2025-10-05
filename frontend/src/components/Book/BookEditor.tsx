import React from 'react';
import TiptapEditor from '../Common/TiptapEditor';
import styles from './BookEditor.module.css'; // ← ДОБАВИЛИ

interface Book {
  id: number;
  title: string;
  author: string;
  series: string | null;
  description: string | null;
  rating: number | null;
  pages: number | null;
  readDate: string | null;
  coverImageUrl: string | null;
  userId: string;
}

interface BookEditorProps {
  book: Book;
  onBookChange: (field: keyof Book, value: any) => void;
  onSave: () => Promise<boolean>;
  onDelete: () => void;
  hasUnsavedChanges: boolean;
  isDeleting: boolean;
}

const BookEditor: React.FC<BookEditorProps> = ({
  book,
  onBookChange,
  onSave,
  onDelete,
  hasUnsavedChanges,
  isDeleting
}) => {
  return (
    <div className={styles.detailsTab}>
      <div className={styles.metaGrid}>
        <div className={styles.metaField}>
          <label>Рейтинг (0-10)</label>
          <input
            type="number"
            min="0"
            max="10"
            step="0.1"
            value={book.rating || ''}
            onChange={(e) => onBookChange('rating', e.target.value ? parseFloat(e.target.value) : null)}
            className={styles.metaInput}
          />
        </div>

        <div className={styles.metaField}>
          <label>Страниц</label>
          <input
            type="number"
            min="1"
            value={book.pages || ''}
            onChange={(e) => onBookChange('pages', e.target.value ? parseInt(e.target.value) : null)}
            className={styles.metaInput}
          />
        </div>

        <div className={styles.metaField}>
          <label>Дата прочтения</label>
          <input
            type="date"
            value={book.readDate ? book.readDate.split('T')[0] : ''}
            onChange={(e) => onBookChange('readDate', e.target.value || null)}
            className={styles.metaInput}
          />
        </div>

        <div className={styles.metaField}>
          <label>Серия книг</label>
          <input
            type="text"
            value={book.series || ''}
            onChange={(e) => onBookChange('series', e.target.value)}
            placeholder="Название серии"
            className={styles.seriesInput}
          />
        </div>
      </div>

      <div className={styles.descriptionSection}>
        <h3>Заметки</h3>
        <TiptapEditor
          value={book.description || ''}
          onChange={(value) => onBookChange('description', value)}
          placeholder="Опишите ваши впечатления от книги..."
           showExpandButton={true}
        />
      </div>

      {hasUnsavedChanges && (
        <div className={styles.unsavedChanges}>
          <span>💡 Есть несохраненные изменения</span>
          <button onClick={onSave} className={styles.saveChangesBtn}>
            Сохранить
          </button>
        </div>
      )}

      <div className={styles.dangerZone}>
        <h3>⚠️ Опасная зона</h3>
        <p>Удаление книги нельзя отменить. Все данные будут потеряны.</p>
        <button 
          onClick={onDelete}
          disabled={isDeleting}
          className={styles.deleteBtn}
        >
          {isDeleting ? 'Удаление...' : '🗑️ Удалить книгу'}
        </button>
      </div>
    </div>
  );
};

export default BookEditor;