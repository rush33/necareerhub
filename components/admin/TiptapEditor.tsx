"use client";

import { useEffect } from "react";
import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Underline from "@tiptap/extension-underline";
import TableRow from "@tiptap/extension-table-row";
import TableCell from "@tiptap/extension-table-cell";
import TableHeader from "@tiptap/extension-table-header";
import { Button, ButtonGroup } from "@heroui/button";
import { Tooltip } from "@heroui/tooltip";
import { Table } from "@tiptap/extension-table";
import Link from "@tiptap/extension-link";
import Typography from "@tiptap/extension-typography";
import { Markdown } from "tiptap-markdown";
import { DOMParser } from "@tiptap/pm/model";
import {
  LuBold,
  LuItalic,
  LuUnderline,
  LuList,
  LuListOrdered,
  LuTable,
  LuLink,
  LuUnlink,
  LuUndo2,
  LuRedo2,
  LuHeading2,
  LuHeading3,
} from "react-icons/lu";

const Toolbar = ({ editor }: { editor: any }) => {
  if (!editor) return null;

  const setLink = () => {
    const previousUrl = editor.getAttributes("link").href;
    const url = window.prompt("Enter Link URL", previousUrl);

    if (url === null) {
      return; // cancelled
    }

    if (url === "") {
      editor.chain().focus().extendMarkRange("link").unsetLink().run();

      return;
    }

    editor.chain().focus().extendMarkRange("link").setLink({ href: url }).run();
  };

  return (
    <div className="flex flex-wrap gap-2 border-b border-divider p-2 bg-default-50 rounded-t-xl sticky top-0 z-10">
      {/* Undo/Redo */}
      <ButtonGroup size="sm" variant="flat">
        <Tooltip content="Undo">
          <Button
            isIconOnly
            isDisabled={!editor.can().undo()}
            onPress={() => editor.chain().focus().undo().run()}
          >
            <LuUndo2 size={16} />
          </Button>
        </Tooltip>
        <Tooltip content="Redo">
          <Button
            isIconOnly
            isDisabled={!editor.can().redo()}
            onPress={() => editor.chain().focus().redo().run()}
          >
            <LuRedo2 size={16} />
          </Button>
        </Tooltip>
      </ButtonGroup>

      <div className="w-px h-8 bg-divider mx-1" />

      {/* Text Formatting */}
      <ButtonGroup size="sm" variant="flat">
        <Tooltip content="Bold">
          <Button
            isIconOnly
            color={editor.isActive("bold") ? "primary" : "default"}
            onPress={() => editor.chain().focus().toggleBold().run()}
          >
            <LuBold size={16} />
          </Button>
        </Tooltip>
        <Tooltip content="Italic">
          <Button
            isIconOnly
            color={editor.isActive("italic") ? "primary" : "default"}
            onPress={() => editor.chain().focus().toggleItalic().run()}
          >
            <LuItalic size={16} />
          </Button>
        </Tooltip>
        <Tooltip content="Underline">
          <Button
            isIconOnly
            color={editor.isActive("underline") ? "primary" : "default"}
            onPress={() => editor.chain().focus().toggleUnderline().run()}
          >
            <LuUnderline size={16} />
          </Button>
        </Tooltip>
      </ButtonGroup>

      <div className="w-px h-8 bg-divider mx-1" />

      {/* Headings */}
      <ButtonGroup size="sm" variant="flat">
        <Tooltip content="Heading 2">
          <Button
            isIconOnly
            color={
              editor.isActive("heading", { level: 2 }) ? "primary" : "default"
            }
            onPress={() =>
              editor.chain().focus().toggleHeading({ level: 2 }).run()
            }
          >
            <LuHeading2 size={16} />
          </Button>
        </Tooltip>
        <Tooltip content="Heading 3">
          <Button
            isIconOnly
            color={
              editor.isActive("heading", { level: 3 }) ? "primary" : "default"
            }
            onPress={() =>
              editor.chain().focus().toggleHeading({ level: 3 }).run()
            }
          >
            <LuHeading3 size={16} />
          </Button>
        </Tooltip>
      </ButtonGroup>

      <div className="w-px h-8 bg-divider mx-1" />

      {/* Lists */}
      <ButtonGroup size="sm" variant="flat">
        <Tooltip content="Bullet List">
          <Button
            isIconOnly
            color={editor.isActive("bulletList") ? "primary" : "default"}
            onPress={() => editor.chain().focus().toggleBulletList().run()}
          >
            <LuList size={16} />
          </Button>
        </Tooltip>
        <Tooltip content="Ordered List">
          <Button
            isIconOnly
            color={editor.isActive("orderedList") ? "primary" : "default"}
            onPress={() => editor.chain().focus().toggleOrderedList().run()}
          >
            <LuListOrdered size={16} />
          </Button>
        </Tooltip>
      </ButtonGroup>

      <div className="w-px h-8 bg-divider mx-1" />

      {/* Links */}
      <ButtonGroup size="sm" variant="flat">
        <Tooltip content="Insert Link">
          <Button
            isIconOnly
            color={editor.isActive("link") ? "primary" : "default"}
            onPress={setLink}
          >
            <LuLink size={16} />
          </Button>
        </Tooltip>
        {editor.isActive("link") && (
          <Tooltip content="Remove Link">
            <Button
              isIconOnly
              color="danger"
              onPress={() => editor.chain().focus().unsetLink().run()}
            >
              <LuUnlink size={16} />
            </Button>
          </Tooltip>
        )}
      </ButtonGroup>

      <div className="w-px h-8 bg-divider mx-1" />

      {/* Table Controls */}
      <div className="flex items-center gap-1">
        <Tooltip content="Insert Table">
          <Button
            size="sm"
            variant="flat"
            onPress={() =>
              editor
                .chain()
                .focus()
                .insertTable({ rows: 3, cols: 3, withHeaderRow: true })
                .run()
            }
          >
            <LuTable className="mr-1" size={16} /> Table
          </Button>
        </Tooltip>

        {/* Show these only if inside a table */}
        {editor.isActive("table") && (
          <>
            <Button
              size="sm"
              variant="light"
              onPress={() => editor.chain().focus().addColumnAfter().run()}
            >
              <span className="text-xs">+ Col</span>
            </Button>
            <Button
              size="sm"
              variant="light"
              onPress={() => editor.chain().focus().addRowAfter().run()}
            >
              <span className="text-xs">+ Row</span>
            </Button>
            <Button
              size="sm"
              variant="light"
              onPress={() => editor.chain().focus().mergeCells().run()}
            >
              <span className="text-xs">Merge</span>
            </Button>
            <Tooltip content="Delete Table">
              <Button
                color="danger"
                size="sm"
                variant="light"
                onPress={() => editor.chain().focus().deleteTable().run()}
              >
                ✕
              </Button>
            </Tooltip>
          </>
        )}
      </div>
    </div>
  );
};

interface TiptapEditorProps {
  content: string;
  onChange: (html: string) => void;
  placeholder?: string;
}

export default function TiptapEditor({ content, onChange }: TiptapEditorProps) {
  const editor = useEditor({
    immediatelyRender: false,
    extensions: [
      StarterKit.configure({
        // StarterKit includes heading, bulletList, orderedList, blockquote, horizontalRule, history
      }),
      // --- The Magic: Styling Tables for Tailwind ---
      Table.configure({
        resizable: true,
        HTMLAttributes: {
          class: "w-full border-collapse border border-divider my-4",
        },
      }),
      Underline,
      TableRow,
      TableHeader.configure({
        HTMLAttributes: {
          class: "bg-default-100 border border-divider p-2 font-bold text-left",
        },
      }),
      TableCell.configure({
        HTMLAttributes: {
          class: "border border-divider p-2 relative",
        },
      }),
      Link.configure({
        openOnClick: false,
        autolink: true,
      }),
      Typography,
      Markdown.configure({
        html: false,
        transformPastedText: true,
        transformCopiedText: false,
      }),
    ],
    content: "", // Start empty to prevent Markdown extension from parsing initial HTML as markdown
    editorProps: {
      attributes: {
        // Tailwind Typography (Prose) classes to make it look good while editing
        class:
          "prose dark:prose-invert prose-sm max-w-none focus:outline-none min-h-[400px] p-4",
      },
      transformPastedText(text) {
        // Ensure every table always has a blank line after its last row before the next block
        return text.replace(/(\|[^\n]+\|)\n(?!\|)/g, "$1\n\n");
      },
    },
    onUpdate: ({ editor }) => {
      onChange(editor.getHTML());
    },
  });

  // Keep editor content in sync with the `content` prop, bypassing markdown parsing by converting to ProseMirror Nodes first
  useEffect(() => {
    if (!editor || editor.isDestroyed) return;

    const currentHTML = editor.getHTML();
    const targetHTML = content || "";

    if (currentHTML !== targetHTML) {
      const dom = document.createElement("div");

      dom.innerHTML = targetHTML;
      const doc = DOMParser.fromSchema(editor.schema).parse(dom);

      editor.commands.setContent(doc.toJSON(), { emitUpdate: false });
    }
  }, [content, editor]);

  return (
    <div className="rounded-xl border border-divider bg-background overflow-hidden focus-within:ring-2 focus-within:ring-primary focus-within:border-transparent transition-all">
      <Toolbar editor={editor} />
      <EditorContent editor={editor} />
    </div>
  );
}
