import { ImageResponse } from "next/og";

import { getJobForOG } from "@/lib/jobs/saveJob.client";
import { NE_CAREERHUB_LOGO_URL } from "@/lib/constants/constants";
import { cleanJobTitle, formatDate } from "@/utils/helpers";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default async function Image({ params }: { params: { slug: string } }) {
  const { slug } = await params;
  const job = await getJobForOG(slug);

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
          background:
            "radial-gradient(ellipse at 60% 40%, #1a1a2e 0%, #0f0f1a 40%, #050508 100%)",
          color: "white",
          fontFamily: "'Inter', system-ui, sans-serif",
          padding: "60px",
          textAlign: "center",
          gap: "28px",
          position: "relative",
        }}
      >
        {/* Vignette overlay */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "radial-gradient(ellipse at center, transparent 40%, rgba(0,0,0,0.55) 100%)",
          }}
        />

        {/* Department logo in red circle */}
        {job.department_logo ? (
          <div
            style={{
              width: 108,
              height: 108,
              borderRadius: "50%",
              background: "#c0001a",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              overflow: "hidden",
              flexShrink: 0,
              boxShadow: "0 4px 32px rgba(192,0,26,0.45)",
            }}
          >
            {/* eslint-disable @next/next/no-img-element */}
            <img
              alt={job.title}
              src={job.department_logo}
              style={{
                width: "68%",
                height: "68%",
                objectFit: "contain",
              }}
            />
          </div>
        ) : null}

        {/* Job Title */}
        <div
          style={{
            fontSize: 72,
            fontWeight: 900,
            lineHeight: 1.05,
            letterSpacing: "-0.02em",
            color: "#ffffff",
            maxWidth: 960,
          }}
        >
          {cleanJobTitle(job.title)}
        </div>

        {/* Last Date */}
        {job.last_date ? (
          <div
            style={{
              fontSize: 44,
              fontWeight: 900,
              letterSpacing: "-0.01em",
              color: "#e63946",
              // Added display flex just to be completely safe with Satori
              display: "flex",
            }}
          >
            {/* ✅ Wrapped in backticks to create a single text node */}
            {`Last Date: ${formatDate(job.last_date)}`}
          </div>
        ) : null}

        {/* NE Career Hub branding */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 14,
            marginTop: 10,
          }}
        >
          <div
            style={{
              width: 44,
              height: 44,
              borderRadius: "50%",
              background: "#1a1a1a",
              border: "2px solid #333",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 22,
            }}
          >
            {/* eslint-disable @next/next/no-img-element */}
            <img
              alt="NE Career Hub"
              src={NE_CAREERHUB_LOGO_URL}
              style={{ width: "100%", height: "100%", objectFit: "cover" }}
            />
          </div>
          <span
            style={{
              fontSize: 22,
              fontWeight: 900,
              color: "#d0d0d0",
              letterSpacing: "0.01em",
            }}
          >
            NE Career Hub
          </span>
        </div>
      </div>
    ),
    size,
  );
}
