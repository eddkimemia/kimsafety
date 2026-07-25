'use client';

import { useRef, useCallback, useState } from 'react';
import { Upload, ImageIcon, Loader2 } from 'lucide-react';

interface RichTextEditorProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  minHeight?: number;
}

export function RichTextEditor({ value, onChange, placeholder, minHeight = 200 }: RichTextEditorProps) {
  const editorRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);

  const exec = useCallback((cmd: string, val?: string) => {
    document.execCommand(cmd, false, val);
    if (editorRef.current) onChange(editorRef.current.innerHTML);
  }, [onChange]);

  const handleInsertImageUrl = useCallback(() => {
    const url = prompt('Enter image URL:');
    if (url) exec('insertImage', url);
  }, [exec]);

  const handleUploadImage = useCallback(async (file: File) => {
    setUploading(true);
    try {
      const fd = new FormData();
      fd.append('file', file);
      const res = await fetch('/api/admin/upload', { method: 'POST', body: fd });
      const data = await res.json();
      if (res.ok) {
        exec('insertImage', data.url);
      }
    } catch {
      // silent
    } finally {
      setUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  }, [exec]);

  const handleChange = useCallback(() => {
    if (editorRef.current) onChange(editorRef.current.innerHTML);
  }, [onChange]);

  return (
    <div className="border rounded-lg overflow-hidden">
      <div className="flex flex-wrap items-center gap-0.5 border-b bg-muted/30 px-2 py-1.5">
        <button type="button" onClick={() => exec('bold')} className="h-7 w-7 flex items-center justify-center rounded hover:bg-muted text-sm font-bold" title="Bold"><b>B</b></button>
        <button type="button" onClick={() => exec('italic')} className="h-7 w-7 flex items-center justify-center rounded hover:bg-muted text-sm italic" title="Italic"><i>I</i></button>
        <button type="button" onClick={() => exec('underline')} className="h-7 w-7 flex items-center justify-center rounded hover:bg-muted text-sm underline" title="Underline"><u>U</u></button>
        <span className="w-px h-5 bg-border mx-1" />
        <button type="button" onClick={() => exec('formatBlock', '<h3>')} className="h-7 px-2 flex items-center justify-center rounded hover:bg-muted text-xs font-bold" title="Heading">H</button>
        <button type="button" onClick={() => exec('formatBlock', '<p>')} className="h-7 px-2 flex items-center justify-center rounded hover:bg-muted text-xs" title="Paragraph">P</button>
        <span className="w-px h-5 bg-border mx-1" />
        <button type="button" onClick={() => exec('insertUnorderedList')} className="h-7 w-7 flex items-center justify-center rounded hover:bg-muted text-sm" title="Bullet List">&#8226;</button>
        <button type="button" onClick={() => exec('insertOrderedList')} className="h-7 w-7 flex items-center justify-center rounded hover:bg-muted text-sm" title="Numbered List">#</button>
        <span className="w-px h-5 bg-border mx-1" />
        <button type="button" onClick={handleInsertImageUrl} className="h-7 px-2 flex items-center justify-center rounded hover:bg-muted text-xs" title="Insert Image URL"><ImageIcon className="h-3.5 w-3.5" /></button>
        <button type="button" onClick={() => fileInputRef.current?.click()} disabled={uploading} className="h-7 px-2 flex items-center justify-center rounded hover:bg-muted text-xs disabled:opacity-50" title="Upload Image">
          {uploading ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Upload className="h-3.5 w-3.5" />}
        </button>
        <input ref={fileInputRef} type="file" accept="image/*" className="hidden" onChange={e => { const f = e.target.files?.[0]; if (f) handleUploadImage(f); }} />
      </div>
      <div
        ref={editorRef}
        contentEditable
        suppressContentEditableWarning
        onInput={handleChange}
        onBlur={handleChange}
        dangerouslySetInnerHTML={{ __html: value }}
        className="prose prose-sm max-w-none p-3 focus:outline-none min-h-[200px]"
        style={{ minHeight }}
        data-placeholder={placeholder}
      />
    </div>
  );
}
