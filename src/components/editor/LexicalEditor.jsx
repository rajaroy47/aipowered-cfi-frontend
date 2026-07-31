// src/components/editor/LexicalEditor.jsx

import { useState, useCallback, useEffect } from 'react';
import { LexicalComposer } from '@lexical/react/LexicalComposer';
import { RichTextPlugin } from '@lexical/react/LexicalRichTextPlugin';
import { ContentEditable } from '@lexical/react/LexicalContentEditable';
import { HistoryPlugin } from '@lexical/react/LexicalHistoryPlugin';
import { AutoFocusPlugin } from '@lexical/react/LexicalAutoFocusPlugin';
import { useLexicalComposerContext } from '@lexical/react/LexicalComposerContext';
import { HeadingNode, QuoteNode } from '@lexical/rich-text';
import { ListItemNode, ListNode } from '@lexical/list';
import { AutoLinkNode, LinkNode } from '@lexical/link';
import { $generateHtmlFromNodes } from '@lexical/html';
import { $getRoot, $createParagraphNode, $createTextNode, $getSelection, $isRangeSelection } from 'lexical';

import {
  FiBold,
  FiItalic,
  FiUnderline,
  FiList,
  FiLink,
  FiImage,
  FiType,
  FiEye,
  FiEyeOff,
  FiTrash2,
} from 'react-icons/fi';
import { LuStrikethrough } from "react-icons/lu";
import { BsListOl } from "react-icons/bs";

// ==========================================================
// TOOLBAR BUTTONS
// ==========================================================

const ToolbarButton = ({ onClick, active = false, disabled = false, icon: Icon, label }) => (
  <button
    onClick={onClick}
    disabled={disabled}
    className={`p-1.5 rounded-md transition-all duration-200 ${
      active 
        ? 'bg-blue-100 text-blue-700 ring-1 ring-blue-300' 
        : 'text-slate-600 hover:bg-slate-100 hover:text-slate-800'
    } ${disabled ? 'opacity-40 cursor-not-allowed' : 'cursor-pointer'}`}
    title={label}
    type="button"
  >
    <Icon className="w-4 h-4" />
  </button>
);

// ==========================================================
// TOOLBAR
// ==========================================================

const Toolbar = ({ editor }) => {
  const [isLinkModalOpen, setIsLinkModalOpen] = useState(false);
  const [linkUrl, setLinkUrl] = useState('');

  const insertLink = useCallback(() => {
    setIsLinkModalOpen(true);
  }, []);

  const handleLinkInsert = useCallback(() => {
    if (linkUrl && editor) {
      editor.update(() => {
        const selection = $getSelection();
        if ($isRangeSelection(selection)) {
          const text = selection.getTextContent();
          selection.insertText(`[${text || 'Link'}](${linkUrl})`);
        }
      });
      setLinkUrl('');
      setIsLinkModalOpen(false);
    }
  }, [linkUrl, editor]);

  const insertImage = useCallback(() => {
    if (!editor) return;
    const url = prompt('Enter Image URL:');
    if (url) {
      editor.update(() => {
        const root = $getRoot();
        const paragraph = $createParagraphNode();
        const text = $createTextNode(`![Image](${url})`);
        paragraph.append(text);
        root.append(paragraph);
      });
    }
  }, [editor]);

  return (
    <div className="flex flex-wrap items-center gap-0.5 p-1.5 border-b border-slate-200 bg-slate-50/80">
      <div className="flex items-center gap-0.5 px-1 border-r border-slate-200">
        <ToolbarButton
          icon={FiBold}
          label="Bold"
          onClick={() => document.execCommand('bold')}
        />
        <ToolbarButton
          icon={FiItalic}
          label="Italic"
          onClick={() => document.execCommand('italic')}
        />
        <ToolbarButton
          icon={FiUnderline}
          label="Underline"
          onClick={() => document.execCommand('underline')}
        />
        <ToolbarButton
          icon={LuStrikethrough}
          label="Strikethrough"
          onClick={() => document.execCommand('strikeThrough')}
        />
      </div>

      <div className="flex items-center gap-0.5 px-1 border-r border-slate-200">
        <ToolbarButton
          icon={FiList}
          label="Bullet List"
          onClick={() => document.execCommand('insertUnorderedList')}
        />
        <ToolbarButton
          icon={BsListOl}
          label="Numbered List"
          onClick={() => document.execCommand('insertOrderedList')}
        />
      </div>

      <div className="flex items-center gap-0.5 px-1 border-r border-slate-200">
        <ToolbarButton
          icon={FiLink}
          label="Insert Link"
          onClick={insertLink}
        />
        <ToolbarButton
          icon={FiImage}
          label="Insert Image"
          onClick={insertImage}
        />
      </div>

      <div className="flex items-center gap-0.5 px-1">
        <ToolbarButton
          icon={FiTrash2}
          label="Clear Formatting"
          onClick={() => document.execCommand('removeFormat')}
        />
      </div>

      {isLinkModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
          <div className="bg-white rounded-xl p-6 w-96 shadow-2xl">
            <h3 className="text-lg font-semibold text-slate-900 mb-4">Insert Link</h3>
            <input
              type="text"
              value={linkUrl}
              onChange={(e) => setLinkUrl(e.target.value)}
              placeholder="https://example.com"
              className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 mb-4"
              autoFocus
            />
            <div className="flex justify-end gap-2">
              <button
                onClick={() => {
                  setIsLinkModalOpen(false);
                  setLinkUrl('');
                }}
                className="px-4 py-2 text-slate-600 hover:bg-slate-100 rounded-lg transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleLinkInsert}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                Insert
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

// ==========================================================
// CHANGE PLUGIN
// ==========================================================

const ChangePlugin = ({ onChange }) => {
  const [editor] = useLexicalComposerContext();
  
  useEffect(() => {
    return editor.registerUpdateListener(({ editorState }) => {
      editorState.read(() => {
        const html = $generateHtmlFromNodes(editor);
        onChange(html);
      });
    });
  }, [editor, onChange]);
  
  return null;
};

// ==========================================================
// INITIAL STATE PLUGIN
// ==========================================================

const InitialStatePlugin = ({ initialValue }) => {
  const [editor] = useLexicalComposerContext();

  useEffect(() => {
    if (initialValue && initialValue.trim()) {
      editor.update(() => {
        const root = $getRoot();
        root.clear();
        const paragraph = $createParagraphNode();
        const text = $createTextNode(initialValue.replace(/<[^>]*>/g, ''));
        paragraph.append(text);
        root.append(paragraph);
      });
    }
  }, [editor, initialValue]);

  return null;
};

// ==========================================================
// EDITOR CONFIG
// ==========================================================

const editorConfig = {
  namespace: 'LexicalEditor',
  theme: {
    root: 'editor-root min-h-[200px] p-4 focus:outline-none',
    paragraph: 'editor-paragraph mb-2',
    heading: {
      h1: 'editor-heading-h1 text-2xl font-bold mb-3',
      h2: 'editor-heading-h2 text-xl font-bold mb-2',
    },
    link: 'editor-link text-blue-600 underline hover:text-blue-800',
    list: {
      ol: 'editor-list-ol list-decimal pl-5 mb-2',
      ul: 'editor-list-ul list-disc pl-5 mb-2',
      listitem: 'editor-listitem mb-1',
    },
    quote: 'editor-quote border-l-4 border-blue-400 pl-4 py-2 my-2 bg-slate-50',
  },
  nodes: [
    HeadingNode,
    QuoteNode,
    LinkNode,
    AutoLinkNode,
    ListNode,
    ListItemNode,
  ],
  onError: (error) => {
    console.error('Lexical Editor Error:', error);
  },
};

// ==========================================================
// MAIN COMPONENT
// ==========================================================

export const LexicalEditor = ({
  initialValue = '',
  onChange = () => {},
  placeholder = 'Write your content here...',
  className = '',
  height = 'min-h-[200px]'
}) => {
  const [editorInstance, setEditorInstance] = useState(null);

  const handleEditorChange = useCallback((html) => {
    onChange(html);
  }, [onChange]);

  return (
    <div className={`bg-white rounded-xl border border-slate-200 overflow-hidden ${className}`}>
      <Toolbar editor={editorInstance} />
      
      <LexicalComposer initialConfig={editorConfig}>
        <RichTextPlugin
          contentEditable={
            <ContentEditable
              className={`${height} p-4 focus:outline-none prose prose-slate max-w-none cursor-text`}
              placeholder={
                <div className="absolute top-4 left-4 text-slate-400 pointer-events-none">
                  {placeholder}
                </div>
              }
            />
          }
        />
        <HistoryPlugin />
        <AutoFocusPlugin />
        <InitialStatePlugin initialValue={initialValue} />
        <ChangePlugin onChange={handleEditorChange} />
      </LexicalComposer>

      <div className="flex items-center justify-between px-4 py-1.5 border-t border-slate-200 bg-slate-50/60 text-xs text-slate-400">
        <span className="flex items-center gap-1">
          <FiType className="w-3 h-3" />
          Rich Text Editor
        </span>
        <span>Markdown shortcuts available</span>
      </div>
    </div>
  );
};

export default LexicalEditor;