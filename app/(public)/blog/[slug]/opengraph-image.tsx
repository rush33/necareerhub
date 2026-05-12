import { ImageResponse } from "next/og";

import { getBlogBySlug, getBlogSlugs } from "@/lib/blogs/blogs";
import { NE_CAREERHUB_LOGO_URL } from "@/lib/constants/constants";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";
export const revalidate = 3600;

export async function generateStaticParams() {
  const slugs = await getBlogSlugs();

  return slugs.map((slug) => ({ slug }));
}

export default async function Image({ params }: { params: { slug: string } }) {
  const { slug } = await params;
  const blog = await getBlogBySlug(slug);

  if (!blog) {
    return new ImageResponse(<div>Not found</div>);
  }

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "space-between",
          background:
            "radial-gradient(ellipse at 60% 50%, #1a1a2e 0%, #0f0f1a 45%, #050508 100%)",
          fontFamily: "'Inter', system-ui, sans-serif",
          padding: "56px 80px",
          position: "relative",
        }}
      >
        {/* Vignette */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "radial-gradient(ellipse at center, transparent 35%, rgba(0,0,0,0.6) 100%)",
          }}
        />

        {/* Top: NE Career Hub brand */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 14,
            zIndex: 1,
          }}
        >
          <div
            style={{
              width: 48,
              height: 48,
              borderRadius: "50%",
              background: "#111",
              border: "2px solid #333",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              overflow: "hidden",
            }}
          >
            <img
              alt="NE Career Hub"
              src={NE_CAREERHUB_LOGO_URL}
              style={{ width: "100%", height: "100%", objectFit: "cover" }}
            />
          </div>
          <span
            style={{
              fontSize: 28,
              fontWeight: 900,
              color: "#ffffff",
              letterSpacing: "-0.01em",
            }}
          >
            NE Career Hub
          </span>
        </div>

        {/* Center: Blog title */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 1,
            flex: 1,
            padding: "0 20px",
          }}
        >
          <div
            style={{
              fontSize: blog.title.length > 60 ? 64 : 72,
              fontWeight: 900,
              lineHeight: 1.15,
              letterSpacing: "-0.03em",
              color: "#e8e8e8",
              textAlign: "center",
              maxWidth: 1000,
            }}
          >
            {blog.title}
          </div>
        </div>

        {/* Bottom: Author */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 16,
            zIndex: 1,
          }}
        >
          <div
            style={{
              width: 60,
              height: 60,
              borderRadius: "50%",
              background: "#111",
              border: "2px solid #333",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              overflow: "hidden",
            }}
          >
            {blog.author.avatar ? (
              <img
                alt={blog.author.name ?? "Image of blogger"}
                src={blog.author.avatar}
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
              />
            ) : (
              <img
                alt="NE Career Hub"
                src={NE_CAREERHUB_LOGO_URL}
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
              />
            )}
          </div>
          <span
            style={{
              fontSize: 28,
              fontWeight: 900,
              color: "#ffffff",
              letterSpacing: "-0.01em",
            }}
          >
            {blog.author.name}
          </span>
        </div>
      </div>
    ),
    size,
  );
}
