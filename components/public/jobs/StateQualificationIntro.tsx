"use client";
import { Card } from "@heroui/card";
import { useState } from "react";

import TrustSignals from "./TrustSignals";

interface StateQualificationIntroProps {
  state: string;
  qualification: string;
}

export default function StateQualificationIntro({
  state,
  qualification,
}: StateQualificationIntroProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const currentYear = new Date().getFullYear();

  return (
    <Card
      isBlurred
      className="mb-12 md:p-6 py-3 px-4 rounded-2xl dark:text-default-600 border border-default-200 bg-white/50 dark:bg-transparent md:mx-6"
      shadow="none"
    >
      <h1 className="text-lg md:text-2xl font-bold mb-2">
        {state} {qualification} Govt Jobs {currentYear} – Latest Vacancies &
        Notifications
      </h1>
      <TrustSignals />
      <div className="relative">
        {/* Paragraph: 
          - Clamped to 3 lines universally unless expanded.
        */}
        <p
          className={`text-xs text-default-600 md:text-sm leading-relaxed ${
            isExpanded ? "line-clamp-none" : "line-clamp-3"
          }`}
        >
          Stay updated with the latest{" "}
          <strong>
            {qualification} government job notifications in {state}
          </strong>{" "}
          released daily. Whether you are looking for roles in the{" "}
          <strong>Police, Teaching (TET), Grade III/IV, or State PSUs</strong>,
          our ad-free platform provides direct access to official advertisements
          tailored for {qualification} candidates in {state}.
        </p>

        {/* Details Grid: 
          - Hidden universally unless expanded.
        */}
        <div className={`${isExpanded ? "block" : "hidden"} mt-4`}>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h2 className="text-sm md:text-base font-semibold dark:text-indigo-300 text-indigo-500 mb-3 flex items-center gap-2">
                <span>📍</span> Key Recruitment Bodies in {state}
              </h2>
              <ul className="text-xs md:text-sm space-y-2">
                <li className="flex items-start gap-2">
                  <span className="text-indigo-500">•</span>
                  <span>{state} Public Service Commission</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-indigo-500">•</span>
                  <span>State Police & Home Guards Recruitment</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-indigo-500">•</span>
                  <span>Health, Education & Rural Development Boards</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-indigo-500">•</span>
                  <span>District Level Selection Committees (DLSC)</span>
                </li>
              </ul>
            </div>

            <div>
              <h2 className="text-sm md:text-base font-semibold dark:text-indigo-300 text-indigo-500 mb-3 flex items-center gap-2">
                <span>📋</span> {qualification} Eligibility & Application
              </h2>
              <p className="text-xs md:text-sm">
                Every listing includes detailed{" "}
                <strong>
                  eligibility criteria, age limits, and salary scales for{" "}
                  {qualification} holders
                </strong>
                . Candidates preparing for competitive exams in {state} can
                track online application links and download official PDF
                advertisements directly from this hub.
              </p>
            </div>
          </div>
        </div>

        {/* Toggle Button: Visible on ALL screens */}
        <button
          className="text-indigo-500 font-semibold text-xs mt-3 focus:outline-none flex items-center gap-1 hover:text-indigo-600 transition-colors mx-auto cursor-pointer"
          onClick={() => setIsExpanded(!isExpanded)}
        >
          {isExpanded ? "View Less ↑" : "View More ↓"}
        </button>
      </div>

      {/* Hidden for users but read by crawlers for extra context */}
      <div className="sr-only">
        Latest {state} {qualification} careers, {state} recruitment news for{" "}
        {qualification} graduates, and government employment news for Northeast
        India.
      </div>
    </Card>
  );
}
