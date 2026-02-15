"use client";

import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Underline from "@tiptap/extension-underline";
import TableRow from "@tiptap/extension-table-row";
import TableCell from "@tiptap/extension-table-cell";
import TableHeader from "@tiptap/extension-table-header";
import { Button, ButtonGroup } from "@heroui/button";
import { Tooltip } from "@heroui/tooltip";
import { Table } from "@tiptap/extension-table";

// --- Toolbar Icons (You can replace these with Lucide/Phosphor icons) ---
const Icons = {
  Bold: () => <span className="font-bold text-lg">B</span>,
  Italic: () => <span className="italic text-lg serif">I</span>,
  Underline: () => <span className="underline text-lg">U</span>,
  List: () => <span>• List</span>,
  Table: () => <span>Table</span>,
  Merge: () => <span className="text-xs">Merge</span>,
  AddRow: () => <span className="text-xs">+ Row</span>,
  AddCol: () => <span className="text-xs">+ Col</span>,
};

const Toolbar = ({ editor }: { editor: any }) => {
  if (!editor) return null;

  return (
    <div className="flex flex-wrap gap-2 border-b border-divider p-2 bg-default-50 rounded-t-xl sticky top-0 z-10">
      {/* Text Formatting */}
      <ButtonGroup size="sm" variant="flat">
        <Button
          isIconOnly
          color={editor.isActive("bold") ? "primary" : "default"}
          onPress={() => editor.chain().focus().toggleBold().run()}
        >
          <Icons.Bold />
        </Button>
        <Button
          isIconOnly
          color={editor.isActive("italic") ? "primary" : "default"}
          onPress={() => editor.chain().focus().toggleItalic().run()}
        >
          <Icons.Italic />
        </Button>
        <Button
          isIconOnly
          color={editor.isActive("underline") ? "primary" : "default"}
          onPress={() => editor.chain().focus().toggleUnderline().run()}
        >
          <Icons.Underline />
        </Button>
      </ButtonGroup>

      <div className="w-px h-8 bg-divider mx-1" />

      {/* Lists */}
      <Button
        color={editor.isActive("bulletList") ? "primary" : "default"}
        size="sm"
        variant={editor.isActive("bulletList") ? "solid" : "flat"}
        onPress={() => editor.chain().focus().toggleBulletList().run()}
      >
        <Icons.List />
      </Button>

      <div className="w-px h-8 bg-divider mx-1" />

      {/* Table Controls */}
      <div className="flex items-center gap-1">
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
          <Icons.Table />
        </Button>

        {/* Show these only if inside a table */}
        {editor.isActive("table") && (
          <>
            <Button
              size="sm"
              variant="light"
              onPress={() => editor.chain().focus().addColumnAfter().run()}
            >
              <Icons.AddCol />
            </Button>
            <Button
              size="sm"
              variant="light"
              onPress={() => editor.chain().focus().addRowAfter().run()}
            >
              <Icons.AddRow />
            </Button>
            <Button
              size="sm"
              variant="light"
              onPress={() => editor.chain().focus().mergeCells().run()}
            >
              <Icons.Merge />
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
      StarterKit,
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
    ],
    content: content, // Initial content
    editorProps: {
      attributes: {
        // Tailwind Typography (Prose) classes to make it look good while editing
        class:
          "prose dark:prose-invert prose-sm max-w-none focus:outline-none min-h-[150px] p-4",
      },
    },
    onUpdate: ({ editor }) => {
      onChange(editor.getHTML());
    },
  });

  return (
    <div className="rounded-xl border border-divider bg-background overflow-hidden focus-within:ring-2 focus-within:ring-primary focus-within:border-transparent transition-all">
      <Toolbar editor={editor} />
      <EditorContent editor={editor} />
    </div>
  );
}
