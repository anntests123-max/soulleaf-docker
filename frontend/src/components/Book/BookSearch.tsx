import React, { useState, useEffect } from 'react';
import './BookSearch.css';

export interface BookQuery {
  title?: string;
  author?: string;
  minRating?: number;
  maxRating?: number;
  sortBy?: string;
  isDescending?: boolean;
  pageNumber: number;
  pageSize: number;
}

interface Props {
  query: BookQuery;
  onQueryChange: (query: BookQuery) => void;
}

const BookSearch: React.FC<Props> = ({ query, onQueryChange }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [localQuery, setLocalQuery] = useState(query);

  // Синхронизируем с внешним query
  useEffect(() => {
    setLocalQuery(query);
  }, [query]);

  // Debounce для автоматического поиска
  useEffect(() => {
    const timer = setTimeout(() => {
      onQueryChange(localQuery);
    }, 500);

    return () => clearTimeout(timer);
  }, [localQuery, onQueryChange]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setLocalQuery(prev => ({
      ...prev,
      [name]: value,
      pageNumber: 1
    }));
  };

  const handleRatingChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setLocalQuery(prev => ({
      ...prev,
      [name]: value ? parseFloat(value) : undefined,
      pageNumber: 1
    }));
  };

  const clearFilters = () => {
    const clearedQuery = {
      title: '',
      author: '',
      minRating: undefined,
      maxRating: undefined,
      sortBy: query.sortBy, // Сохраняем текущую сортировку
      isDescending: query.isDescending,
      pageNumber: 1,
      pageSize: query.pageSize
    };
    setLocalQuery(clearedQuery);
    onQueryChange(clearedQuery);
  };

  return (
    <div className="book-search">
      <div className="search-header" onClick={() => setIsExpanded(!isExpanded)}>
        <h3>🔍 Поиск и фильтры</h3>
        <span className="toggle-icon">{isExpanded ? '▲' : '▼'}</span>
      </div>
      
      {isExpanded && (
        <div className="search-content">
          <div className="search-row">
            <div className="form-group">
              <label>Название</label>
              <input
                type="text"
                name="title"
                value={localQuery.title || ''}
                onChange={handleInputChange}
                placeholder="Поиск по названию..."
              />
            </div>

            <div className="form-group">
              <label>Автор</label>
              <input
                type="text"
                name="author"
                value={localQuery.author || ''}
                onChange={handleInputChange}
                placeholder="Поиск по автору..."
              />
            </div>

            <div className="form-group">
              <label>Рейтинг от</label>
              <input
                type="number"
                name="minRating"
                value={localQuery.minRating || ''}
                onChange={handleRatingChange}
                min="0"
                max="10"
                step="0.1"
                placeholder="0"
              />
            </div>

            <div className="form-group">
              <label>Рейтинг до</label>
              <input
                type="number"
                name="maxRating"
                value={localQuery.maxRating || ''}
                onChange={handleRatingChange}
                min="0"
                max="10"
                step="0.1"
                placeholder="10"
              />
            </div>
          </div>

          <div className="search-actions">
            <button type="button" onClick={clearFilters} className="clear-btn">
              ❌ Очистить фильтры
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default BookSearch;