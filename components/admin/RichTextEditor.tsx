"use client";

import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Link from "@tiptap/extension-link";
import Image from "@tiptap/extension-image";
import CodeBlockLowlight from "@tiptap/extension-code-block-lowlight";
import { createLowlight, common } from "lowlight";

const lowlight = createLowlight(common);
import {
  FaBold,
  FaItalic,
  FaCode,
  FaQuoteRight,
  FaListUl,
  FaListOl,
  FaImage,
} from "react-icons/fa";

interface RichTextEditorProps {
  value: string;
  onChange: (value: string) => void;
}

export default function RichTextEditor({
  value,
  onChange,
}: RichTextEditorProps) {
  const editor = useEditor({
    extensions: [
      StarterKit,
      Link.configure({
        openOnClick: false,
      }),
      Image,
      CodeBlockLowlight.configure({
        lowlight,
      }),
    ],
    content: value,
    onUpdate: ({ editor }) => {
      onChange(editor.getHTML());
    },
  });

  if (!editor) {
    return null;
  }

  const addImage = () => {
    const url = window.prompt("Enter image URL:");
    if (url) {
      editor.chain().focus().setImage({ src: url }).run();
    }
  };

  return (
    <div className="border border-sage-light rounded-lg overflow-hidden">
      <div className="flex flex-wrap gap-2 p-3 border-b bg-sage-lightest/50">
        <button
          type="button"
          onClick={() => editor.chain().focus().toggleBold().run()}
          className={`p-2 rounded hover:bg-sage-light transition-colors ${
            editor.isActive("bold") ? "bg-sage text-white" : ""
          }`}
        >
          <FaBold />
        </button>

        <button
          type="button"
          onClick={() => editor.chain().focus().toggleItalic().run()}
          className={`p-2 rounded hover:bg-sage-light transition-colors ${
            editor.isActive("italic") ? "bg-sage text-white" : ""
          }`}
        >
          <FaItalic />
        </button>

        <button
          type="button"
          onClick={() => editor.chain().focus().toggleCode().run()}
          className={`p-2 rounded hover:bg-sage-light transition-colors ${
            editor.isActive("code") ? "bg-sage text-white" : ""
          }`}
        >
          <FaCode />
        </button>

        <button
          type="button"
          onClick={() => editor.chain().focus().toggleBlockquote().run()}
          className={`p-2 rounded hover:bg-sage-light transition-colors ${
            editor.isActive("blockquote") ? "bg-sage text-white" : ""
          }`}
        >
          <FaQuoteRight />
        </button>

        <button
          type="button"
          onClick={() => editor.chain().focus().toggleBulletList().run()}
          className={`p-2 rounded hover:bg-sage-light transition-colors ${
            editor.isActive("bulletList") ? "bg-sage text-white" : ""
          }`}
        >
          <FaListUl />
        </button>

        <button
          type="button"
          onClick={() => editor.chain().focus().toggleOrderedList().run()}
          className={`p-2 rounded hover:bg-sage-light transition-colors ${
            editor.isActive("orderedList") ? "bg-sage text-white" : ""
          }`}
        >
          <FaListOl />
        </button>

        <button
          type="button"
          onClick={addImage}
          className="p-2 rounded hover:bg-sage-light transition-colors"
        >
          <FaImage />
        </button>

        {[1, 2, 3].map((level) => (
          <button
            key={level}
            type="button"
            onClick={() =>
              editor
                .chain()
                .focus()
                .toggleHeading({ level: level as any })
                .run()
            }
            className={`px-3 py-2 rounded hover:bg-sage-light transition-colors ${
              editor.isActive("heading", { level }) ? "bg-sage text-white" : ""
            }`}
          >
            H{level}
          </button>
        ))}
      </div>

      <EditorContent editor={editor} className="prose max-w-none" />
    </div>
  );
}
