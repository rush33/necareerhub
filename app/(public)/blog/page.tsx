export const revalidate = 604800;

import { Card, CardBody } from "@heroui/card";
import { Avatar } from "@heroui/avatar";
import Link from "next/link";

import { title } from "@/components/heroui/primitives";
import { getBlogs } from "@/lib/blogs/blogs";

export default async function BlogPage() {
  const blogs = await getBlogs();

  if (!blogs) return <div>No blogs right now.</div>;

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <h1 className={`${title()} text-center`}>Blog</h1>
      <p className="text-default-500 text-sm px-2 md:pt-3 md:text-base">
        Articles, updates, and tips on government job notifications.
      </p>

      <div className="grid gap-4 mt-6 md:mt-10">
        {blogs.map((blog) => (
          <Link key={blog.id} href={`/blog/${blog.slug}`}>
            <Card
              isBlurred
              isPressable
              className="
                transition-all duration-200
                hover:scale-[1.01]
                hover:shadow-lg
                border border-default-200
                bg-background/60 backdrop-blur-md
              "
              shadow="none"
            >
              <CardBody className="p-5 space-y-1">
                <h2 className="text-lg md:text-xl font-semibold text-foreground leading-snug">
                  {blog.title}
                </h2>

                <div className="flex items-center gap-2 mt-1">
                  <Avatar
                    showFallback
                    alt="Author Avatar"
                    className="h-6 w-6 text-tiny"
                    imgProps={{
                      loading: "lazy",
                      decoding: "async",
                    }}
                    src={
                      blog.author.avatar
                        ? `${blog.author.avatar}?width=64&quality=30`
                        : undefined
                    }
                  />
                  <p className="text-xs md:text-sm text-default-600">
                    {blog.author.name}
                  </p>
                </div>
              </CardBody>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
