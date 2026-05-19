"use client";
import { useEffect } from "react";

import { logError } from "@/lib/logger";

const AdBanner = () => {
  useEffect(() => {
    try {
      if (typeof window !== "undefined") {
        (window.adsbygoogle = window.adsbygoogle || []).push({});
      }
    } catch (err) {
      void logError(err, {
        route: "/",
        context: "google_ads",
        feature: "google_ads",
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
