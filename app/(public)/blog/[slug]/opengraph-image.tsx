import { ImageResponse } from "next/og";

import { getBlogBySlug } from "@/lib/blogs/blogs";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default async function Image({ params }: { params: { slug: string } }) {
  const blog = await getBlogBySlug(params.slug);

  if (!blog) {
    return new ImageResponse(<div>Not found</div>);
  }

  return new ImageResponse(
    (
      <div
        style={{
          background: "#0f172a",
          width: "100%",
          height: "100%",
          display: "flex",
          padding: "80px",
          color: "white",
          flexDirection: "column",
          justifyContent: "center",
        }}
      >
        <div style={{ fontSize: 40, opacity: 0.7 }}>NE Career Hub</div>

        <div
          style={{
            fontSize: 72,
            fontWeight: 700,
            marginTop: 40,
            lineHeight: 1.1,
          }}
        >
          {blog.title}
        </div>

        <div style={{ marginTop: 40, fontSize: 32, opacity: 0.8 }}>
          {blog.author?.name}
        </div>
      </div>
    ),
    size,
  );
}
