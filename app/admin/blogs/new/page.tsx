import BlogForm from "@/components/admin/BlogForm";

export default function WriteBlogPage() {
  return (
    <div className="space-y-6">
      <BlogForm mode="create" />
    </div>
  );
}
