import React, { useState } from 'react';
import { Quote } from '../types';
import styles from './QuotesSection.module.css'; // ← ДОБАВИЛИ

interface QuotesSectionProps {
  quotes: Quote[];
  onAddQuote: (content: string, pageNumber?: number) => Promise<Quote>;
  onEditQuote: (id: number, content: string, pageNumber?: number) => Promise<Quote>;
  onDeleteQuote: (id: number) => Promise<void>;
}

const QuotesSection: React.FC<QuotesSectionProps> = ({
  quotes,
  onAddQuote,
  onEditQuote,
  onDeleteQuote
}) => {
  const [showAddQuote, setShowAddQuote] = useState(false);
  const [newQuote, setNewQuote] = useState({ content: '', pageNumber: '' });
  const [editingQuoteId, setEditingQuoteId] = useState<number | null>(null);
  const [editQuoteText, setEditQuoteText] = useState('');
  const [editQuotePage, setEditQuotePage] = useState('');

  const handleAddQuoteSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const pageNumber = newQuote.pageNumber ? parseInt(newQuote.pageNumber) : undefined;
    await onAddQuote(newQuote.content, pageNumber);
    setNewQuote({ content: '', pageNumber: '' });
    setShowAddQuote(false);
  };

  const handleSaveEditedQuote = async (quoteId: number) => {
    const pageNumber = editQuotePage ? parseInt(editQuotePage) : undefined;
    await onEditQuote(quoteId, editQuoteText, pageNumber);
    setEditingQuoteId(null);
    setEditQuoteText('');
    setEditQuotePage('');
  };

  const handleCancelEdit = () => {
    setEditingQuoteId(null);
    setEditQuoteText('');
    setEditQuotePage('');
  };

  const handleStartEdit = (quote: Quote) => {
    setEditingQuoteId(quote.id);
    setEditQuoteText(quote.content);
    setEditQuotePage(quote.pageNumber?.toString() || '');
  };

  return (
    <div className={styles.quotesTab}>
      {showAddQuote ? (
        <form onSubmit={handleAddQuoteSubmit} className={styles.addQuoteForm}>
          <h3>➕ Новая цитата</h3>
          <textarea
            value={newQuote.content}
            onChange={(e) => setNewQuote(prev => ({ ...prev, content: e.target.value }))}
            placeholder="Введите цитату..."
            rows={3}
            required
            className={styles.quoteTextarea}
          />
          <div className={styles.quoteMeta}>
            <input
              type="number"
              value={newQuote.pageNumber}
              onChange={(e) => setNewQuote(prev => ({ ...prev, pageNumber: e.target.value }))}
              placeholder="Страница (необязательно)"
              min="1"
              className={styles.pageInput}
            />
            <div className={styles.quoteActions}>
              <button type="submit" className={styles.addBtn}>Добавить</button>
              <button type="button" onClick={() => setShowAddQuote(false)} className={styles.cancelBtn}>
                Отмена
              </button>
            </div>
          </div>
        </form>
      ) : (
        <button onClick={() => setShowAddQuote(true)} className={styles.showAddQuoteBtn}>
          ➕ Добавить цитату
        </button>
      )}

      <div className={styles.quotesList}>
        {quotes.length === 0 ? (
          <div className={styles.noQuotes}>
            <p>📝 Пока нет цитат</p>
            <p>Добавьте первую цитату из этой книги</p>
          </div>
        ) : (
          quotes.map(quote => (
            <div key={quote.id} className={styles.quoteCard}>
              {editingQuoteId === quote.id ? (
                <div className={styles.quoteEdit}>
                  <textarea
                    value={editQuoteText}
                    onChange={(e) => setEditQuoteText(e.target.value)}
                    className={styles.editTextarea}
                    rows={3}
                  />
                  <div className={styles.editActions}>
                    <input
                      type="number"
                      value={editQuotePage}
                      onChange={(e) => setEditQuotePage(e.target.value)}
                      placeholder="Стр."
                      min="1"
                      className={styles.editPageInput}
                    />
                    <button onClick={() => handleSaveEditedQuote(quote.id)} className={styles.saveEditBtn}>
                      💾
                    </button>
                    <button onClick={handleCancelEdit} className={styles.cancelEditBtn}>
                      ❌
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  <div className={styles.quoteContent}>
                    <p>"{quote.content}"</p>
                  </div>
                  <div className={styles.quoteFooter}>
                    <div className={styles.quoteInfo}>
                      {quote.pageNumber && <span>Стр. {quote.pageNumber}</span>}
                      <span>{new Date(quote.createdAt).toLocaleDateString('ru-RU')}</span>
                    </div>
                    <div className={styles.quoteActions}>
                      <button onClick={() => handleStartEdit(quote)} className={styles.editQuoteBtn}>
                        ✏️
                      </button>
                      <button onClick={() => onDeleteQuote(quote.id)} className={styles.deleteQuoteBtn}>
                        🗑️
                      </button>
                    </div>
                  </div>
                </>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default QuotesSection;