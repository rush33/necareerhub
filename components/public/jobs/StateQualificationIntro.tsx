"use client";
import { Card } from "@heroui/card";
import { useState } from "react";

import {
  STATE_COPY_DATA,
  QUALIFICATION_COPY_DATA,
} from "@/lib/constants/customCopyData";

import TrustSignals from "./TrustSignals";

interface StateQualificationIntroProps {
  state: string;
  qualification: string;
}

function formatBoldText(text: string) {
  const parts = text.split("**");

  return parts.map((part, index) => {
    if (index % 2 === 1) {
      return <strong key={index}>{part}</strong>;
    }

    return part;
  });
}

export default function StateQualificationIntro({
  state,
  qualification,
}: StateQualificationIntroProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const currentYear = new Date().getFullYear();

  const normalizedStateKey = state.toLowerCase().replace(/\s+/g, "-");
  const normalizedQualKey = qualification.toLowerCase().replace(/\s+/g, "_");

  const stateCopy = STATE_COPY_DATA[normalizedStateKey];
  const qualCopy = QUALIFICATION_COPY_DATA[normalizedQualKey];

  // Default Fallbacks
  const trendingIntro = qualCopy
    ? qualCopy.introTemplate.replace(/{state}/g, state)
    : `Stay updated with the latest **${qualification} government job notifications in ${state}** released daily. Whether you are looking for roles in the **Police, Teaching (TET), Grade III/IV, or State PSUs**, our ad-free platform provides direct access to official advertisements tailored for ${qualification} candidates in ${state}.`;

  const eligibilityDesc = qualCopy
    ? qualCopy.eligibilityDesc
    : `Every listing includes detailed **eligibility criteria, age limits, and salary scales for ${qualification} holders**. Candidates preparing for competitive exams in ${state} can track online application links and download official PDF advertisements directly from this hub.`;

  const recruitmentBodies = stateCopy
    ? stateCopy.recruitmentBodies
    : [
        `${state} Public Service Commission`,
        `State Police & Home Guards Recruitment`,
        `Health, Education & Rural Development Boards`,
        `District Level Selection Committees (DLSC)`,
      ];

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
          {formatBoldText(trendingIntro)}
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
                {recruitmentBodies.map((body, index) => (
                  <li key={index} className="flex items-start gap-2">
                    <span className="text-indigo-500">•</span>
                    <span>{body}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="text-sm md:text-base font-semibold dark:text-indigo-300 text-indigo-500 mb-3 flex items-center gap-2">
                <span>📋</span> {qualification} Eligibility & Application
              </h2>
              <div className="text-xs md:text-sm leading-relaxed">
                {formatBoldText(eligibilityDesc)}
              </div>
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
    </Card>
  );
}
