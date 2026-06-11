"use client";

import { useState, useMemo } from "react";
import {
  DocumentTextIcon,
  ClockIcon,
  ArrowTopRightOnSquareIcon,
  TrashIcon,
  PencilSquareIcon,
  MagnifyingGlassIcon,
} from "@heroicons/react/24/outline";
import { Card, CardBody } from "@heroui/card";
import { Button } from "@heroui/button";
import { Input } from "@heroui/input";
import { Avatar } from "@heroui/avatar";
import {
  Modal,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalFooter,
} from "@heroui/modal";
import { addToast } from "@heroui/toast";
import { useRouter } from "next/navigation";

import { formatDate } from "@/utils/helpers";
import { deleteBlogPost } from "@/app/admin/blogs/actions";

interface BlogListProps {
  initialBlogs: any[];
}

export default function BlogList({ initialBlogs }: BlogListProps) {
  const router = useRouter();
  const [blogsList, setBlogsList] = useState<any[]>(initialBlogs);
  const [searchQuery, setSearchQuery] = useState("");

  // Deletion Modal state
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [blogToDelete, setBlogToDelete] = useState<any | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  // Stats calculation
  const totalCount = blogsList.length;
  const latestBlogDate = useMemo(() => {
    if (blogsList.length === 0) return "N/A";
    const dates = blogsList
      .map((b) => new Date(b.updated_at || b.created_at).getTime())
      .filter((t) => !isNaN(t));

    if (dates.length === 0) return "N/A";

    return formatDate(new Date(Math.max(...dates)).toISOString());
  }, [blogsList]);

  // Client search
  const filteredBlogs = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();

    if (!q) return blogsList;

    return blogsList.filter(
      (blog) =>
        blog.title.toLowerCase().includes(q) ||
        (blog.profiles?.name && blog.profiles.name.toLowerCase().includes(q)),
    );
  }, [blogsList, searchQuery]);

  // Open Delete
  const openDeleteConfirm = (blog: any) => {
    setBlogToDelete(blog);
    setIsDeleteOpen(true);
  };

  // Confirm delete
  const handleDeleteConfirm = async () => {
    if (!blogToDelete) return;

    const targetId = blogToDelete.id;

    setIsDeleting(true);

    const originalBlogs = [...blogsList];

    setBlogsList((prev) => prev.filter((b) => b.id !== targetId));
    setIsDeleteOpen(false);

    try {
      await deleteBlogPost(targetId, blogToDelete.slug);
      addToast({
        title: "Blog Deleted",
        description: `"${blogToDelete.title}" was successfully deleted.`,
        color: "success",
      });
    } catch (error: any) {
      setBlogsList(originalBlogs);
      addToast({
        title: "Error",
        description: error.message || "Failed to delete blog post.",
        color: "danger",
      });
    } finally {
      setIsDeleting(false);
      setBlogToDelete(null);
    }
  };

  return (
    <div className="space-y-8">
      {/* ── Stats Dashboard ─────────────────────────────────────────────────── */}
      <div className="grid gap-4 grid-cols-1 sm:grid-cols-2">
        <Card className="border border-divider bg-neutral-900/20 backdrop-blur-md shadow-sm">
          <CardBody className="flex flex-row items-center gap-4 p-5">
            <div className="rounded-xl bg-primary/10 p-3 text-primary">
              <DocumentTextIcon className="h-6 w-6" />
            </div>
            <div>
              <p className="text-xs text-default-400 font-medium uppercase tracking-wider">
                Total Articles
              </p>
              <h3 className="text-2xl font-bold tracking-tight mt-1">
                {totalCount}
              </h3>
            </div>
          </CardBody>
        </Card>

        <Card className="border border-divider bg-neutral-900/20 backdrop-blur-md shadow-sm">
          <CardBody className="flex flex-row items-center gap-4 p-5">
            <div className="rounded-xl bg-success/10 p-3 text-success">
              <ClockIcon className="h-6 w-6" />
            </div>
            <div>
              <p className="text-xs text-default-400 font-medium uppercase tracking-wider">
                Latest Update
              </p>
              <h3 className="text-xl font-bold tracking-tight text-success mt-1">
                {latestBlogDate}
              </h3>
            </div>
          </CardBody>
        </Card>
      </div>

      {/* ── Search & Filter Controls ────────────────────────────────────────── */}
      <div className="max-w-md">
        <Input
          isClearable
          className="w-full"
          placeholder="Search by title or author name..."
          startContent={
            <MagnifyingGlassIcon className="h-4 w-4 text-default-400 shrink-0" />
          }
          value={searchQuery}
          onClear={() => setSearchQuery("")}
          onValueChange={setSearchQuery}
        />
      </div>

      {/* ── Blogs Grid ──────────────────────────────────────────────────────── */}
      {filteredBlogs.length === 0 ? (
        <Card className="border border-divider bg-neutral-900/10 p-12 text-center">
          <CardBody className="flex flex-col items-center justify-center gap-3">
            <DocumentTextIcon className="h-12 w-12 text-default-300" />
            <p className="text-lg font-semibold text-default-600">
              No articles found
            </p>
            <p className="text-sm text-default-400">
              {searchQuery
                ? "Try refining your search query."
                : "Get started by publishing your first blog post."}
            </p>
          </CardBody>
        </Card>
      ) : (
        <div className="grid gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
          {filteredBlogs.map((blog) => {
            const formattedDate = formatDate(
              blog.updated_at || blog.created_at,
            );

            return (
              <Card
                key={blog.id}
                className="border border-divider bg-background hover:border-primary/50 transition-all duration-300 flex flex-col group relative h-full hover:-translate-y-1 shadow-sm"
              >
                <CardBody className="p-5 flex flex-col flex-1 gap-4 justify-between">
                  {/* Top: Author Info */}
                  <div className="flex items-center gap-3">
                    <Avatar
                      showFallback
                      alt={blog.profiles?.name ?? "Author Avatar"}
                      size="sm"
                      src={
                        blog.profiles?.avatar_url
                          ? `${blog.profiles.avatar_url}?width=64&quality=30`
                          : undefined
                      }
                    />
                    <div className="min-w-0">
                      <p className="text-xs text-default-600 font-semibold truncate">
                        {blog.profiles?.name ?? "Admin User"}
                      </p>
                      <p className="text-[10px] text-default-400 font-mono mt-0.5 truncate">
                        ID: {blog.id.substring(0, 8)}...
                      </p>
                    </div>
                  </div>

                  {/* Middle: Title */}
                  <div className="flex-1 mt-2">
                    <h4 className="text-base font-bold leading-snug text-foreground group-hover:text-primary transition-colors line-clamp-3">
                      {blog.title}
                    </h4>
                  </div>

                  {/* Date details */}
                  <div className="flex items-center gap-2 text-xs text-default-400 mt-2">
                    <ClockIcon className="h-4 w-4 shrink-0" />
                    <span>Updated: {formattedDate}</span>
                  </div>

                  <div className="border-t border-divider my-1" />

                  {/* Actions */}
                  <div className="flex items-center justify-between mt-1">
                    <span className="text-[10px] text-default-400 select-none truncate max-w-[120px]">
                      /{blog.slug}
                    </span>

                    <div className="flex items-center gap-1">
                      <Button
                        isIconOnly
                        size="sm"
                        title="Edit Article"
                        variant="light"
                        onPress={() =>
                          router.push(`/admin/blogs/edit/${blog.slug}`)
                        }
                      >
                        <PencilSquareIcon className="h-4 w-4 text-default-500" />
                      </Button>
                      <Button
                        isIconOnly
                        as="a"
                        href={`/blog/${blog.slug}`}
                        size="sm"
                        target="_blank"
                        title="View Public Blog"
                        variant="light"
                      >
                        <ArrowTopRightOnSquareIcon className="h-4 w-4 text-default-500" />
                      </Button>
                      <Button
                        isIconOnly
                        color="danger"
                        size="sm"
                        title="Delete Article"
                        variant="light"
                        onPress={() => openDeleteConfirm(blog)}
                      >
                        <TrashIcon className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </CardBody>
              </Card>
            );
          })}
        </div>
      )}

      {/* ── Deletion Confirmation Modal ─────────────────────────────────────── */}
      <Modal
        backdrop="blur"
        isOpen={isDeleteOpen}
        onOpenChange={setIsDeleteOpen}
      >
        <ModalContent>
          {(onClose) => (
            <>
              <ModalHeader className="flex flex-col gap-1">
                Confirm Deletion
              </ModalHeader>
              <ModalBody>
                <p className="text-sm text-default-500">
                  Are you sure you want to permanently delete the blog post{" "}
                  <strong className="text-foreground">
                    &quot;{blogToDelete?.title}&quot;
                  </strong>
                  ? This action cannot be undone and will delete it immediately
                  from the public feed.
                </p>
              </ModalBody>
              <ModalFooter>
                <Button
                  isDisabled={isDeleting}
                  variant="flat"
                  onPress={onClose}
                >
                  Cancel
                </Button>
                <Button
                  color="danger"
                  isLoading={isDeleting}
                  onPress={handleDeleteConfirm}
                >
                  Delete Article
                </Button>
              </ModalFooter>
            </>
          )}
        </ModalContent>
      </Modal>
    </div>
  );
}
