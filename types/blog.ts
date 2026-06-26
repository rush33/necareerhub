export type Blog = {
  id: string;
  title: string;
  content: string;
  createdAt?: string;
  updatedAt: string;
  type?: string | null;
  author: Author;
};

export type Author = {
  name: string | null;
  avatar: string | null;
};

export interface BlogPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export type BlogCardProps = {
  id: string;
  title: string;
  slug: string;
  createdAt?: string;
  updatedAt: string;
  type?: string | null;
  author: Author;
};
