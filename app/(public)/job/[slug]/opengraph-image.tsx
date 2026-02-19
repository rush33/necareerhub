import { ImageResponse } from "next/og";

import { getJobForOG } from "@/lib/jobs/saveJob.client";

export const runtime = "nodejs";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default async function Image({ params }: { params: { id: string } }) {
  const job = await getJobForOG(params.id);

  if (!job) {
    return new ImageResponse(<div>Not found</div>, size);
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
          justifyContent: "center",
          background: "#0f172a",
          color: "white",
          fontFamily: "system-ui, sans-serif",
          padding: "60px",
          textAlign: "center",
        }}
      >
        {/* Brand */}
        <div
          style={{
            fontSize: 38,
            letterSpacing: 1,
            opacity: 0.9,
            marginBottom: 50,
          }}
        >
          NE Career Hub
        </div>

        {/* Title */}
        <div
          style={{
            fontSize: 68,
            fontWeight: 700,
            lineHeight: 1.2,
            maxWidth: 900,
            marginBottom: 60,
          }}
        >
          {job.title}
        </div>

        {/* Logo */}
        {job.department_logo ? (
          /* eslint-disable @next/next/no-img-element */
          <img
            alt={job.title}
            height={180}
            src={job.department_logo}
            style={{
              objectFit: "contain",
              background: "white",
              borderRadius: 20,
              padding: 18,
            }}
            width={180}
          />
        ) : (
          <div
            style={{
              fontSize: 32,
              opacity: 0.6,
            }}
          >
            Official Notification
          </div>
        )}
      </div>
    ),
    size,
  );
}
