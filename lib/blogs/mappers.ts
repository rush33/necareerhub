import { Blog, BlogCardProps } from "@/types/blog";

export function mapToBlog(blog: any): Blog {
  return {
    id: blog.id,
    title: blog.title,
    content: blog.content,
    updatedAt: blog.updated_at,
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
    updatedAt: blog.updated_at,
    slug: blog.slug,
    author: {
      name: blog.profiles?.name ?? null,
      avatar: blog.profiles?.avatar_url ?? null,
    },
  };
}
