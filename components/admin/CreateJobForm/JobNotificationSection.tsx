import TiptapEditor from "@/components/admin/TiptapEditor";

interface JobNotificationSectionProps {
  content: string;
  onContentChange: (content: string) => void;
  onReset: () => void;
}

export default function JobNotificationSection({
  content,
  onContentChange,
  onReset,
}: JobNotificationSectionProps) {
  return (
    <div className="rounded-2xl border border-divider bg-background p-6 space-y-4">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-semibold">Job Notification Details</h2>
        <button
          className="text-xs text-primary hover:underline"
          onClick={onReset}
        >
          Reset
        </button>
      </div>

      <TiptapEditor
        content={content}
        placeholder="Start typing the job details..."
        onChange={onContentChange}
      />
    </div>
  );
}
