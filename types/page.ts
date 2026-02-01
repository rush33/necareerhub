export type HomePageProps = {
  searchParams: Promise<{
    q?: string;
    state?: string;
    category?: string;
    qualification?: string;
  }>;
};

export type JobPageProps = {
  params: Promise<{ id: string }>;
};
