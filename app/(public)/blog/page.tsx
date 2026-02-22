import { Card, CardBody } from "@heroui/card";
import { Avatar } from "@heroui/avatar";
import Link from "next/link";
import Image from "next/image";

import { title } from "@/components/heroui/primitives";
import { getBlogs } from "@/lib/blogs/blogs";

export default async function BlogPage() {
  const blogs = await getBlogs();

  if (!blogs) return <div>No blogs right now.</div>;

  return (
    <div className="mx-auto max-w-4xl px-4 space-y-6">
      <h1 className={`${title()} text-center`}>Blog</h1>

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
              <CardBody className="p-5 space-y-3">
                <h2 className="text-lg md:text-xl font-semibold text-foreground leading-snug">
                  {blog.title}
                </h2>

                <div className="flex items-center gap-3">
                  <Avatar
                    ImgComponent={Image}
                    className="flex-shrink-0"
                    imgProps={{
                      width: 32,
                      height: 32,
                      sizes: "32px",
                    }}
                    name={blog.author.name ?? "Author Picture"}
                    size="sm"
                    src={blog.author.avatar || undefined}
                  />
                  <p className="text-sm text-default-600">
                    <span className="inline-block md:hidden">by:</span>
                    {"  "}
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
