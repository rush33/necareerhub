import React from "react";
import { Card } from "@heroui/card";

import { STATE_COPY_DATA } from "@/lib/constants/customCopyData";
import { formatBoldText } from "@/utils/helpers";

const StateJobsInsights = ({ state }: { state: string }) => {
  const normalizedStateKey = state.toLowerCase().replace(/\s+/g, "-");

  const stateCopy = STATE_COPY_DATA[normalizedStateKey] || {
    trendingIntro: `Stay updated with the latest **${state} government job notifications** released daily. Whether you are looking for roles in the **Police, Teaching (TET), Grade III/IV, or State PSUs**, our ad-free platform provides direct access to official advertisements for both freshers and experienced graduates in ${state}.`,
    upcomingJobs: `**Upcoming Recruitments:** Scheduled drives in ${state} include various departmental openings, administrative posts, and police recruitment notifications.`,
    recruitmentBodies: [
      `${state} Public Service Commission`,
      `State Police & Home Guards Recruitment`,
      `Health, Education & Rural Development Boards`,
      `District Level Selection Committees (DLSC)`,
    ],
  };

  return (
    <Card
      isBlurred
      className="mb-12 md:p-6 py-3 px-4 rounded-2xl dark:text-default-600 border border-default-200 bg-white/50 dark:bg-transparent md:mx-6"
      shadow="none"
    >
      <h1 className="text-lg md:text-2xl font-bold mb-2">
        {state} Jobs Insight 💡
      </h1>
      <p className="text-xs md:text-base text-default-600 leading-relaxed">
        {formatBoldText(stateCopy.trendingIntro)}
      </p>
      {stateCopy.upcomingJobs && (
        <p className="text-xs md:text-base text-default-600 leading-relaxed mt-3">
          {formatBoldText(stateCopy.upcomingJobs)}
        </p>
      )}
    </Card>
  );
};

export default StateJobsInsights;
