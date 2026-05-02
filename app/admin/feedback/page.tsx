import { createServerSupabaseClient } from "@/lib/supabase/server";

type FeedbackRow = {
  id: string;
  user_id: string | null;
  name: string | null;
  email: string | null;
  message: string;
  source: string | null;
  page_path: string | null;
  created_at: string;
};

export default async function AdminFeedbackPage() {
  const supabase = await createServerSupabaseClient();
  const { data, error } = await (supabase.from as any)("feedback_submissions")
    .select("id,user_id,name,email,message,source,page_path,created_at")
    .order("created_at", { ascending: false });

  const feedbacks: FeedbackRow[] = data ?? [];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-4xl font-bold tracking-tight">User Feedback</h1>
        <p className="text-default-500 mt-2">
          Latest submissions from the feedback page.
        </p>
      </div>

      {error ? (
        <div className="rounded-lg border border-danger/30 bg-danger/10 p-4 text-danger">
          Could not load feedback right now.
        </div>
      ) : null}

      {!error && feedbacks.length === 0 ? (
        <div className="rounded-lg border border-divider p-6 text-default-500">
          No feedback has been submitted yet.
        </div>
      ) : null}

      <div className="space-y-4">
        {feedbacks.map((item) => (
          <article
            key={item.id}
            className="rounded-xl border border-divider bg-content1/70 p-5 space-y-3"
          >
            <div className="flex flex-wrap items-center gap-2 text-xs text-default-500">
              <span>{new Date(item.created_at).toLocaleString()}</span>
              <span>•</span>
              <span>{item.source ?? "unknown"}</span>
              <span>•</span>
              <span>{item.page_path ?? "-"}</span>
            </div>

            <p className="text-foreground whitespace-pre-wrap">
              {item.message}
            </p>

            <div className="text-xs text-default-500 flex flex-wrap gap-3">
              <span>Name: {item.name || "-"}</span>
              <span>Email: {item.email || "-"}</span>
              <span>User ID: {item.user_id || "-"}</span>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
