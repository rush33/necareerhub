export type PageProps = {
  searchParams: Promise<{
    q?: string;
    state?: string;
    category?: string;
    qualification?: string;
  }>;
};
