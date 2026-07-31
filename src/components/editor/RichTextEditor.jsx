// src/components/admin/RichTextEditor.jsx

import { useState, useRef, useEffect, useCallback } from "react";
import {
  FiBold,
  FiItalic,
  FiUnderline,
  FiAlignLeft,
  FiAlignCenter,
  FiAlignRight,
  FiAlignJustify,
  FiList,
  FiLink,
  FiImage,
  FiCode,
  FiEye,
  FiEdit3,
  FiMaximize,
  FiMinimize,
  FiTrash2,
  FiCopy,
  FiType,
  FiInfo,
  FiChevronDown,
  FiSquare,
  FiHash,
  FiSearch,
  FiX,
  FiChevronLeft,
  FiChevronRight,
} from "react-icons/fi";
import { 
  LuListOrdered, 
  LuHeading1, 
  LuHeading2, 
  LuHeading3, 
  LuStrikethrough,
  LuHighlighter
} from "react-icons/lu";
import { 
  MdFormatQuote, 
  MdFormatClear, 
  MdUndo, 
  MdRedo,
  MdColorLens,
  MdFormatColorText,
  MdFormatColorFill
} from "react-icons/md";
import showToast from "../common/Toast";

// ==========================================================
// COLOR PALETTE
// ==========================================================

const COLORS = {
  text: [
    { name: 'Default', value: '#000000' },
    { name: 'Dark Gray', value: '#374151' },
    { name: 'Gray', value: '#6B7280' },
    { name: 'Light Gray', value: '#9CA3AF' },
    { name: 'White', value: '#FFFFFF' },
    { name: 'Red', value: '#EF4444' },
    { name: 'Orange', value: '#F97316' },
    { name: 'Amber', value: '#F59E0B' },
    { name: 'Yellow', value: '#EAB308' },
    { name: 'Lime', value: '#84CC16' },
    { name: 'Green', value: '#22C55E' },
    { name: 'Emerald', value: '#10B981' },
    { name: 'Teal', value: '#14B8A6' },
    { name: 'Cyan', value: '#06B6D4' },
    { name: 'Sky Blue', value: '#0EA5E9' },
    { name: 'Blue', value: '#3B82F6' },
    { name: 'Indigo', value: '#6366F1' },
    { name: 'Purple', value: '#8B5CF6' },
    { name: 'Pink', value: '#EC4899' },
    { name: 'Rose', value: '#F43F5E' },
  ],
  background: [
    { name: 'Default', value: 'transparent' },
    { name: 'Light Gray', value: '#F3F4F6' },
    { name: 'Gray', value: '#E5E7EB' },
    { name: 'Red', value: '#FEE2E2' },
    { name: 'Orange', value: '#FFEDD5' },
    { name: 'Amber', value: '#FEF3C7' },
    { name: 'Yellow', value: '#FEF9C3' },
    { name: 'Lime', value: '#ECFCCB' },
    { name: 'Green', value: '#DCFCE7' },
    { name: 'Emerald', value: '#D1FAE5' },
    { name: 'Teal', value: '#CCFBF1' },
    { name: 'Cyan', value: '#CFFAFE' },
    { name: 'Sky Blue', value: '#E0F2FE' },
    { name: 'Blue', value: '#DBEAFE' },
    { name: 'Indigo', value: '#E0E7FF' },
    { name: 'Purple', value: '#EDE9FE' },
    { name: 'Pink', value: '#FCE7F3' },
    { name: 'Rose', value: '#FEE2E2' },
  ]
};

// ==========================================================
// FONT OPTIONS
// ==========================================================

const FONTS = [
  { name: 'Default', value: 'inherit' },
  { name: 'Arial', value: 'Arial, sans-serif' },
  { name: 'Helvetica', value: 'Helvetica, sans-serif' },
  { name: 'Georgia', value: 'Georgia, serif' },
  { name: 'Times New Roman', value: '"Times New Roman", serif' },
  { name: 'Courier New', value: '"Courier New", monospace' },
  { name: 'Verdana', value: 'Verdana, sans-serif' },
  { name: 'Tahoma', value: 'Tahoma, sans-serif' },
  { name: 'Trebuchet MS', value: '"Trebuchet MS", sans-serif' },
  { name: 'Impact', value: 'Impact, sans-serif' },
  { name: 'Comic Sans MS', value: '"Comic Sans MS", cursive' },
  { name: 'Segoe UI', value: '"Segoe UI", sans-serif' },
  { name: 'Roboto', value: '"Roboto", sans-serif' },
  { name: 'Open Sans', value: '"Open Sans", sans-serif' },
  { name: 'Lato', value: '"Lato", sans-serif' },
  { name: 'Montserrat', value: '"Montserrat", sans-serif' },
  { name: 'Playfair Display', value: '"Playfair Display", serif' },
  { name: 'Merriweather', value: '"Merriweather", serif' },
];

// ==========================================================
// FONT SIZES
// ==========================================================

const FONT_SIZES = [
  { name: 'Small (12px)', value: '12px' },
  { name: 'Normal (16px)', value: '16px' },
  { name: 'Medium (18px)', value: '18px' },
  { name: 'Large (24px)', value: '24px' },
  { name: 'Extra Large (32px)', value: '32px' },
  { name: 'Huge (48px)', value: '48px' },
];

// ==========================================================
// TOOLBAR BUTTON COMPONENT
// ==========================================================

const ToolbarButton = ({ 
  onClick, 
  active = false, 
  children, 
  title,
  disabled = false,
  className = ""
}) => (
  <button
    onClick={onClick}
    disabled={disabled}
    className={`p-2 rounded-lg transition-all duration-200 ${
      active 
        ? "bg-blue-100 text-blue-600 ring-1 ring-blue-300" 
        : "text-slate-600 hover:bg-slate-100 hover:text-slate-800"
    } ${disabled ? "opacity-40 cursor-not-allowed" : "cursor-pointer"} ${className}`}
    title={title}
    type="button"
  >
    {children}
  </button>
);

// ==========================================================
// DROPDOWN COMPONENT
// ==========================================================

const Dropdown = ({ 
  trigger, 
  children, 
  isOpen, 
  onToggle,
  className = "" 
}) => {
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        onToggle(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [onToggle]);

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => onToggle(!isOpen)}
        className={`p-2 rounded-lg text-slate-600 hover:bg-slate-100 hover:text-slate-800 transition-all duration-200 flex items-center gap-1 ${className}`}
        type="button"
      >
        {trigger}
        <FiChevronDown className={`w-3 h-3 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </button>
      {isOpen && (
        <div className="absolute top-full left-0 mt-1 bg-white border border-slate-200 rounded-lg shadow-lg p-2 z-50 min-w-[180px] max-h-60 overflow-y-auto">
          {children}
        </div>
      )}
    </div>
  );
};

// ==========================================================
// COLOR PICKER COMPONENT
// ==========================================================

const ColorPicker = ({ colors, selected, onChange, label }) => (
  <div className="p-2">
    <p className="text-[10px] font-medium text-slate-400 uppercase tracking-wider mb-1.5">{label}</p>
    <div className="grid grid-cols-5 gap-1">
      {colors.map((color) => (
        <button
          key={color.value}
          onClick={() => onChange(color.value)}
          className={`w-6 h-6 rounded-lg border-2 transition-all duration-200 hover:scale-110 ${
            selected === color.value 
              ? 'border-blue-500 ring-1 ring-blue-300 ring-offset-1' 
              : 'border-slate-200 hover:border-slate-300'
          }`}
          style={{ 
            backgroundColor: color.value,
            backgroundImage: color.value === 'transparent' 
              ? 'repeating-linear-gradient(45deg, #e5e7eb 0px, #e5e7eb 2px, #ffffff 2px, #ffffff 4px)' 
              : 'none'
          }}
          title={color.name}
        />
      ))}
    </div>
  </div>
);

// ==========================================================
// TOOLBAR DIVIDER
// ==========================================================

const ToolbarDivider = () => (
  <div className="w-px h-6 bg-slate-200 mx-1" />
);

// ==========================================================
// FIND & REPLACE COMPONENT
// ==========================================================

const FindReplace = ({ 
  onFind, 
  onReplace, 
  onReplaceAll,
  onClose,
  matchCount = 0,
  currentMatch = 0,
}) => {
  const [findText, setFindText] = useState('');
  const [replaceText, setReplaceText] = useState('');
  const [caseSensitive, setCaseSensitive] = useState(false);
  const [wholeWord, setWholeWord] = useState(false);

  const handleFind = () => {
    if (findText.trim()) {
      onFind(findText, { caseSensitive, wholeWord });
    }
  };

  const handleReplace = () => {
    if (findText.trim()) {
      onReplace(findText, replaceText, { caseSensitive, wholeWord });
    }
  };

  const handleReplaceAll = () => {
    if (findText.trim()) {
      onReplaceAll(findText, replaceText, { caseSensitive, wholeWord });
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      if (e.ctrlKey) {
        handleReplace();
      } else {
        handleFind();
      }
    }
    if (e.key === 'Escape') {
      onClose();
    }
  };

  return (
    <div className="border-b border-slate-200 bg-white p-3 flex items-center gap-3 flex-wrap sticky top-0 z-20 shadow-sm">
      <div className="flex items-center gap-1.5">
        <FiSearch className="text-slate-400 w-4 h-4" />
        <input
          type="text"
          value={findText}
          onChange={(e) => setFindText(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Find..."
          className="px-3 py-1.5 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 w-48"
          autoFocus
        />
        {matchCount > 0 && (
          <span className="text-xs text-slate-400 whitespace-nowrap">
            {currentMatch + 1} of {matchCount}
          </span>
        )}
      </div>

      <div className="flex items-center gap-1.5">
        <input
          type="text"
          value={replaceText}
          onChange={(e) => setReplaceText(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Replace with..."
          className="px-3 py-1.5 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 w-48"
        />
      </div>

      <div className="flex items-center gap-1">
        <button
          onClick={handleFind}
          className="px-3 py-1.5 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors"
        >
          Find
        </button>
        <button
          onClick={handleReplace}
          disabled={!findText.trim() || matchCount === 0}
          className="px-3 py-1.5 bg-emerald-600 text-white rounded-lg text-sm font-medium hover:bg-emerald-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Replace
        </button>
        <button
          onClick={handleReplaceAll}
          disabled={!findText.trim() || matchCount === 0}
          className="px-3 py-1.5 bg-purple-600 text-white rounded-lg text-sm font-medium hover:bg-purple-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Replace All
        </button>
      </div>

      <div className="flex items-center gap-2">
        <label className="flex items-center gap-1 text-xs text-slate-600 cursor-pointer">
          <input
            type="checkbox"
            checked={caseSensitive}
            onChange={(e) => setCaseSensitive(e.target.checked)}
            className="rounded border-slate-300 text-blue-600 focus:ring-blue-500"
          />
          Aa
        </label>
        <label className="flex items-center gap-1 text-xs text-slate-600 cursor-pointer">
          <input
            type="checkbox"
            checked={wholeWord}
            onChange={(e) => setWholeWord(e.target.checked)}
            className="rounded border-slate-300 text-blue-600 focus:ring-blue-500"
          />
          <span className="font-mono">\b</span>
        </label>
      </div>

      <button
        onClick={onClose}
        className="ml-auto p-1.5 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg transition-colors"
        title="Close Find & Replace (Esc)"
      >
        <FiX className="w-4 h-4" />
      </button>
    </div>
  );
};

// ==========================================================
// MAIN COMPONENT
// ==========================================================

const RichTextEditor = ({ 
  value = "", 
  onChange, 
  placeholder = "Write something...",
  minHeight = 200,
  maxHeight,
  readOnly = false,
  className = "",
  showToolbar = true,
  showStatusBar = true,
  enableFullscreen = true,
  enablePreview = true,
  enableHistory = true,
  enableImageUpload = true,
  enableLink = true,
  enableFindReplace = true,
}) => {
  const editorRef = useRef(null);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isPreview, setIsPreview] = useState(false);
  const [history, setHistory] = useState([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const [wordCount, setWordCount] = useState(0);
  const [charCount, setCharCount] = useState(0);
  const [isDirty, setIsDirty] = useState(false);
  const [activeFormats, setActiveFormats] = useState({});
  const [isInternalUpdate, setIsInternalUpdate] = useState(false);
  
  // Color & Font States
  const [textColor, setTextColor] = useState('#000000');
  const [bgColor, setBgColor] = useState('transparent');
  const [fontFamily, setFontFamily] = useState('inherit');
  const [fontSize, setFontSize] = useState('16px');
  const [isColorPickerOpen, setIsColorPickerOpen] = useState(false);
  const [isBgPickerOpen, setIsBgPickerOpen] = useState(false);
  const [isFontDropdownOpen, setIsFontDropdownOpen] = useState(false);
  const [isSizeDropdownOpen, setIsSizeDropdownOpen] = useState(false);

  // Find & Replace States
  const [showFindReplace, setShowFindReplace] = useState(false);
  const [findMatches, setFindMatches] = useState([]);
  const [currentMatchIndex, setCurrentMatchIndex] = useState(-1);

  // ==========================================================
  // UPDATE COUNTS
  // ==========================================================

  const updateCounts = useCallback((html) => {
    const text = html?.replace(/<[^>]*>/g, '').trim() || '';
    const words = text ? text.split(/\s+/).filter(w => w.length > 0).length : 0;
    setWordCount(words);
    setCharCount(text.length);
  }, []);

  // ==========================================================
  // GET EDITOR CONTENT
  // Strips any live "find & replace" highlight spans from a clone before
  // reading innerHTML, so the highlighting used for search never leaks
  // into the saved value / history / clipboard.
  // ==========================================================

  const getContent = useCallback(() => {
    if (!editorRef.current) return '';

    const highlightCount = editorRef.current.querySelectorAll('.find-highlight').length;
    if (highlightCount === 0) {
      return editorRef.current.innerHTML;
    }

    const clone = editorRef.current.cloneNode(true);
    const highlights = clone.querySelectorAll('.find-highlight');
    highlights.forEach((el) => {
      const parent = el.parentNode;
      if (!parent) return;
      while (el.firstChild) parent.insertBefore(el.firstChild, el);
      parent.removeChild(el);
    });
    clone.normalize();
    return clone.innerHTML;
  }, []);

  // ==========================================================
  // SET EDITOR CONTENT WITHOUT LOSING CURSOR
  // ==========================================================

  const setContent = useCallback((html) => {
    if (!editorRef.current) return;
    
    const selection = window.getSelection();
    const range = selection?.rangeCount > 0 ? selection.getRangeAt(0) : null;
    
    editorRef.current.innerHTML = html;
    
    if (range && selection) {
      try {
        selection.removeAllRanges();
        selection.addRange(range);
      } catch (e) {
        const newRange = document.createRange();
        newRange.selectNodeContents(editorRef.current);
        newRange.collapse(false);
        selection.removeAllRanges();
        selection.addRange(newRange);
      }
    }
  }, []);

  // ==========================================================
  // HANDLE EXTERNAL VALUE CHANGE
  // ==========================================================

  useEffect(() => {
    if (!editorRef.current || isInternalUpdate) return;
    const currentContent = getContent();
    if (value !== currentContent) {
      setContent(value || '');
      updateCounts(value);
    }
  }, [value, getContent, setContent, updateCounts, isInternalUpdate]);

  // ==========================================================
  // HISTORY MANAGEMENT
  // ==========================================================

  const saveToHistory = useCallback((content) => {
    if (!enableHistory) return;
    const newHistory = history.slice(0, historyIndex + 1);
    newHistory.push(content);
    setHistory(newHistory);
    setHistoryIndex(newHistory.length - 1);
    setIsDirty(true);
  }, [history, historyIndex, enableHistory]);

  // ==========================================================
  // HANDLE INPUT
  // ==========================================================

  const handleInput = useCallback(() => {
    setIsInternalUpdate(true);
    const content = getContent();
    saveToHistory(content);
    onChange(content);
    updateCounts(content);
    
    const formats = {
      bold: document.queryCommandState('bold'),
      italic: document.queryCommandState('italic'),
      underline: document.queryCommandState('underline'),
      strikeThrough: document.queryCommandState('strikeThrough'),
      justifyLeft: document.queryCommandState('justifyLeft'),
      justifyCenter: document.queryCommandState('justifyCenter'),
      justifyRight: document.queryCommandState('justifyRight'),
      justifyFull: document.queryCommandState('justifyFull'),
      insertUnorderedList: document.queryCommandState('insertUnorderedList'),
      insertOrderedList: document.queryCommandState('insertOrderedList'),
    };
    setActiveFormats(formats);
    setIsInternalUpdate(false);
  }, [onChange, saveToHistory, updateCounts, getContent]);

  // ==========================================================
  // EXECUTE COMMAND
  // ==========================================================

  const execCommand = useCallback((command, value = null) => {
    try {
      document.execCommand(command, false, value);
      editorRef.current?.focus();
      handleInput();
    } catch (error) {
      console.error('Command execution failed:', error);
      showToast.error('Failed to execute command');
    }
  }, [handleInput]);

  // ==========================================================
  // FORMAT BLOCK
  // ==========================================================

  const formatBlock = useCallback((tag) => {
    const blockTag = tag.startsWith('<') ? tag : `<${tag}>`;
    try {
      document.execCommand('formatBlock', false, blockTag);
      editorRef.current?.focus();
      handleInput();
    } catch (error) {
      try {
        const selection = window.getSelection();
        if (selection && selection.rangeCount > 0) {
          const range = selection.getRangeAt(0);
          const selectedText = range.toString();
          
          if (selectedText) {
            const headingHTML = `<${tag}>${selectedText}</${tag}>`;
            range.deleteContents();
            const tempDiv = document.createElement('div');
            tempDiv.innerHTML = headingHTML;
            const fragment = document.createDocumentFragment();
            while (tempDiv.firstChild) {
              fragment.appendChild(tempDiv.firstChild);
            }
            range.insertNode(fragment);
            range.collapse(false);
            selection.removeAllRanges();
            selection.addRange(range);
            handleInput();
          } else {
            const headingHTML = `<${tag}><br></${tag}>`;
            document.execCommand('insertHTML', false, headingHTML);
            handleInput();
          }
        }
      } catch (fallbackError) {
        console.error('Heading insertion failed:', fallbackError);
        showToast.error('Failed to apply heading');
      }
    }
  }, [handleInput]);

  // ==========================================================
  // TEXT COLOR
  // ==========================================================

  const applyTextColor = useCallback((color) => {
    setTextColor(color);
    execCommand('foreColor', color);
    setIsColorPickerOpen(false);
  }, [execCommand]);

  // ==========================================================
  // BACKGROUND COLOR
  // ==========================================================

  const applyBgColor = useCallback((color) => {
    setBgColor(color);
    if (color === 'transparent') {
      document.execCommand('removeFormat', false, null);
    } else {
      document.execCommand('hiliteColor', false, color);
    }
    editorRef.current?.focus();
    handleInput();
    setIsBgPickerOpen(false);
  }, [handleInput]);

  // ==========================================================
  // FONT FAMILY
  // ==========================================================

  const applyFontFamily = useCallback((font) => {
    setFontFamily(font);
    execCommand('fontName', font);
    setIsFontDropdownOpen(false);
  }, [execCommand]);

  // ==========================================================
  // FONT SIZE
  // ==========================================================

  const applyFontSize = useCallback((size) => {
    setFontSize(size);
    execCommand('fontSize', '7');
    const selection = window.getSelection();
    if (selection && selection.rangeCount > 0) {
      const range = selection.getRangeAt(0);
      const selectedText = range.toString();
      if (selectedText) {
        const span = `<span style="font-size: ${size};">${selectedText}</span>`;
        range.deleteContents();
        const tempDiv = document.createElement('div');
        tempDiv.innerHTML = span;
        const fragment = document.createDocumentFragment();
        while (tempDiv.firstChild) {
          fragment.appendChild(tempDiv.firstChild);
        }
        range.insertNode(fragment);
        handleInput();
      }
    }
    setIsSizeDropdownOpen(false);
  }, [handleInput]);

  // ==========================================================
  // INSERT LINK
  // ==========================================================

  const insertLink = useCallback(() => {
    if (!enableLink) return;
    const url = window.prompt("Enter URL:", "https://");
    if (url) {
      try {
        new URL(url);
        execCommand("createLink", url);
        showToast.success('Link added successfully');
      } catch {
        showToast.error('Invalid URL format');
      }
    }
  }, [execCommand, enableLink]);

  // ==========================================================
  // INSERT IMAGE
  // ==========================================================

  const insertImage = useCallback(() => {
    if (!enableImageUpload) return;
    const url = window.prompt("Enter image URL:", "https://");
    if (url) {
      execCommand("insertImage", url);
      showToast.success('Image inserted successfully');
    }
  }, [execCommand, enableImageUpload]);

  // ==========================================================
  // UNDO / REDO
  // ==========================================================

  const undo = useCallback(() => {
    if (historyIndex > 0) {
      setIsInternalUpdate(true);
      setHistoryIndex(historyIndex - 1);
      const content = history[historyIndex - 1];
      setContent(content);
      onChange(content);
      updateCounts(content);
      setIsInternalUpdate(false);
    }
  }, [history, historyIndex, onChange, updateCounts, setContent]);

  const redo = useCallback(() => {
    if (historyIndex < history.length - 1) {
      setIsInternalUpdate(true);
      setHistoryIndex(historyIndex + 1);
      const content = history[historyIndex + 1];
      setContent(content);
      onChange(content);
      updateCounts(content);
      setIsInternalUpdate(false);
    }
  }, [history, historyIndex, onChange, updateCounts, setContent]);

  // ==========================================================
  // INSERT HTML
  // ==========================================================

  const insertHTML = useCallback((html) => {
    execCommand("insertHTML", html);
  }, [execCommand]);

  // ==========================================================
  // INSERT TABLE
  // ==========================================================

  const insertTable = useCallback(() => {
    const rows = parseInt(window.prompt("Enter number of rows:", "3")) || 3;
    const cols = parseInt(window.prompt("Enter number of columns:", "3")) || 3;
    
    let tableHTML = '<table class="w-full border-collapse my-2">';
    for (let i = 0; i < rows; i++) {
      tableHTML += '<tr>';
      for (let j = 0; j < cols; j++) {
        const isHeader = i === 0;
        const tag = isHeader ? 'th' : 'td';
        tableHTML += `<${tag} class="border border-slate-300 px-3 py-2 ${isHeader ? 'bg-slate-100 font-semibold' : ''}">Cell ${i+1}-${j+1}</${tag}>`;
      }
      tableHTML += '</tr>';
    }
    tableHTML += '</table>';
    execCommand("insertHTML", tableHTML);
    showToast.success('Table inserted successfully');
  }, [execCommand]);

  // ==========================================================
  // COPY CONTENT
  // ==========================================================

  const copyContent = useCallback(async () => {
    try {
      const content = getContent();
      const text = editorRef.current?.innerText || '';
      await navigator.clipboard.write([
        new ClipboardItem({
          'text/html': new Blob([content], { type: 'text/html' }),
          'text/plain': new Blob([text], { type: 'text/plain' }),
        })
      ]);
      showToast.success('Content copied to clipboard');
    } catch {
      showToast.error('Failed to copy content');
    }
  }, [getContent]);

  // ==========================================================
  // CLEAR CONTENT
  // ==========================================================

  const clearContent = useCallback(() => {
    if (window.confirm('Are you sure you want to clear all content?')) {
      setContent('');
      handleInput();
      showToast.success('Content cleared');
    }
  }, [handleInput, setContent]);

  // ==========================================================
  // TOGGLE FULLSCREEN
  // ==========================================================

  const toggleFullscreen = useCallback(() => {
    if (!enableFullscreen) return;
    setIsFullscreen(!isFullscreen);
  }, [isFullscreen, enableFullscreen]);

  // ==========================================================
  // TOGGLE PREVIEW
  // ==========================================================

  const togglePreview = useCallback(() => {
    if (!enablePreview) return;
    setIsPreview(!isPreview);
  }, [isPreview, enablePreview]);

  // ==========================================================
  // ✅ FIND & REPLACE FUNCTIONS
  // ==========================================================

  const getTextNodes = useCallback((node) => {
    let textNodes = [];
    if (node.nodeType === Node.TEXT_NODE) {
      textNodes.push(node);
    } else {
      for (let child of node.childNodes) {
        textNodes = textNodes.concat(getTextNodes(child));
      }
    }
    return textNodes;
  }, []);

  const clearHighlights = useCallback(() => {
    if (!editorRef.current) return;
    const highlighted = editorRef.current.querySelectorAll('.find-highlight');
    highlighted.forEach((el) => {
      const parent = el.parentNode;
      if (!parent) return;
      parent.replaceChild(document.createTextNode(el.textContent), el);
      parent.normalize();
    });
  }, []);

  const findInEditor = useCallback((searchText, options = {}) => {
    if (!searchText || !editorRef.current) {
      setFindMatches([]);
      setCurrentMatchIndex(-1);
      return [];
    }

    const { caseSensitive = false, wholeWord = false } = options;

    // Clear any previous highlights before running a fresh search
    clearHighlights();

    const textNodes = getTextNodes(editorRef.current);
    const escaped = searchText.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const pattern = wholeWord ? `\\b${escaped}\\b` : escaped;
    const flags = caseSensitive ? 'g' : 'gi';

    const matches = [];

    textNodes.forEach((node) => {
      const text = node.textContent;
      const regex = new RegExp(pattern, flags);
      const nodeMatches = [];
      let match;
      while ((match = regex.exec(text)) !== null) {
        nodeMatches.push({ index: match.index, text: match[0] });
        if (match[0].length === 0) regex.lastIndex += 1;
      }
      if (nodeMatches.length === 0) return;

      // Insert highlight spans from the END of the node backwards.
      // This keeps the offsets of the earlier matches in this same node
      // valid, since mutating the DOM only ever trims text AFTER the
      // position we're about to process next.
      const nodeHighlights = [];
      for (let i = nodeMatches.length - 1; i >= 0; i--) {
        const m = nodeMatches[i];
        const range = document.createRange();
        range.setStart(node, m.index);
        range.setEnd(node, m.index + m.text.length);

        const highlightSpan = document.createElement('span');
        highlightSpan.className = 'find-highlight';
        highlightSpan.style.backgroundColor = '#fef08a';
        highlightSpan.style.color = '#000';
        highlightSpan.style.padding = '0 2px';
        highlightSpan.style.borderRadius = '2px';

        const fragment = range.extractContents();
        highlightSpan.appendChild(fragment);
        range.insertNode(highlightSpan);

        nodeHighlights.unshift({ node: highlightSpan, text: m.text });
      }
      matches.push(...nodeHighlights);
    });

    editorRef.current.normalize();

    const indexedMatches = matches.map((m, i) => ({ ...m, index: i }));
    setFindMatches(indexedMatches);
    setCurrentMatchIndex(indexedMatches.length > 0 ? 0 : -1);

    // Scroll to first match
    if (indexedMatches.length > 0) {
      scrollToMatch(0);
    }

    return indexedMatches;
  }, [getTextNodes, clearHighlights]);

  const scrollToMatch = useCallback((index) => {
    if (!editorRef.current) return;
    const matches = editorRef.current.querySelectorAll('.find-highlight');
    if (matches.length === 0 || index < 0 || index >= matches.length) return;

    // Remove previous selection style
    matches.forEach((el) => {
      el.style.backgroundColor = '#fef08a';
      el.style.outline = 'none';
    });

    // Highlight current match
    const currentMatch = matches[index];
    currentMatch.style.backgroundColor = '#fcd34d';
    currentMatch.style.outline = '2px solid #f59e0b';
    currentMatch.scrollIntoView({ behavior: 'smooth', block: 'center' });
    
    // Focus the editor
    editorRef.current.focus();
    
    // Select the match content
    const selection = window.getSelection();
    const range = document.createRange();
    range.selectNodeContents(currentMatch);
    selection.removeAllRanges();
    selection.addRange(range);
  }, []);

  const handleFind = useCallback((searchText, options) => {
    const matches = findInEditor(searchText, options);
    if (matches.length === 0) {
      showToast('No matches found', { icon: 'ℹ️' });
    } else {
      showToast.success(`Found ${matches.length} match${matches.length > 1 ? 'es' : ''}`);
    }
  }, [findInEditor]);

  const handleReplace = useCallback((searchText, replaceText, options) => {
    if (findMatches.length === 0) {
      showToast('No matches to replace', { icon: 'ℹ️' });
      return;
    }

    const currentMatch = findMatches[currentMatchIndex];
    if (currentMatch) {
      // Replace the current match
      const node = currentMatch.node;
      const textNode = document.createTextNode(replaceText);
      node.parentNode.replaceChild(textNode, node);
      editorRef.current?.normalize();
      
      // Update matches
      const newMatches = findMatches.filter((_, i) => i !== currentMatchIndex);
      setFindMatches(newMatches);
      
      if (newMatches.length > 0) {
        const newIndex = Math.min(currentMatchIndex, newMatches.length - 1);
        setCurrentMatchIndex(newIndex);
        setTimeout(() => scrollToMatch(newIndex), 50);
      } else {
        setCurrentMatchIndex(-1);
        showToast.success('All matches replaced');
      }
      
      // Update content (getContent() strips any remaining highlight
      // spans, so the saved value is always clean)
      handleInput();
    }
  }, [findMatches, currentMatchIndex, handleInput, scrollToMatch]);

  const handleReplaceAll = useCallback((searchText, replaceText, options) => {
    if (findMatches.length === 0 || !editorRef.current) {
      showToast('No matches to replace', { icon: 'ℹ️' });
      return;
    }

    // Replace all matches
    const matches = editorRef.current.querySelectorAll('.find-highlight');
    const count = matches.length;
    matches.forEach((el) => {
      const textNode = document.createTextNode(replaceText);
      el.parentNode.replaceChild(textNode, el);
    });
    editorRef.current.normalize();

    setFindMatches([]);
    setCurrentMatchIndex(-1);
    handleInput();
    showToast.success(`Replaced ${count} occurrence${count > 1 ? 's' : ''}`);
  }, [findMatches, handleInput]);

  const navigateMatch = useCallback((direction) => {
    if (findMatches.length === 0) return;
    
    const newIndex = (currentMatchIndex + direction + findMatches.length) % findMatches.length;
    setCurrentMatchIndex(newIndex);
    setTimeout(() => scrollToMatch(newIndex), 50);
  }, [findMatches, currentMatchIndex, scrollToMatch]);

  const toggleFindReplace = useCallback(() => {
    // If it's currently open, this click is about to CLOSE it — clear any
    // live highlight spans from the editor first so nothing leaks into
    // the visible content.
    if (showFindReplace) {
      clearHighlights();
      setFindMatches([]);
      setCurrentMatchIndex(-1);
    }
    setShowFindReplace((prev) => !prev);
  }, [showFindReplace, clearHighlights]);

  // ==========================================================
  // KEYBOARD SHORTCUTS
  // ==========================================================

  useEffect(() => {
    const handleKeyboard = (e) => {
      // Ctrl+F - Find
      if (e.ctrlKey && e.key === 'f' && enableFindReplace) {
        e.preventDefault();
        setShowFindReplace(true);
        // Focus the find input after a small delay
        setTimeout(() => {
          const findInput = document.querySelector('input[placeholder="Find..."]');
          if (findInput) findInput.focus();
        }, 100);
      }
      
      // Ctrl+H - Replace (only when find is open)
      if (e.ctrlKey && e.key === 'h' && enableFindReplace && showFindReplace) {
        e.preventDefault();
        const replaceInput = document.querySelector('input[placeholder="Replace with..."]');
        if (replaceInput) replaceInput.focus();
      }

      if (e.ctrlKey && e.key === 'z' && !e.shiftKey) {
        e.preventDefault();
        undo();
      }
      if ((e.ctrlKey && e.key === 'y') || (e.ctrlKey && e.shiftKey && e.key === 'z')) {
        e.preventDefault();
        redo();
      }
      if (e.ctrlKey && e.key === 'b') {
        e.preventDefault();
        execCommand('bold');
      }
      if (e.ctrlKey && e.key === 'i') {
        e.preventDefault();
        execCommand('italic');
      }
      if (e.ctrlKey && e.key === 'u') {
        e.preventDefault();
        execCommand('underline');
      }
    };

    document.addEventListener('keydown', handleKeyboard);
    return () => document.removeEventListener('keydown', handleKeyboard);
  }, [undo, redo, execCommand, enableFindReplace, showFindReplace]);

  // ==========================================================
  // RENDER
  // ==========================================================

  return (
    <div 
      className={`border border-slate-200 rounded-xl bg-white overflow-hidden transition-all duration-300 ${
        isFullscreen ? "fixed inset-4 z-50 rounded-2xl shadow-2xl" : ""
      } ${className}`}
    >
      {/* Find & Replace Bar */}
      {showFindReplace && enableFindReplace && (
        <FindReplace
          onFind={handleFind}
          onReplace={handleReplace}
          onReplaceAll={handleReplaceAll}
          onClose={toggleFindReplace}
          matchCount={findMatches.length}
          currentMatch={currentMatchIndex}
        />
      )}

      {/* Toolbar */}
      {showToolbar && !readOnly && (
        <div className="border-b border-slate-200 bg-slate-50/80 p-1.5 flex flex-wrap items-center gap-0.5 sticky top-0 z-10 backdrop-blur-sm">
          
          {/* ✅ Find & Replace Toggle */}
          {enableFindReplace && (
            <>
              <ToolbarButton 
                onClick={toggleFindReplace} 
                active={showFindReplace}
                title="Find & Replace (Ctrl+F)"
              >
                <FiSearch className="text-sm" />
              </ToolbarButton>
              <ToolbarDivider />
            </>
          )}

          {/* Font Family Dropdown */}
          <Dropdown
            trigger={<span className="text-xs font-medium">Font</span>}
            isOpen={isFontDropdownOpen}
            onToggle={setIsFontDropdownOpen}
          >
            <div className="space-y-0.5">
              {FONTS.map((font) => (
                <button
                  key={font.value}
                  onClick={() => applyFontFamily(font.value)}
                  className={`w-full text-left px-3 py-1.5 text-sm rounded-lg transition-all ${
                    fontFamily === font.value
                      ? 'bg-blue-50 text-blue-600'
                      : 'hover:bg-slate-50'
                  }`}
                  style={{ fontFamily: font.value }}
                >
                  {font.name}
                </button>
              ))}
            </div>
          </Dropdown>

          <ToolbarDivider />

          {/* Font Size Dropdown */}
          <Dropdown
            trigger={<span className="text-xs font-medium">Size</span>}
            isOpen={isSizeDropdownOpen}
            onToggle={setIsSizeDropdownOpen}
          >
            <div className="space-y-0.5">
              {FONT_SIZES.map((size) => (
                <button
                  key={size.value}
                  onClick={() => applyFontSize(size.value)}
                  className={`w-full text-left px-3 py-1.5 text-sm rounded-lg transition-all ${
                    fontSize === size.value
                      ? 'bg-blue-50 text-blue-600'
                      : 'hover:bg-slate-50'
                  }`}
                >
                  {size.name}
                </button>
              ))}
            </div>
          </Dropdown>

          <ToolbarDivider />

          {/* Text Formatting */}
          <div className="flex items-center gap-0.5 px-1">
            <ToolbarButton onClick={() => execCommand("bold")} active={activeFormats.bold} title="Bold (Ctrl+B)">
              <FiBold className="text-sm" />
            </ToolbarButton>
            <ToolbarButton onClick={() => execCommand("italic")} active={activeFormats.italic} title="Italic (Ctrl+I)">
              <FiItalic className="text-sm" />
            </ToolbarButton>
            <ToolbarButton onClick={() => execCommand("underline")} active={activeFormats.underline} title="Underline (Ctrl+U)">
              <FiUnderline className="text-sm" />
            </ToolbarButton>
            <ToolbarButton onClick={() => execCommand("strikeThrough")} active={activeFormats.strikeThrough} title="Strikethrough">
              <LuStrikethrough className="text-sm" />
            </ToolbarButton>
          </div>

          <ToolbarDivider />

          {/* Color Panel */}
          <div className="flex items-center gap-0.5 px-1">
            <Dropdown
              trigger={<MdFormatColorText className="text-sm" />}
              isOpen={isColorPickerOpen}
              onToggle={setIsColorPickerOpen}
              className="text-blue-600"
            >
              <ColorPicker
                colors={COLORS.text}
                selected={textColor}
                onChange={applyTextColor}
                label="Text Color"
              />
            </Dropdown>

            <Dropdown
              trigger={<MdFormatColorFill className="text-sm" />}
              isOpen={isBgPickerOpen}
              onToggle={setIsBgPickerOpen}
              className="text-emerald-600"
            >
              <ColorPicker
                colors={COLORS.background}
                selected={bgColor}
                onChange={applyBgColor}
                label="Background Color"
              />
            </Dropdown>
          </div>

          <ToolbarDivider />

          {/* Headings */}
          <div className="flex items-center gap-0.5 px-1">
            <ToolbarButton onClick={() => formatBlock("h1")} title="Heading 1">
              <LuHeading1 className="text-sm" />
            </ToolbarButton>
            <ToolbarButton onClick={() => formatBlock("h2")} title="Heading 2">
              <LuHeading2 className="text-sm" />
            </ToolbarButton>
            <ToolbarButton onClick={() => formatBlock("h3")} title="Heading 3">
              <LuHeading3 className="text-sm" />
            </ToolbarButton>
            <ToolbarButton onClick={() => formatBlock("p")} title="Paragraph">
              <span className="text-sm font-medium">P</span>
            </ToolbarButton>
          </div>

          <ToolbarDivider />

          {/* Alignment */}
          <div className="flex items-center gap-0.5 px-1">
            <ToolbarButton onClick={() => execCommand("justifyLeft")} active={activeFormats.justifyLeft} title="Align Left">
              <FiAlignLeft className="text-sm" />
            </ToolbarButton>
            <ToolbarButton onClick={() => execCommand("justifyCenter")} active={activeFormats.justifyCenter} title="Center">
              <FiAlignCenter className="text-sm" />
            </ToolbarButton>
            <ToolbarButton onClick={() => execCommand("justifyRight")} active={activeFormats.justifyRight} title="Align Right">
              <FiAlignRight className="text-sm" />
            </ToolbarButton>
            <ToolbarButton onClick={() => execCommand("justifyFull")} active={activeFormats.justifyFull} title="Justify">
              <FiAlignJustify className="text-sm" />
            </ToolbarButton>
          </div>

          <ToolbarDivider />

          {/* Lists */}
          <div className="flex items-center gap-0.5 px-1">
            <ToolbarButton onClick={() => execCommand("insertUnorderedList")} active={activeFormats.insertUnorderedList} title="Bullet List">
              <FiList className="text-sm" />
            </ToolbarButton>
            <ToolbarButton onClick={() => execCommand("insertOrderedList")} active={activeFormats.insertOrderedList} title="Numbered List">
              <LuListOrdered className="text-sm" />
            </ToolbarButton>
          </div>

          <ToolbarDivider />

          {/* Blocks */}
          <div className="flex items-center gap-0.5 px-1">
            <ToolbarButton onClick={() => insertHTML("<blockquote class='border-l-4 border-blue-500 pl-4 my-2'><p>")} title="Quote">
              <MdFormatQuote className="text-sm" />
            </ToolbarButton>
            <ToolbarButton onClick={() => insertHTML("<pre><code>")} title="Code Block">
              <FiCode className="text-sm" />
            </ToolbarButton>
            <ToolbarButton onClick={insertTable} title="Insert Table">
              <span className="text-sm font-mono">▦</span>
            </ToolbarButton>
          </div>

          <ToolbarDivider />

          {/* Insert */}
          <div className="flex items-center gap-0.5 px-1">
            {enableLink && (
              <ToolbarButton onClick={insertLink} title="Insert Link">
                <FiLink className="text-sm" />
              </ToolbarButton>
            )}
            {enableImageUpload && (
              <ToolbarButton onClick={insertImage} title="Insert Image">
                <FiImage className="text-sm" />
              </ToolbarButton>
            )}
          </div>

          <ToolbarDivider />

          {/* History */}
          {enableHistory && (
            <div className="flex items-center gap-0.5 px-1">
              <ToolbarButton onClick={undo} disabled={historyIndex <= 0} title="Undo (Ctrl+Z)">
                <MdUndo className="text-sm" />
              </ToolbarButton>
              <ToolbarButton onClick={redo} disabled={historyIndex >= history.length - 1} title="Redo (Ctrl+Y)">
                <MdRedo className="text-sm" />
              </ToolbarButton>
            </div>
          )}

          <ToolbarDivider />

          {/* Utilities */}
          <div className="flex items-center gap-0.5 px-1">
            <ToolbarButton onClick={() => execCommand("removeFormat")} title="Clear Formatting">
              <MdFormatClear className="text-sm" />
            </ToolbarButton>
            <ToolbarButton onClick={copyContent} title="Copy Content">
              <FiCopy className="text-sm" />
            </ToolbarButton>
            <ToolbarButton onClick={clearContent} title="Clear All">
              <FiTrash2 className="text-sm" />
            </ToolbarButton>
          </div>

          <div className="flex-1" />

          {/* Right Side Actions */}
          <div className="flex items-center gap-0.5 px-1">
            {enablePreview && (
              <ToolbarButton onClick={togglePreview} title={isPreview ? "Edit" : "Preview"}>
                {isPreview ? <FiEdit3 className="text-sm" /> : <FiEye className="text-sm" />}
              </ToolbarButton>
            )}
            {enableFullscreen && (
              <ToolbarButton onClick={toggleFullscreen} title="Fullscreen">
                {isFullscreen ? <FiMinimize className="text-sm" /> : <FiMaximize className="text-sm" />}
              </ToolbarButton>
            )}
          </div>
        </div>
      )}

      {/* Editor / Preview */}
      <div 
        className={`relative ${isFullscreen ? "h-[calc(100vh-120px)]" : ""}`}
        style={{ minHeight: `${minHeight}px`, maxHeight: maxHeight || 'none' }}
      >
        {isPreview && !readOnly ? (
          <div 
            className="prose prose-slate max-w-none p-4 overflow-auto h-full"
            dangerouslySetInnerHTML={{ __html: value }}
          />
        ) : (
          <div
            ref={editorRef}
            contentEditable={!readOnly}
            onInput={handleInput}
            onFocus={() => setIsDirty(false)}
            className={`prose prose-slate max-w-none p-4 focus:outline-none overflow-auto h-full ${
              readOnly ? "cursor-default" : "cursor-text"
            }`}
            data-placeholder={placeholder}
            style={{ fontFamily: fontFamily }}
          />
        )}

        {/* Empty State Placeholder */}
        {!readOnly && !value && (
          <div className="absolute top-4 left-4 text-slate-400 pointer-events-none select-none">
            {placeholder}
          </div>
        )}
      </div>

      {/* Status Bar */}
      {showStatusBar && !readOnly && (
        <div className="border-t border-slate-200 bg-slate-50/80 px-4 py-1.5 flex flex-wrap items-center justify-between text-xs text-slate-400">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1">
              <FiType className="w-3 h-3" />
              <span>{wordCount} words</span>
            </span>
            <span>•</span>
            <span>{charCount} characters</span>
            {isDirty && (
              <>
                <span>•</span>
                <span className="flex items-center gap-1 text-amber-500">
                  <FiInfo className="w-3 h-3" />
                  Unsaved changes
                </span>
              </>
            )}
            {findMatches.length > 0 && (
              <>
                <span>•</span>
                <span className="flex items-center gap-1 text-blue-500">
                  <FiSearch className="w-3 h-3" />
                  {findMatches.length} match{findMatches.length > 1 ? 'es' : ''} found
                </span>
              </>
            )}
          </div>
          <div className="flex items-center gap-2">
            <span className="flex items-center gap-1">
              <span className="w-3 h-3 rounded-full" style={{ backgroundColor: textColor }} />
              <span className="w-3 h-3 rounded-full border border-slate-200" style={{ backgroundColor: bgColor }} />
            </span>
            <span>{enableHistory ? `History: ${historyIndex + 1}/${history.length}` : ''}</span>
            {isFullscreen && (
              <>
                <span>•</span>
                <button 
                  onClick={toggleFullscreen}
                  className="text-blue-500 hover:text-blue-600 transition-colors"
                >
                  Exit Fullscreen
                </button>
              </>
            )}
          </div>
        </div>
      )}

      <style jsx>{`
        [contentEditable=true]:empty:before {
          content: attr(data-placeholder);
          color: #94a3b8;
          pointer-events: none;
        }
        .prose {
          max-width: none;
        }
        .prose h1 { font-size: 2rem; font-weight: bold; margin: 1rem 0; }
        .prose h2 { font-size: 1.5rem; font-weight: bold; margin: 0.75rem 0; }
        .prose h3 { font-size: 1.25rem; font-weight: bold; margin: 0.5rem 0; }
        .prose p { margin: 0.5rem 0; line-height: 1.6; }
        .prose ul, .prose ol { margin: 0.5rem 0; padding-left: 1.5rem; }
        .prose li { margin: 0.25rem 0; }
        .prose blockquote { border-left: 4px solid #3b82f6; padding-left: 1rem; margin: 0.5rem 0; color: #475569; }
        .prose pre { background: #f1f5f9; padding: 1rem; border-radius: 0.5rem; overflow-x: auto; }
        .prose code { background: #f1f5f9; padding: 0.125rem 0.25rem; border-radius: 0.25rem; font-size: 0.875rem; }
        .prose table { border-collapse: collapse; width: 100%; margin: 0.5rem 0; }
        .prose th, .prose td { border: 1px solid #cbd5e1; padding: 0.5rem 0.75rem; text-align: left; }
        .prose th { background: #f1f5f9; font-weight: 600; }
        .prose img { max-width: 100%; height: auto; border-radius: 0.375rem; margin: 0.5rem 0; }
      `}</style>
    </div>
  );
};

// ==========================================================
// DEFAULT EXPORT
// ==========================================================

export default RichTextEditor;