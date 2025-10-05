import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import styles from './AddBookForm.module.css';
import { API_BASE_URL } from '../../constants/config';
import TiptapEditor from '../Common/TiptapEditor'; // ИМПОРТИРУЕМ РЕДАКТОР

const AddBookForm: React.FC = () => {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    author: '',
    series: '',
    description: '', // Теперь это будет HTML
    rating: '',
    pages: '',
    readDate: ''
  });

  const [coverImage, setCoverImage] = useState<File | null>(null);
  const [coverPreview, setCoverPreview] = useState<string | null>(null);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // ОБРАБОТЧИК ДЛЯ ТЕКСТОВОГО РЕДАКТОРА
  const handleDescriptionChange = (htmlContent: string) => {
    setFormData(prev => ({
      ...prev,
      description: htmlContent
    }));
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (!file.type.startsWith('image/')) {
        alert('Пожалуйста, выберите файл изображения (JPEG, PNG, etc.)');
        return;
      }
      
      if (file.size > 5 * 1024 * 1024) {
        alert('Размер файла не должен превышать 5MB');
        return;
      }

      setCoverImage(file);
      setCoverPreview(URL.createObjectURL(file));
    }
  };

  const handleRemoveImage = () => {
    setCoverImage(null);
    setCoverPreview(null);
    const fileInput = document.getElementById('coverImage') as HTMLInputElement;
    if (fileInput) {
      fileInput.value = '';
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const token = localStorage.getItem('token');
      const formDataToSend = new FormData();
      
      formDataToSend.append('title', formData.title);
      formDataToSend.append('author', formData.author);
      if (formData.series) formDataToSend.append('series', formData.series);
      if (formData.description) formDataToSend.append('description', formData.description);
      if (formData.rating) formDataToSend.append('rating', formData.rating);
      if (formData.pages) formDataToSend.append('pages', formData.pages);
      if (formData.readDate) formDataToSend.append('readDate', formData.readDate);
      if (coverImage) formDataToSend.append('coverImage', coverImage);

      const response = await fetch(`${API_BASE_URL}/api/Book`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`
        },
        body: formDataToSend
      });

      if (response.ok) {
        alert('Книга успешно добавлена!');
        navigate('/books');
      } else {
        const errorText = await response.text();
        alert(`Ошибка: ${errorText}`);
      }
    } catch (error) {
      console.error('Ошибка при добавлении книги:', error);
      alert('Не удалось добавить книгу');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h2>Добавить новую книгу</h2>
        <button 
          onClick={() => navigate('/books')}
          className={styles.backButton}
        >
          ← Назад
        </button>
      </div>

      <form onSubmit={handleSubmit} className={styles.form}>
        <div className={styles.formGroup}>
          <label htmlFor="title">Название книги *</label>
          <input
            type="text"
            id="title"
            name="title"
            value={formData.title}
            onChange={handleInputChange}
            required
            placeholder="Введите название книги"
            maxLength={280}
          />
        </div>

        <div className={styles.formGroup}>
          <label htmlFor="author">Автор *</label>
          <input
            type="text"
            id="author"
            name="author"
            value={formData.author}
            onChange={handleInputChange}
            required
            placeholder="Введите имя автора"
          />
        </div>

        <div className={styles.formGroup}>
          <label htmlFor="series">Серия (если есть)</label>
          <input
            type="text"
            id="series"
            name="series"
            value={formData.series}
            onChange={handleInputChange}
            placeholder="Название серии (необязательно)"
          />
        </div>

        {/* Блок для загрузки обложки */}
        <div className={styles.formGroup}>
          <label htmlFor="coverImage" className={styles.fileUploadLabel}>
            Обложка книги
          </label>
          
          <div className={styles.fileUploadContainer}>
            <input
              type="file"
              id="coverImage"
              accept="image/*"
              onChange={handleImageChange}
              className={styles.fileInput}
            />
            
            <label htmlFor="coverImage" className={styles.fileUploadButton}>
              📸 Выбрать файл обложки
            </label>
            
            {coverImage && (
              <div className={styles.fileInfo}>
                <span>Выбран файл: {coverImage.name}</span>
              </div>
            )}
          </div>

          {coverPreview && (
            <div className={styles.imagePreview}>
              <img src={coverPreview} alt="Предпросмотр обложки" />
              <button 
                type="button" 
                onClick={handleRemoveImage}
                className={styles.removeImageButton}
              >
                ❌ Удалить обложку
              </button>
            </div>
          )}

          <p className={styles.fileHint}>
            Рекомендуемый формат: JPG, PNG. Максимальный размер: 5MB
          </p>
        </div>

        {/* ЗАМЕНЯЕМ ТЕКСТОВОЕ ПОЛЕ НА ТЕКСТОВЫЙ РЕДАКТОР */}
        <div className={styles.formGroup}>
          <label>Заметки</label>
          <TiptapEditor
            value={formData.description}
            onChange={handleDescriptionChange}
            placeholder="Опишите ваши впечатления от книги..."
            showExpandButton={true}
          />
        </div>

        <div className={styles.formRow}>
          <div className={styles.formGroup}>
            <label htmlFor="rating">Рейтинг (0-10)</label>
            <input
              type="number"
              id="rating"
              name="rating"
              value={formData.rating}
              onChange={handleInputChange}
              min="0"
              max="10"
              step="0.1"
              placeholder="0-10"
            />
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="pages">Количество страниц</label>
            <input
              type="number"
              id="pages"
              name="pages"
              value={formData.pages}
              onChange={handleInputChange}
              min="1"
              placeholder="Число страниц"
            />
          </div>
        </div>

        <div className={styles.formGroup}>
          <label htmlFor="readDate">Дата прочтения</label>
          <input
            type="date"
            id="readDate"
            name="readDate"
            value={formData.readDate}
            onChange={handleInputChange}
          />
        </div>

        <div className={styles.formActions}>
          <button 
            type="button" 
            onClick={() => navigate('/books')}
            className={styles.cancelButton}
          >
            Отмена
          </button>
          <button 
            type="submit" 
            disabled={isLoading}
            className={styles.submitButton}
          >
            {isLoading ? 'Добавление...' : 'Добавить книгу'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddBookForm;