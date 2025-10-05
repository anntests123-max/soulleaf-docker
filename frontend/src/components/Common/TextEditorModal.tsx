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

  useEffect(() => {
    if (isOpen) {
      setCurrentContent(value);
    }
  }, [isOpen, value]);

  const handleOverlayClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      onClose(currentContent);
    }
  };

  const handleDoneClick = () => {
    onClose(currentContent);
  };

  const handleCloseClick = () => {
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
            showExpandButton={false} 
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