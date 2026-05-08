"use client";
import { useEffect } from "react";
import * as Sentry from "@sentry/nextjs";

const AdBanner = () => {
  useEffect(() => {
    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch (error) {
      Sentry.captureException(error, {
        tags: {
          feature: "google ads",
        },
      });
    }
  }, []);

  return (
    <div style={{ overflow: "hidden", textAlign: "center" }}>
      <ins
        className="adsbygoogle"
        data-ad-client="ca-pub-5443883642969751"
        data-ad-format="fluid"
        data-ad-layout="in-article"
        data-ad-slot="1151129866"
        style={{ display: "block", textAlign: "center" }}
      />
    </div>
  );
};

export default AdBanner;
