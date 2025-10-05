import React, { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import styles from './BookDetails.module.css';

import BookCover from './BookCover';
import BookStats from './BookStats'; 
import BookHeader from './BookHeader';
import BookEditor from './BookEditor';
import QuotesSection from './QuotesSection';
import { useBookDetails } from '../../hooks/useBookDetails';
import { useQuotes } from '../../hooks/useQuotes';
import { Book } from '../types';

// Хук для автоматического изменения высоты textarea
const useAutoResizeTextarea = (value: string) => {
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (textareaRef.current) {
      // Сбрасываем высоту чтобы получить правильный scrollHeight
      textareaRef.current.style.height = 'auto';
      // Устанавливаем высоту based on scrollHeight
      textareaRef.current.style.height = `${textareaRef.current.scrollHeight}px`;
    }
  }, [value]);

  return textareaRef;
};

const BookDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  
  // ВСЯ логика книги через хук
  const { 
    book: editedBook, 
    isLoading: bookLoading, 
    error: bookError, 
    updateBook, 
    deleteBook,
    setBook: setEditedBook
  } = useBookDetails(id);

  // ВСЯ логика цитат через хук
  const { 
    quotes, 
    addQuote, 
    updateQuote, 
    deleteQuote 
  } = useQuotes(id);

  // Хуки для автоматического изменения высоты
  const titleTextareaRef = useAutoResizeTextarea(editedBook?.title || '');
  const authorTextareaRef = useAutoResizeTextarea(editedBook?.author || '');

  // Только UI-состояние осталось здесь
  const [coverImage, setCoverImage] = useState<File | null>(null);
  const [removeCover, setRemoveCover] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [activeTab, setActiveTab] = useState<'details' | 'quotes'>('details');
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);
  const [originalBook, setOriginalBook] = useState<Book | null>(null);

  // Сохраняем оригинальную книгу при загрузке
  useEffect(() => {
    if (editedBook && !originalBook) {
      setOriginalBook(editedBook);
    }
  }, [editedBook, originalBook]);

  // ПРАВИЛЬНАЯ проверка на изменения
  useEffect(() => {
    if (originalBook && editedBook) {
      const hasChanges = 
        editedBook.title !== originalBook.title ||
        editedBook.author !== originalBook.author ||
        editedBook.series !== originalBook.series ||
        editedBook.description !== originalBook.description ||
        editedBook.rating !== originalBook.rating ||
        editedBook.pages !== originalBook.pages ||
        editedBook.readDate !== originalBook.readDate ||
        editedBook.coverImageUrl !== originalBook.coverImageUrl ||
        coverImage !== null ||
        removeCover;
      
      setHasUnsavedChanges(hasChanges);
    }
  }, [originalBook, editedBook, coverImage, removeCover]);

  // Предупреждение при закрытии страницы
  useEffect(() => {
    const handleBeforeUnload = (e: BeforeUnloadEvent) => {
      if (hasUnsavedChanges) {
        e.preventDefault();
        e.returnValue = '';
      }
    };

    window.addEventListener('beforeunload', handleBeforeUnload);
    
    return () => {
      window.removeEventListener('beforeunload', handleBeforeUnload);
    };
  }, [hasUnsavedChanges]);

  const handleBookChange = (field: keyof Book, value: any) => {
    if (editedBook) {
      setEditedBook({ ...editedBook, [field]: value });
    }
  };

  const handleImageChange = (file: File) => {
    setCoverImage(file);
    setRemoveCover(false);
  };

  const handleRemoveCover = () => {
    setCoverImage(null);
    setRemoveCover(true);
    if (editedBook) {
      setEditedBook({ ...editedBook, coverImageUrl: null });
    }
  };

  const handleSaveChanges = async (): Promise<boolean> => {
    if (!editedBook || !id) return false;

    try {
      const formData = new FormData();
      formData.append('title', editedBook.title);
      formData.append('author', editedBook.author);
      formData.append('series', editedBook.series || '');
      formData.append('description', editedBook.description || '');
      if (editedBook.rating) formData.append('rating', editedBook.rating.toString());
      if (editedBook.pages) formData.append('pages', editedBook.pages.toString());
      if (editedBook.readDate) formData.append('readDate', editedBook.readDate);
      
      if (coverImage) formData.append('coverImage', coverImage);
      if (removeCover) formData.append('removeCover', 'true');

      const updatedBook = await updateBook(formData);
      
      // ОБНОВЛЯЕМ оригинальную книгу после сохранения
      setOriginalBook(updatedBook);
      setCoverImage(null);
      setRemoveCover(false);
      setHasUnsavedChanges(false);
      
      alert('Изменения сохранены!');
      return true;
    } catch (error) {
      alert('Не удалось сохранить изменения');
      return false;
    }
  };

  const handleBackClick = () => {
    if (!hasUnsavedChanges) {
      navigate('/books');
      return;
    }

    const userChoice = window.confirm(
      'У вас есть несохранённые изменения. Хотите сохранить перед выходом?\n\n' +
      'Нажмите "ОК" чтобы сохранить и выйти\n' +
      'Нажмите "Отмена" чтобы выйти без сохранения'
    );

    if (userChoice) {
      handleSaveChanges().then((success) => {
        if (success) navigate('/books');
      });
    } else {
      navigate('/books');
    }
  };

  const handleDeleteBook = async () => {
    if (!window.confirm('Вы уверены, что хотите удалить эту книгу? Это действие нельзя отменить!')) {
      return;
    }

    setIsDeleting(true);
    try {
      await deleteBook();
      alert('Книга успешно удалена!');
      navigate('/books');
    } catch (error) {
      alert('Не удалось удалить книгу');
    } finally {
      setIsDeleting(false);
    }
  };

  if (bookLoading) return <div className={styles.loading}>📖 Загрузка...</div>;
  if (bookError) return <div className={styles.error}>{bookError}</div>;
  if (!editedBook) return <div className={styles.error}>Книга не найдена</div>;

  return (
    <div className={styles.bookDetailsContainer}>
      <BookHeader 
        onBack={handleBackClick} 
        onSave={handleSaveChanges} 
        hasUnsavedChanges={hasUnsavedChanges} 
      />

      <div className={styles.bookContent}>
        <div className={styles.bookSidebar}>
          <BookCover
            coverUrl={editedBook.coverImageUrl}
            onImageChange={handleImageChange}
            onRemoveImage={handleRemoveCover}
          />
          <BookStats 
            quotesCount={quotes.length} 
            rating={editedBook.rating} 
            pages={editedBook.pages} 
          />
        </div>

        <div className={styles.bookMain}>
          <div className={styles.bookTitleSection}>
            <textarea
              ref={titleTextareaRef}
              value={editedBook.title}
              onChange={(e) => handleBookChange('title', e.target.value)}
              className={styles.titleInput}
              placeholder="Название книги"
              rows={1}
              wrap="soft"
              maxLength={280}
            />
            <textarea
              ref={authorTextareaRef}
              value={editedBook.author}
              onChange={(e) => handleBookChange('author', e.target.value)}
              className={styles.authorInput}
              placeholder="Автор книги"
              rows={1}
              wrap="soft"
            />
          </div>

          <div className={styles.tabs}>
            <button 
              className={`${styles.tab} ${activeTab === 'details' ? styles.active : ''}`}
              onClick={() => setActiveTab('details')}
            >
              📋 Детали
            </button>
            <button 
              className={`${styles.tab} ${activeTab === 'quotes' ? styles.active : ''}`}
              onClick={() => setActiveTab('quotes')}
            >
              💬 Цитаты ({quotes.length})
            </button>
          </div>

          <div className={styles.tabContent}>
            {activeTab === 'details' ? (
              <BookEditor
                book={editedBook}
                onBookChange={handleBookChange}
                onSave={handleSaveChanges}
                onDelete={handleDeleteBook}
                hasUnsavedChanges={hasUnsavedChanges}
                isDeleting={isDeleting}
              />
            ) : (
              <QuotesSection
                quotes={quotes}
                onAddQuote={addQuote}
                onEditQuote={updateQuote}
                onDeleteQuote={deleteQuote}
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookDetails;