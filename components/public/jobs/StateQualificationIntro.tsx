"use client";
import { Card } from "@heroui/card";

import { QUALIFICATION_COPY_DATA } from "@/lib/constants/customCopyData";
import { formatBoldText } from "@/utils/helpers";

interface StateQualificationIntroProps {
  state: string;
  qualification: string;
}

export default function StateQualificationIntro({
  state,
  qualification,
}: StateQualificationIntroProps) {
  const currentYear = new Date().getFullYear();

  const normalizedQualKey = qualification.toLowerCase().replace(/\s+/g, "_");

  const qualCopy = QUALIFICATION_COPY_DATA[normalizedQualKey];

  const parsedIntro = qualCopy?.shortIntro.replace(/{state}/g, state) || "";

  return (
    <Card
      isBlurred
      className="mb-12 md:p-6 py-3 px-4 rounded-2xl dark:text-default-600 border border-default-200 bg-white/50 dark:bg-transparent md:mx-6"
      shadow="none"
    >
      <h1 className="text-lg md:text-2xl font-bold mb-2">
        {state} {qualification} Govt Jobs {currentYear} – Latest & Upcoming
        Vacancies
      </h1>
      <p>{formatBoldText(parsedIntro)}</p>

      {qualCopy.keyInsights.map((item, idx) => (
        <p key={idx}>✅ {formatBoldText(item)}</p>
      ))}
    </Card>
  );
}
