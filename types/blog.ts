export type Blog = {
  id: string;
  title: string;
  content: string;
  updatedAt: string;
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
  updatedAt: string;
  author: Author;
};
