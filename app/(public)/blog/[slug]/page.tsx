export const revalidate = 604800;
export const dynamicParams = true;

import { Avatar } from "@heroui/avatar";
import { Metadata } from "next";

import { getBlogBySlug, getBlogSlugs } from "@/lib/blogs/blogs";
import { BlogPageProps } from "@/types/blog";
import { formatDate } from "@/utils/helpers";
import NotFound from "@/components/public/not-found/NotFound";
import { generateExcerpt } from "@/lib/seo/seo";
import AlertsCTA from "@/components/public/jobs/AlertsCTA";
import AdBanner from "@/components/public/banner/AdBanner";

export async function generateStaticParams() {
  const slugs = await getBlogSlugs();

  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: BlogPageProps): Promise<Metadata> {
  const { slug } = await params;
  const blog = await getBlogBySlug(slug);

  if (!blog) return { title: "Blog Not Found" };

  const description = generateExcerpt(blog.content);

  const url = `${process.env.NEXT_PUBLIC_SITE_URL}/blog/${slug}`;

  return {
    title: blog.title,
    description,
    alternates: {
      canonical: `/blog/${slug}`,
    },

    openGraph: {
      title: blog.title,
      description,
      url,
      type: "article",
    },

    twitter: {
      card: "summary_large_image",
      title: blog.title,
      description,
    },
  };
}

export default async function BlogPage({ params }: BlogPageProps) {
  const { slug } = await params;
  const blog = await getBlogBySlug(slug);

  if (!blog) return <NotFound label="Blog" />;

  const contentHtml = blog.content;
  const pMatches = Array.from(contentHtml.matchAll(/<\/p>/gi));

  let topContent = contentHtml;
  let bottomContent = "";
  let showMiddleAd = false;

  if (pMatches.length >= 4) {
    const middleIndex = Math.floor(pMatches.length / 2);
    const splitPosition = pMatches[middleIndex].index + 4;

    topContent = contentHtml.substring(0, splitPosition);
    bottomContent = contentHtml.substring(splitPosition);
    showMiddleAd = true;
  }

  const proseClasses = `
    prose dark:prose-invert
    prose-p:leading-7 lg:prose-p:leading-8
    prose-p:my-5
    prose-headings:tracking-tight
    prose-h2:mt-10 prose-h2:mb-4
    prose-h3:mt-8 prose-h3:mb-3
    prose-strong:text-foreground
    prose-base sm:prose-base lg:prose-lg
    prose-a:no-underline hover:prose-a:underline
  `;

  const blogJsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: blog.title,
    description: generateExcerpt(blog.content),
    datePublished: new Date(blog.updatedAt).toISOString(),
    dateModified: new Date(blog.updatedAt).toISOString(),
    author: {
      "@type": "Person",
      name: blog.author.name,
    },
    publisher: {
      "@type": "Organization",
      name: "NE Career Hub",
      logo: {
        "@type": "ImageObject",
        url: "https://necareerhub.in/logo-512.png",
      },
    },
    mainEntityOfPage: `https://necareerhub.in/blog/${slug}`,
  };

  return (
    <>
      <script
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogJsonLd) }}
        type="application/ld+json"
      />
      <article className="md:py-10 ">
        <header className="mx-auto max-w-3xl px-4">
          <h1 className="text-2xl font-bold tracking-tight sm:text-4xl md:text-4xl">
            {blog.title}
          </h1>

          <div className="mt-6 flex items-center gap-4">
            <Avatar
              showFallback
              alt="Author Avatar"
              imgProps={{
                width: 32,
                height: 32,
                loading: "lazy",
                decoding: "async",
                className: "h-10 w-10 rounded-full object-cover",
              }}
              src={
                blog.author.avatar
                  ? `${blog.author.avatar}?width=64&quality=30`
                  : undefined
              }
            />
            <div className="flex flex-col text-left">
              <span className="font-semibold text-foreground text-sm">
                {blog.author.name}
              </span>
              <time className="text-xs text-default-500">
                Updated on {formatDate(blog?.updatedAt)}
              </time>
            </div>
          </div>

          <hr className="my-8 border-default-200" />
        </header>

        <section className="mx-auto max-w-3xl px-4 text-pretty">
          <div
            dangerouslySetInnerHTML={{ __html: topContent }}
            className={proseClasses}
          />

          {showMiddleAd && (
            <div className="my-8 min-h-[280px] w-full block overflow-hidden">
              <AdBanner key={`${slug}-middle`} />
            </div>
          )}

          {showMiddleAd && (
            <div
              dangerouslySetInnerHTML={{ __html: bottomContent }}
              className={proseClasses}
            />
          )}
        </section>
      </article>

      <div className="my-5 mx-auto max-w-3xl px-4 text-pretty">
        <AlertsCTA state="" />
      </div>

      {/* BOTTOM AD */}
      <div className="mt-5 md:mb-10 min-h-[280px] w-full block overflow-hidden">
        <AdBanner key={`${slug}-bottom`} />
      </div>
    </>
  );
}
