"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Card, CardBody } from "@heroui/card";
import { Button } from "@heroui/button";
import { Input } from "@heroui/input";
import { addToast } from "@heroui/toast";

import TiptapEditor from "@/components/admin/TiptapEditor";
import { createBlogPost, updateBlogPost } from "@/app/admin/blogs/actions";

interface BlogFormProps {
  mode: "create" | "edit";
  initialData?: {
    id: string;
    title: string;
    content: string;
    slug?: string;
  };
}

export default function BlogForm({ mode, initialData }: BlogFormProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [title, setTitle] = useState(initialData?.title ?? "");
  const [content, setContent] = useState(initialData?.content ?? "");

  const isEdit = mode === "edit";

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!title.trim()) {
      addToast({
        title: "Validation Error",
        description: "Please enter a title for the blog post.",
        color: "danger",
      });

      return;
    }

    if (!content.trim() || content === "<p></p>") {
      addToast({
        title: "Validation Error",
        description: "Please write some content for the blog post.",
        color: "danger",
      });

      return;
    }

    startTransition(async () => {
      try {
        if (isEdit && initialData?.id) {
          await updateBlogPost(
            initialData.id,
            title,
            content,
            initialData.slug,
          );
          addToast({
            title: "Success",
            description: "Blog post updated successfully",
            color: "success",
          });
        } else {
          await createBlogPost(title, content);
          addToast({
            title: "Success",
            description: "Blog post created successfully",
            color: "success",
          });
        }
        router.push("/admin/blogs");
      } catch (error: any) {
        addToast({
          title: "Error",
          description: error.message || "Failed to save blog post.",
          color: "danger",
        });
      }
    });
  };

  return (
    <form className="space-y-6 max-w-4xl mx-auto" onSubmit={handleSubmit}>
      <Card className="border border-divider bg-background shadow-sm">
        <CardBody className="p-6 space-y-6">
          <div>
            <h2 className="text-xl font-bold tracking-tight mb-4">
              {isEdit ? "Edit Blog Post" : "Write a New Blog Post"}
            </h2>
            <Input
              isRequired
              className="w-full"
              label="Blog Title"
              placeholder="Enter blog post title..."
              value={title}
              onValueChange={setTitle}
            />
          </div>

          <div className="space-y-2">
            <span className="text-sm font-medium text-default-600 block">
              Content
            </span>
            <TiptapEditor content={content} onChange={setContent} />
          </div>

          <div className="flex items-center justify-end gap-3 pt-2">
            <Button
              isDisabled={isPending}
              variant="flat"
              onPress={() => router.push("/admin/blogs")}
            >
              Cancel
            </Button>
            <Button color="primary" isLoading={isPending} type="submit">
              {isEdit ? "Save Changes" : "Publish Post"}
            </Button>
          </div>
        </CardBody>
      </Card>
    </form>
  );
}
