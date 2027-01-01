"use client";

import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Image from "@tiptap/extension-image";

export function MemoEditor() {
  const editor = useEditor({
    extensions: [StarterKit, Image],
    immediatelyRender: false,
    content: "<p>Mulai menulis memo...</p>",
  });

  return (
    <div>
      <div className="flex gap-2">
        <button
          type="button"
          onClick={() => editor?.chain().focus().toggleBold().run()}
        >
          <b>B</b>
        </button>

        <button
          type="button"
          onClick={() => editor?.chain().focus().toggleItalic().run()}
        >
          <i>I</i>
        </button>
      </div>

      <EditorContent editor={editor} />
    </div>
  );
}
