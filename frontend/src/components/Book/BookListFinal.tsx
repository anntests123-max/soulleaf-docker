import React, { useState, useEffect } from 'react';
import BookCard from './BookCard';
import BookSearch from './BookSearch';
import styles from './BookListFinal.module.css';
import { Book } from '../types';
import { BookQuery } from './BookSearch';
import { bookService } from '../../services/bookService';
import { API_BASE_URL } from '../../constants/config';

interface Props {
  onBookSelect: (book: Book) => void;
  onAddNewBook: () => void;
}

interface PaginationInfo {
  currentPage: number;
  totalPages: number;
  totalCount: number;
  pageSize: number;
}

interface SortOptions {
  sortBy: string;
  isDescending: boolean;
}

const BookListFinal: React.FC<Props> = ({ onBookSelect, onAddNewBook }) => {
  const [books, setBooks] = useState<Book[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [pagination, setPagination] = useState<PaginationInfo>({
    currentPage: 1,
    totalPages: 1,
    totalCount: 0,
    pageSize: 25
  });
  const [sortOptions, setSortOptions] = useState<SortOptions>({
    sortBy: '',
    isDescending: true
  });
  const [searchQuery, setSearchQuery] = useState<BookQuery>({
    pageNumber: 1,
    pageSize: 25,
    title: '',
    author: '',
    minRating: undefined,
    maxRating: undefined,
    sortBy: '',
    isDescending: true
  });

  const fetchBooks = async (pageNumber: number = 1) => {
    setIsLoading(true);
    setError(null);
    
    try {
      const token = localStorage.getItem('token');
      if (!token) throw new Error('No token found');

      const queryWithPage = { 
        ...searchQuery, 
        pageNumber, 
        pageSize: 25,
        sortBy: sortOptions.sortBy,
        isDescending: sortOptions.isDescending
      };
      
      // Используем bookService вместо прямого fetch
      const response = await bookService.getAll(queryWithPage);
      
      // Получаем totalCount через отдельный запрос для headers
      const params = new URLSearchParams();
      if (queryWithPage.title) params.append('title', queryWithPage.title);
      if (queryWithPage.author) params.append('author', queryWithPage.author);
      if (queryWithPage.minRating !== undefined) params.append('minRating', queryWithPage.minRating.toString());
      if (queryWithPage.maxRating !== undefined) params.append('maxRating', queryWithPage.maxRating.toString());
      if (queryWithPage.sortBy) params.append('sortBy', queryWithPage.sortBy);
      if (queryWithPage.isDescending !== undefined) params.append('isDesending', queryWithPage.isDescending.toString());
      
      params.append('pageNumber', '1');
      params.append('pageSize', '1000'); // Большое число чтобы получить все для подсчета

      const url = `${API_BASE_URL}/api/Book?${params.toString()}`;
      const fetchResponse = await fetch(url, {
        headers: { 'Authorization': `Bearer ${token}` },
      });

      const totalCountHeader = fetchResponse.headers.get('X-Total-Count');
      const totalCount = totalCountHeader ? parseInt(totalCountHeader) : response.books.length;
      
      setBooks(response.books);
      setPagination(prev => ({
        ...prev,
        currentPage: pageNumber,
        totalPages: Math.ceil(totalCount / 25),
        totalCount
      }));
      
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Ошибка загрузки');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchBooks(1);
  }, [sortOptions, searchQuery]);

  const handleSelectBook = (book: Book) => {
    onBookSelect(book);
  };

  const handlePageChange = (newPage: number) => {
    if (newPage >= 1 && newPage <= pagination.totalPages) {
      fetchBooks(newPage);
    }
  };

  const handleSortChange = (newSortBy: string) => {
    setSortOptions(prev => {
      if (newSortBy === prev.sortBy) {
        return {
          sortBy: newSortBy,
          isDescending: !prev.isDescending
        };
      } else {
        let defaultDescending = true;
        if (newSortBy === 'title' || newSortBy === 'author') {
          defaultDescending = false;
        }
        return {
          sortBy: newSortBy,
          isDescending: defaultDescending
        };
      }
    });
  };

  const handleSearchChange = (newQuery: BookQuery) => {
    setSearchQuery(newQuery);
  };

  return (
    <div className={styles.container}>
      <div>
        <div className={styles.header}>
          <h2 className={styles.title}>Мои книги ({pagination.totalCount})</h2>
          <button 
            onClick={onAddNewBook}
            className={styles.addButton}
          >
            + Добавить книгу
          </button>
        </div>

        {/* Компонент поиска */}
        <BookSearch 
          query={searchQuery}
          onQueryChange={handleSearchChange}
        />

        {/* Кнопки сортировки */}
        <div className={styles.sortContainer}>
          <span className={styles.sortLabel}>Сортировка:</span>
          <button 
            onClick={() => handleSortChange('id')}
            className={sortOptions.sortBy === 'id' ? styles.activeSortButton : styles.sortButton}
          >
            По новизне {sortOptions.sortBy === 'id' && (sortOptions.isDescending ? '↓' : '↑')}
          </button>
          <button 
            onClick={() => handleSortChange('title')}
            className={sortOptions.sortBy === 'title' ? styles.activeSortButton : styles.sortButton}
          >
            По названию {sortOptions.sortBy === 'title' && (sortOptions.isDescending ? '↓' : '↑')}
          </button>
          <button 
            onClick={() => handleSortChange('author')}
            className={sortOptions.sortBy === 'author' ? styles.activeSortButton : styles.sortButton}
          >
            По автору {sortOptions.sortBy === 'author' && (sortOptions.isDescending ? '↓' : '↑')}
          </button>
          <button 
            onClick={() => handleSortChange('rating')}
            className={sortOptions.sortBy === 'rating' ? styles.activeSortButton : styles.sortButton}
          >
            По рейтингу {sortOptions.sortBy === 'rating' && (sortOptions.isDescending ? '↓' : '↑')}
          </button>
          <button 
            onClick={() => handleSortChange('pages')}
            className={sortOptions.sortBy === 'pages' ? styles.activeSortButton : styles.sortButton}
          >
            По страницам {sortOptions.sortBy === 'pages' && (sortOptions.isDescending ? '↓' : '↑')}
          </button>
          <button 
            onClick={() => handleSortChange('readdate')}
            className={sortOptions.sortBy === 'readdate' ? styles.activeSortButton : styles.sortButton}
          >
            По дате {sortOptions.sortBy === 'readdate' && (sortOptions.isDescending ? '↓' : '↑')}
          </button>
        </div>

        {isLoading && <p className={styles.loading}>Загрузка ваших книг...</p>}
        {error && <p className={styles.error}>{error}</p>}

        {!isLoading && !error && books.length === 0 && (
          <p className={styles.empty}>Книги не найдены. Попробуйте изменить параметры поиска.</p>
        )}

        {!isLoading && !error && books.length > 0 && (
          <div className={styles.bookGrid}>
            {books.map((book) => (
              <BookCard
                key={book.id}
                book={{
                  id: book.id,
                  title: book.title,
                  author: book.author,
                  rating: book.rating,
                  pages: book.pages,
                  coverImageUrl: book.coverImageUrl
                }}
                onSelect={() => handleSelectBook(book)}
              />
            ))}
          </div>
        )}
      </div>

      {/* Пагинация внизу */}
      {pagination.totalPages > 1 && (
        <div className={styles.pagination}>
          <button 
            disabled={pagination.currentPage === 1}
            onClick={() => handlePageChange(pagination.currentPage - 1)}
            className={styles.paginationButton}
          >
            ← Назад
          </button>
          
          <span className={styles.paginationInfo}>
            Страница {pagination.currentPage} из {pagination.totalPages}
          </span>
          
          <button 
            disabled={pagination.currentPage === pagination.totalPages}
            onClick={() => handlePageChange(pagination.currentPage + 1)}
            className={styles.paginationButton}
          >
            Вперед →
          </button>
        </div>
      )}
    </div>
  );
};

export default BookListFinal;