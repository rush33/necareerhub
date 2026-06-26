import { Blog, BlogCardProps } from "@/types/blog";

export function mapToBlog(blog: any): Blog {
  return {
    id: blog.id,
    title: blog.title,
    content: blog.content,
    createdAt: blog.created_at,
    updatedAt: blog.updated_at,
    type: blog.type ?? null,
    author: {
      name: blog.profiles?.name ?? null,
      avatar: blog.profiles?.avatar_url ?? null,
    },
  };
}

export function mapToBlogCard(blog: any): BlogCardProps {
  return {
    id: blog.id,
    title: blog.title,
    createdAt: blog.created_at,
    updatedAt: blog.updated_at,
    slug: blog.slug,
    type: blog.type ?? null,
    author: {
      name: blog.profiles?.name ?? null,
      avatar: blog.profiles?.avatar_url ?? null,
    },
  };
}
