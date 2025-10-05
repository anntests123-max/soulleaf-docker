import React, { useState, useEffect } from 'react';
import TiptapEditor from './TiptapEditor';
import './TextEditorModal.css';

interface TextEditorModalProps {
  isOpen: boolean;
  onClose: (finalContent: string) => void;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}

const TextEditorModal: React.FC<TextEditorModalProps> = ({
  isOpen,
  onClose,
  value,
  onChange,
  placeholder = 'Напишите что-нибудь...'
}) => {
  const [currentContent, setCurrentContent] = useState(value);

  // Синхронизация при открытии модального окна
  useEffect(() => {
    if (isOpen) {
      setCurrentContent(value);
    }
  }, [isOpen, value]);

  const handleOverlayClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      // При закрытии через клик на оверлей передаем текущий контент
      onClose(currentContent);
    }
  };

  const handleDoneClick = () => {
    // При нажатии "Готово" передаем текущий контент
    onClose(currentContent);
  };

  const handleCloseClick = () => {
    // При нажатии на крестик тоже передаем текущий контент
    onClose(currentContent);
  };

  const handleContentChange = (newValue: string) => {
    setCurrentContent(newValue);
    onChange(newValue);
  };

  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={handleOverlayClick}>
      <div className="modal-content">
        <div className="modal-header">
          <h2>Редактор текста</h2>
          <button className="modal-close-btn" onClick={handleCloseClick}>
            ×
          </button>
        </div>
        <div className="modal-editor-container">
          <TiptapEditor
            value={currentContent}
            onChange={handleContentChange}
            placeholder={placeholder}
            showExpandButton={false} // В модальном окне скрываем кнопку расширения
          />
        </div>
        <div className="modal-footer">
          <button className="modal-done-btn" onClick={handleDoneClick}>
            Готово
          </button>
        </div>
      </div>
    </div>
  );
};

export default TextEditorModal;