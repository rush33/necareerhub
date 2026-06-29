"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Card, CardBody } from "@heroui/card";
import { Button } from "@heroui/button";
import { Input } from "@heroui/input";
import { addToast } from "@heroui/toast";

import TiptapEditor from "@/components/admin/TiptapEditor";
import DropdownField from "@/components/heroui/DropdownField";
import { createBlogPost, updateBlogPost } from "@/app/admin/blogs/actions";
import { BLOG_TYPE_OPTIONS, BLOG_TYPES } from "@/lib/constants/blogTypes";

interface BlogFormProps {
  mode: "create" | "edit";
  initialData?: {
    id: string;
    title: string;
    content: string;
    slug?: string;
    type?: string;
  };
}

export default function BlogForm({ mode, initialData }: BlogFormProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [title, setTitle] = useState(initialData?.title ?? "");
  const [content, setContent] = useState(initialData?.content ?? "");
  const [blogType, setBlogType] = useState(initialData?.type ?? "");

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

    if (!blogType) {
      addToast({
        title: "Validation Error",
        description: "Please select a type for the blog post.",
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
            blogType,
            initialData.slug,
          );
          addToast({
            title: "Success",
            description: "Blog post updated successfully",
            color: "success",
          });
        } else {
          await createBlogPost(title, content, blogType);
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
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Input
                  isRequired
                  className="w-full"
                  label="Blog Title"
                  placeholder="Enter blog post title..."
                  value={title}
                  onValueChange={setTitle}
                />
              </div>
              <div className="flex flex-col gap-y-1.5">
                <span className="text-sm font-medium text-default-600">
                  Blog Type *
                </span>
                <DropdownField
                  isDisabled={isPending}
                  options={BLOG_TYPE_OPTIONS}
                  selectedLabel={
                    blogType
                      ? {
                          admit: "Admit Card",
                          scholarship: "Scholarship",
                          admission: "Admission",
                          guide: "Guides",
                        }[blogType] || "Select Type"
                      : "Select Type"
                  }
                  selectedState={blogType}
                  title="Blog Type"
                  onSelectionChange={setBlogType}
                />
              </div>
            </div>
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
