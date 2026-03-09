export type Notification = {
  id: string;
  type: string;
  title: string;
  userId?: string | undefined;
  job_id?: string | undefined;
  logo_url?: string | undefined;
  message?: string | undefined;
  created_at?: string | undefined;
  is_read?: boolean | undefined;
  job?:
    | {
        title: string;
        slug: string;
        department?: { image_url: string };
      }
    | undefined;
};
