import { useState, useEffect } from 'react';
import {
  Bold,
  Italic,
  Underline,
  Strikethrough,
  AlignLeft,
  AlignCenter,
  AlignRight,
  List,
  ListOrdered,
  Undo,
  Redo,
  Type,
  Palette,
  Highlighter,
} from 'lucide-react';

interface EditorToolbarProps {
  fontSize: number;
  setFontSize: (size: number) => void;
  textColor: string;
  setTextColor: (color: string) => void;
  highlightColor: string;
  setHighlightColor: (color: string) => void;
  applyFormat: (command: string, value?: string) => void;
}

export function EditorToolbar({
  fontSize,
  setFontSize,
  textColor,
  setTextColor,
  highlightColor,
  setHighlightColor,
  applyFormat,
}: EditorToolbarProps) {
  const [activeFormats, setActiveFormats] = useState<Set<string>>(new Set());

  const toolbarButtons = [
    { icon: Bold, command: 'bold', label: 'Bold' },
    { icon: Italic, command: 'italic', label: 'Italic' },
    { icon: Underline, command: 'underline', label: 'Underline' },
    { icon: Strikethrough, command: 'strikeThrough', label: 'Strikethrough' },
  ];

  const alignmentButtons = [
    { icon: AlignLeft, command: 'justifyLeft', label: 'Align Left' },
    { icon: AlignCenter, command: 'justifyCenter', label: 'Align Center' },
    { icon: AlignRight, command: 'justifyRight', label: 'Align Right' },
  ];

  const listButtons = [
    { icon: List, command: 'insertUnorderedList', label: 'Bullet List' },
    { icon: ListOrdered, command: 'insertOrderedList', label: 'Numbered List' },
  ];

  const historyButtons = [
    { icon: Undo, command: 'undo', label: 'Undo' },
    { icon: Redo, command: 'redo', label: 'Redo' },
  ];

  const updateActiveFormats = () => {
    const formats = new Set<string>();

    if (document.queryCommandState('bold')) formats.add('bold');
    if (document.queryCommandState('italic')) formats.add('italic');
    if (document.queryCommandState('underline')) formats.add('underline');
    if (document.queryCommandState('strikeThrough')) formats.add('strikeThrough');
    if (document.queryCommandState('justifyLeft')) formats.add('justifyLeft');
    if (document.queryCommandState('justifyCenter')) formats.add('justifyCenter');
    if (document.queryCommandState('justifyRight')) formats.add('justifyRight');
    if (document.queryCommandState('insertUnorderedList')) formats.add('insertUnorderedList');
    if (document.queryCommandState('insertOrderedList')) formats.add('insertOrderedList');

    setActiveFormats(formats);
  };

  useEffect(() => {
    document.addEventListener('selectionchange', updateActiveFormats);
    return () => {
      document.removeEventListener('selectionchange', updateActiveFormats);
    };
  }, []);

  const handleFormat = (command: string, value?: string) => {
    applyFormat(command, value);
    setTimeout(updateActiveFormats, 0);
  };

  return (
    <div className="col-span-2 bg-white rounded-xl shadow-sm border border-slate-200 p-4 overflow-y-auto">
      <h2 className="text-sm font-semibold text-slate-700 mb-4 flex items-center gap-2">
        <Type className="w-4 h-4" />
        Formatting Tools
      </h2>

      <div className="space-y-6">
        <div>
          <label className="text-xs font-medium text-slate-600 mb-2 block">Font Size</label>
          <div className="flex items-center gap-2">
            <input
              type="range"
              min="10"
              max="48"
              value={fontSize}
              onChange={(e) => {
                const size = Number(e.target.value);
                setFontSize(size);
                handleFormat('fontSize', `${size}px`);
              }}
              className="flex-1 h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-slate-900"
            />
            <span className="text-sm font-medium text-slate-700 w-10 text-right">
              {fontSize}px
            </span>
          </div>
        </div>

        <div className="border-t border-slate-200 pt-4">
          <label className="text-xs font-medium text-slate-600 mb-2 block">Text Style</label>
          <div className="grid grid-cols-2 gap-2">
            {toolbarButtons.map(({ icon: Icon, command, label }) => (
              <button
                key={command}
                onClick={() => handleFormat(command)}
                className={`flex items-center justify-center gap-1.5 px-3 py-2.5 text-sm rounded-lg transition-colors border ${
                  activeFormats.has(command)
                    ? 'bg-slate-900 text-white border-slate-900'
                    : 'text-slate-700 bg-slate-50 hover:bg-slate-100 border-slate-200'
                }`}
                title={label}
              >
                <Icon className="w-4 h-4" />
              </button>
            ))}
          </div>
        </div>

        <div className="border-t border-slate-200 pt-4">
          <label className="text-xs font-medium text-slate-600 mb-2 block flex items-center gap-1.5">
            <Palette className="w-3.5 h-3.5" />
            Text Color
          </label>
          <div className="flex items-center gap-2">
            <input
              type="color"
              value={textColor}
              onChange={(e) => {
                setTextColor(e.target.value);
                handleFormat('foreColor', e.target.value);
              }}
              className="w-12 h-10 rounded-lg cursor-pointer border-2 border-slate-200"
            />
            <span className="text-xs text-slate-600 font-mono">{textColor}</span>
          </div>
        </div>

        <div className="border-t border-slate-200 pt-4">
          <label className="text-xs font-medium text-slate-600 mb-2 block flex items-center gap-1.5">
            <Highlighter className="w-3.5 h-3.5" />
            Highlight
          </label>
          <div className="flex items-center gap-2">
            <input
              type="color"
              value={highlightColor}
              onChange={(e) => {
                setHighlightColor(e.target.value);
                handleFormat('backColor', e.target.value);
              }}
              className="w-12 h-10 rounded-lg cursor-pointer border-2 border-slate-200"
            />
            <span className="text-xs text-slate-600 font-mono">{highlightColor}</span>
          </div>
        </div>

        <div className="border-t border-slate-200 pt-4">
          <label className="text-xs font-medium text-slate-600 mb-2 block">Alignment</label>
          <div className="grid grid-cols-3 gap-2">
            {alignmentButtons.map(({ icon: Icon, command, label }) => (
              <button
                key={command}
                onClick={() => handleFormat(command)}
                className={`flex items-center justify-center px-3 py-2.5 text-sm rounded-lg transition-colors border ${
                  activeFormats.has(command)
                    ? 'bg-slate-900 text-white border-slate-900'
                    : 'text-slate-700 bg-slate-50 hover:bg-slate-100 border-slate-200'
                }`}
                title={label}
              >
                <Icon className="w-4 h-4" />
              </button>
            ))}
          </div>
        </div>

        <div className="border-t border-slate-200 pt-4">
          <label className="text-xs font-medium text-slate-600 mb-2 block">Lists</label>
          <div className="grid grid-cols-2 gap-2">
            {listButtons.map(({ icon: Icon, command, label }) => (
              <button
                key={command}
                onClick={() => handleFormat(command)}
                className={`flex items-center justify-center gap-1.5 px-3 py-2.5 text-sm rounded-lg transition-colors border ${
                  activeFormats.has(command)
                    ? 'bg-slate-900 text-white border-slate-900'
                    : 'text-slate-700 bg-slate-50 hover:bg-slate-100 border-slate-200'
                }`}
                title={label}
              >
                <Icon className="w-4 h-4" />
              </button>
            ))}
          </div>
        </div>

        <div className="border-t border-slate-200 pt-4">
          <label className="text-xs font-medium text-slate-600 mb-2 block">History</label>
          <div className="grid grid-cols-2 gap-2">
            {historyButtons.map(({ icon: Icon, command, label }) => (
              <button
                key={command}
                onClick={() => applyFormat(command)}
                className="flex items-center justify-center gap-1.5 px-3 py-2.5 text-sm text-slate-700 bg-slate-50 hover:bg-slate-100 rounded-lg transition-colors border border-slate-200"
                title={label}
              >
                <Icon className="w-4 h-4" />
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
