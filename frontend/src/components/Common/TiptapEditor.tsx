import { useEditor, EditorContent } from '@tiptap/react';
import { StarterKit } from '@tiptap/starter-kit';
import { TextAlign } from '@tiptap/extension-text-align';
import { TextStyle } from '@tiptap/extension-text-style';
import { Color } from '@tiptap/extension-color';
import { Highlight } from '@tiptap/extension-highlight';
import { FontFamily } from '@tiptap/extension-font-family';
import { FontSize } from '@tiptap/extension-font-size';
import { Underline } from '@tiptap/extension-underline';
import React, { useState, useRef, useEffect } from 'react';
import TextEditorModal from './TextEditorModal';
import './TiptapEditor.css';

const FONT_OPTIONS = [
  { name: 'Arial', value: 'Arial, sans-serif', preview: 'Arial' },
  { name: 'Times New Roman', value: "'Times New Roman', serif", preview: 'Times New Roman' },
  { name: 'Georgia', value: 'Georgia, serif', preview: 'Georgia' },
  { name: 'Verdana', value: 'Verdana, sans-serif', preview: 'Verdana' },
  { name: 'Courier New', value: "'Courier New', monospace", preview: 'Courier New' },
  { name: 'Comic Sans MS', value: "'Comic Sans MS', cursive", preview: 'Comic Sans' },
  { name: 'Impact', value: 'Impact, sans-serif', preview: 'Impact' },
  { name: 'Tahoma', value: 'Tahoma, sans-serif', preview: 'Tahoma' },
  { name: 'Trebuchet MS', value: "'Trebuchet MS', sans-serif", preview: 'Trebuchet MS' },
  { name: 'Palatino Linotype', value: "'Palatino Linotype', serif", preview: 'Palatino' },
  { name: 'Lucida Sans Unicode', value: "'Lucida Sans Unicode', sans-serif", preview: 'Lucida' },
  { name: 'Garamond', value: "'Garamond', serif", preview: 'Garamond' },
  { name: 'Bookman Old Style', value: "'Bookman Old Style', serif", preview: 'Bookman' },
  { name: 'Dancing Script', value: "'Dancing Script', cursive", preview: 'Dancing Script' },
  { name: 'Pacifico', value: "'Pacifico', cursive", preview: 'Pacifico' },
  { name: 'Lobster', value: "'Lobster', cursive", preview: 'Lobster' },
  { name: 'Caveat', value: "'Caveat', cursive", preview: 'Caveat' },
  { name: 'Playfair Display', value: "'Playfair Display', serif", preview: 'Playfair' },
  { name: 'Roboto Slab', value: "'Roboto Slab', serif", preview: 'Roboto Slab' },
  { name: 'Merriweather', value: "'Merriweather', serif", preview: 'Merriweather' },
  { name: 'Open Sans', value: "'Open Sans', sans-serif", preview: 'Open Sans' },
];

const FONT_SIZES = [
  { value: '12px', label: '12' },
  { value: '14px', label: '14' },
  { value: '16px', label: '16' },
  { value: '18px', label: '18' },
  { value: '20px', label: '20' },
  { value: '24px', label: '24' },
  { value: '28px', label: '28' },
  { value: '32px', label: '32' },
];

const TEXT_COLORS = [
  '#000000', '#2c3e50', '#34495e', '#7f8c8d', '#95a5a6',
  '#bdc3c7', '#ecf0f1', '#ffffff', '#ff0000', '#ff6b6b',
  '#ff9999', '#ff5252', '#e74c3c', '#c0392b', '#00ff00',
  '#00ff88', '#00ffbf', '#2ecc71', '#27ae60', '#00ff00',
  '#0000ff', '#3498db', '#2980b9', '#34495e', '#9b59b6',
  '#8e44ad', '#ff00ff', '#ff00aa', '#ff0088', '#ff0066',
  '#ffff00', '#f1c40f', '#f39c12', '#e67e22', '#d35400',
  '#00ffff', '#1abc9c', '#16a085', '#ff9900', '#ff5500',
];

const HIGHLIGHT_COLORS = [
  'transparent',
  '#ffff00', '#fffc00', '#fff700', '#ffeb3b', '#ffee58',
  '#ff9999', '#ff8a80', '#ff5252', '#ff4081', '#ff79a8',
  '#99ff99', '#8bc34a', '#4caf50', '#66bb6a', '#81c784',
  '#9999ff', '#7986cb', '#5c6bc0', '#3f51b5', '#3949ab',
  '#ffff99', '#fff59d', '#fff176', '#ffee58', '#ffeb3b',
];

interface TiptapEditorProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  showExpandButton?: boolean;
}

const TiptapEditor: React.FC<TiptapEditorProps> = ({
  value,
  onChange,
  placeholder = 'Напишите что-нибудь...',
  showExpandButton = true
}) => {
  const [showTextColors, setShowTextColors] = useState(false);
  const [showHighlightColors, setShowHighlightColors] = useState(false);
  const [isTextColorActive, setIsTextColorActive] = useState(false);
  const [isHighlightActive, setIsHighlightActive] = useState(false);
  const [boldActive, setBoldActive] = useState(false);
  const [italicActive, setItalicActive] = useState(false);
  const [underlineActive, setUnderlineActive] = useState(false);
  const [strikeActive, setStrikeActive] = useState(false);
  const [selectedFont, setSelectedFont] = useState('Arial, sans-serif');
  const [selectedSize, setSelectedSize] = useState('16px');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalContent, setModalContent] = useState(value); // Отдельное состояние для модального окна
  const textColorRef = useRef<HTMLDivElement>(null);
  const highlightColorRef = useRef<HTMLDivElement>(null);

  const editor = useEditor({
    extensions: [
      StarterKit,
      Underline,
      TextAlign.configure({
        types: ['heading', 'paragraph'],
      }),
      TextStyle,
      Color,
      Highlight.configure({ multicolor: true }),
      FontFamily.configure({
        types: ['textStyle'],
      }),
      FontSize,
    ],
    content: value,
    onUpdate: ({ editor }) => {
      const newContent = editor.getHTML();
      onChange(newContent);
      setBoldActive(editor.isActive('bold'));
      setItalicActive(editor.isActive('italic'));
      setUnderlineActive(editor.isActive('underline'));
      setStrikeActive(editor.isActive('strike'));
      
      const currentFont = editor.getAttributes('textStyle').fontFamily;
      const currentSize = editor.getAttributes('textStyle').fontSize;
      
      if (currentFont) setSelectedFont(currentFont);
      if (currentSize) setSelectedSize(currentSize);
    },
    editorProps: {
      attributes: {
        class: 'prose focus:outline-none min-h-[200px]',
        'data-placeholder': placeholder,
      },
    },
  });

  // Синхронизация контента при изменении value извне
  useEffect(() => {
    if (editor && value !== editor.getHTML()) {
      editor.commands.setContent(value);
    }
  }, [value, editor]);

  // При открытии модального окна синхронизируем контент
  useEffect(() => {
    if (isModalOpen) {
      setModalContent(value);
    }
  }, [isModalOpen, value]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (textColorRef.current && !textColorRef.current.contains(event.target as Node)) {
        setShowTextColors(false);
      }
      if (highlightColorRef.current && !highlightColorRef.current.contains(event.target as Node)) {
        setShowHighlightColors(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  if (!editor) {
    return null;
  }

  const applyTextColor = (color: string) => {
    editor.chain().focus().setColor(color).run();
    setShowTextColors(false);
    setIsTextColorActive(color !== '#000000');
  };

  const applyHighlightColor = (color: string) => {
    if (color === 'transparent') {
      editor.chain().focus().unsetHighlight().run();
      setIsHighlightActive(false);
    } else {
      editor.chain().focus().toggleHighlight({ color }).run();
      setIsHighlightActive(true);
    }
    setShowHighlightColors(false);
  };

  const removeTextColor = () => {
    editor.chain().focus().unsetColor().run();
    setIsTextColorActive(false);
  };

  const removeHighlight = () => {
    editor.chain().focus().unsetHighlight().run();
    setIsHighlightActive(false);
  };

  const toggleTextColors = () => {
    setShowTextColors(!showTextColors);
    setShowHighlightColors(false);
  };

  const toggleHighlightColors = () => {
    setShowHighlightColors(!showHighlightColors);
    setShowTextColors(false);
  };

  const toggleBold = () => {
    editor.chain().focus().toggleBold().run();
    setBoldActive(!boldActive);
  };

  const toggleItalic = () => {
    editor.chain().focus().toggleItalic().run();
    setItalicActive(!italicActive);
  };

  const toggleUnderline = () => {
    editor.chain().focus().toggleUnderline().run();
    setUnderlineActive(!underlineActive);
  };

  const toggleStrike = () => {
    editor.chain().focus().toggleStrike().run();
    setStrikeActive(!strikeActive);
  };

  const handleFontChange = (fontValue: string) => {
    editor.chain().focus().setFontFamily(fontValue).run();
    setSelectedFont(fontValue);
  };

  const handleSizeChange = (sizeValue: string) => {
    if (sizeValue === 'normal') {
      editor.chain().focus().unsetFontSize().run();
      setSelectedSize('16px');
    } else {
      editor.chain().focus().setFontSize(sizeValue).run();
      setSelectedSize(sizeValue);
    }
  };

  const handleExpandClick = () => {
    setIsModalOpen(true);
  };

  const handleModalClose = (finalContent: string) => {
    // ПЕРЕДАЕМ ИЗМЕНЕННЫЙ КОНТЕНТ ОБРАТНО В ОСНОВНОЙ РЕДАКТОР
    onChange(finalContent);
    // Синхронизируем с основным редактором
    if (editor && finalContent !== editor.getHTML()) {
      editor.commands.setContent(finalContent);
    }
    setIsModalOpen(false);
  };

  const handleModalChange = (newValue: string) => {
    // Обновляем состояние модального окна
    setModalContent(newValue);
  };

  return (
    <>
      <div className={`tiptap-editor ${!showExpandButton ? 'modal-editor' : ''}`}>
        <div className="toolbar">
          <div className="format-buttons">
            <select
              onChange={(e) => handleFontChange(e.target.value)}
              value={selectedFont}
              title="Шрифт"
              className="font-select"
              style={{ fontFamily: selectedFont }}
            >
              {FONT_OPTIONS.map((font) => (
                <option key={font.value} value={font.value} style={{ fontFamily: font.value }}>
                  {font.preview}
                </option>
              ))}
            </select>

            <select
              onChange={(e) => handleSizeChange(e.target.value)}
              value={selectedSize}
              title="Размер текста"
              className="font-size-select"
            >
              <option value="normal">Размер</option>
              {FONT_SIZES.map((size) => (
                <option key={size.value} value={size.value}>
                  {size.label}
                </option>
              ))}
            </select>

            <button
              onClick={toggleBold}
              type="button"
              title="Жирный"
              className={boldActive ? 'active' : ''}
            >
              <strong>B</strong>
            </button>
            
            <button
              onClick={toggleItalic}
              type="button"
              title="Курсив"
              className={italicActive ? 'active' : ''}
            >
              <em>I</em>
            </button>
            
            <button
              onClick={toggleUnderline}
              type="button"
              title="Подчеркивание"
              className={underlineActive ? 'active' : ''}
            >
              <u>U</u>
            </button>
            
            <button
              onClick={toggleStrike}
              type="button"
              title="Зачеркивание"
              className={strikeActive ? 'active' : ''}
            >
              <s>S</s>
            </button>

            <button
              onClick={() => editor.chain().focus().setTextAlign('left').run()}
              type="button"
              title="По левому краю"
              className={editor.isActive({ textAlign: 'left' }) ? 'active' : ''}
            >
              ←
            </button>
            
            <button
              onClick={() => editor.chain().focus().setTextAlign('center').run()}
              type="button"
              title="По центру"
              className={editor.isActive({ textAlign: 'center' }) ? 'active' : ''}
            >
              ↔
            </button>
            
            <button
              onClick={() => editor.chain().focus().setTextAlign('right').run()}
              type="button"
              title="По правому краю"
              className={editor.isActive({ textAlign: 'right' }) ? 'active' : ''}
            >
              →
            </button>

            {showExpandButton && (
              <button
                onClick={handleExpandClick}
                type="button"
                title="Расширить редактор"
                className="expand-button"
              >
                ⛶
              </button>
            )}

            <div className="color-picker-container" ref={textColorRef}>
              <button
                onClick={toggleTextColors}
                type="button"
                title="Цвет текста"
                className={isTextColorActive ? 'active' : ''}
              >
                🎨 Текст
              </button>
              {showTextColors && (
                <div className="color-palette">
                  {TEXT_COLORS.map((color) => (
                    <div
                      key={color}
                      className="color-option"
                      style={{ backgroundColor: color }}
                      onClick={() => applyTextColor(color)}
                      title={color}
                    />
                  ))}
                </div>
              )}
            </div>

            <div className="color-picker-container" ref={highlightColorRef}>
              <button
                onClick={toggleHighlightColors}
                type="button"
                title="Цвет маркера"
                className={isHighlightActive ? 'active' : ''}
              >
                🖌️ Маркер
              </button>
              {showHighlightColors && (
                <div className="color-palette">
                  {HIGHLIGHT_COLORS.map((color, index) => (
                    <div
                      key={color}
                      className="color-option"
                      style={{ 
                        backgroundColor: color,
                        border: color === 'transparent' ? '2px dashed #ccc' : '2px solid #e0f2e9'
                      }}
                      onClick={() => applyHighlightColor(color)}
                      title={index === 0 ? "Убрать выделение" : color}
                    >
                      {color === 'transparent' && '✕'}
                    </div>
                  ))}
                </div>
              )}
            </div>

            <button
              onClick={() => {
                removeTextColor();
                removeHighlight();
                editor.chain().focus().unsetAllMarks().run();
                setBoldActive(false);
                setItalicActive(false);
                setUnderlineActive(false);
                setStrikeActive(false);
                setSelectedFont('Arial, sans-serif');
                setSelectedSize('16px');
              }}
              type="button"
              title="Убрать форматирование"
              className="remove-format-btn"
            >
              🗑️ Очистить
            </button>

            <button
              onClick={() => editor.chain().focus().undo().run()}
              type="button"
              title="Отменить"
              disabled={!editor.can().undo()}
            >
              ↩️
            </button>
            
            <button
              onClick={() => editor.chain().focus().redo().run()}
              type="button"
              title="Повторить"
              disabled={!editor.can().redo()}
            >
              ↪️
            </button>
          </div>
        </div>

        <div className="editor-container">
          <EditorContent editor={editor} />
        </div>
      </div>

      <TextEditorModal
        isOpen={isModalOpen}
        onClose={handleModalClose}
        value={modalContent}
        onChange={handleModalChange}
        placeholder={placeholder}
      />
    </>
  );
};

export default TiptapEditor;