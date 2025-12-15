"use client";
import { useEditor, EditorContent } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import TextStyle from '@tiptap/extension-text-style';
import Color from '@tiptap/extension-color';

export default function MyEditor() {
  const editor = useEditor({
    extensions: [
      StarterKit,
      TextStyle,
      Color,
    ],
    content: '<p>여기에 글을 써보세요...</p>',
  });

  return (
    <div>
      <button onClick={() => editor?.chain().focus().toggleBold().run()}>Bold</button>
      <button onClick={() => editor?.chain().focus().setColor('#f00').run()}>Red</button>
      <EditorContent editor={editor} />
    </div>
  );
}
