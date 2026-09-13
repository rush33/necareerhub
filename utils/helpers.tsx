import { QUALIFICATIONS } from "@/lib/constants/qualifications";
import { stateCityMap, STATES } from "@/lib/constants/states";
import { LabelValueOptions } from "@/types/inputfields";
import { JobSearchParams, StateKey } from "@/types/job";

export function formatDate(dateString: string): string {
  return new Date(dateString)
    .toLocaleString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      timeZone: "Asia/Kolkata",
    })
    .replace(/(\d{2} \w{3}) (\d{4}),/, "$1, $2,");
}

export function formatDateWithTime(dateString: string): string {
  return new Date(dateString)
    .toLocaleString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
      timeZone: "Asia/Kolkata",
    })
    .replace(/(\d{2} \w{3}) (\d{4}),/, "$1 $2 at");
}

export function getDefaultDateTime() {
  const now = new Date();

  now.setHours(23, 59, 0, 0);

  return now.toISOString().slice(0, 16);
}

export function timeAgo(dateString: string): string {
  const now = new Date();
  const past = new Date(dateString);

  const diffInMs = now.getTime() - past.getTime();
  const diffInSeconds = Math.floor(diffInMs / 1000);
  const diffInMinutes = Math.floor(diffInSeconds / 60);
  const diffInHours = Math.floor(diffInMinutes / 60);
  const diffInDays = Math.floor(diffInHours / 24);

  if (diffInDays > 0) {
    return `${diffInDays} day${diffInDays > 1 ? "s" : ""} ago`;
  }

  if (diffInHours > 0) {
    return `${diffInHours} hour${diffInHours > 1 ? "s" : ""} ago`;
  }

  if (diffInMinutes > 0) {
    return `${diffInMinutes} minute${diffInMinutes > 1 ? "s" : ""} ago`;
  }

  return "Just now";
}

export const normalizeUrl = (value: unknown) => {
  if (typeof value !== "string") return value;
  if (!value) return value;

  // already has protocol
  if (/^https?:\/\//i.test(value)) {
    return value;
  }

  return `https://${value}`;
};

export const getLabelFromValue = (options: LabelValueOptions, value?: string) =>
  options.find((o) => o.value === value)?.label ?? value;

export const parseJsonSafe = (value: FormDataEntryValue | null) => {
  if (!value || typeof value !== "string") return undefined;
  try {
    return JSON.parse(value);
  } catch {
    return undefined;
  }
};

export function cleanJobTitle(title: string): string {
  return title.replace(/\|\s*apply online\s*$/i, "").trim();
}

export function mapQualificationToGoogleEnum(
  qualificationValue: string,
): string | undefined {
  switch (qualificationValue) {
    case "8th_pass":
    case "10th_pass":
    case "12th_pass":
    case "iti":
      return "high school";

    case "diploma":
      return "associate degree";

    case "graduate":
    case "engineering":
    case "medical":
      return "bachelor degree";

    case "post_graduate":
      return "postgraduate degree";

    case "all":
    default:
      return undefined;
  }
}

export function getStateName(slug: string) {
  return STATES.find((s) => s.slug === slug)?.name;
}

export function getStateNameFromId(id: number): string {
  return STATES.find((s) => s.id === id)?.name ?? "";
}

export function getStateIdFromSlug(slug: string) {
  return STATES.find((s) => s.slug === slug)?.id;
}

export const getLocations = (state: StateKey | "all") => {
  if (state === "all") {
    return Object.values(stateCityMap).flat();
  }

  return stateCityMap[state] || [];
};

export function hasActiveFilters(params: JobSearchParams): boolean {
  return Boolean(
    params.q ||
      params.category ||
      params.qualification ||
      (params.state && params.state !== "all"),
  );
}

export const getOptimizedImage = (url?: string, width = 80) => {
  if (!url) return undefined;

  return `${url}?width=${width}&resize=contain&quality=40`;
};

export const getDaysLeft = (date: string | Date) => {
  const target = new Date(date);
  const now = new Date();

  target.setHours(0, 0, 0, 0);
  now.setHours(0, 0, 0, 0);

  const diffTime = target.getTime() - now.getTime();
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

  return diffDays;
};

export const getDaysLeftLabel = (date: string | Date) => {
  const days = getDaysLeft(date);

  if (days < 0) return "Expired";
  if (days === 0) return "Job expires today ⌛";
  if (days === 1) return "1 day left ⌛";
  if (days === 2) return "2 days left ⌛";

  return `${days} days left ⏱️`;
};

export const getQualificationRank = (selectedValue: string) => {
  const qualificationMatch = QUALIFICATIONS.find(
    (q) => q.value === selectedValue,
  );

  return qualificationMatch ? qualificationMatch.rank : 999;
};

export const formatINR = (amount?: number | null): string => {
  if (amount == null) return "";

  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
};

export function formatBoldText(text: string) {
  const parts = text.split("**");

  return parts.map((part, index) =>
    index % 2 === 1 ? <strong key={index}>{part}</strong> : part,
  );
}

export function normalizeString(str: string): string {
  if (!str) return "";

  return str.toLowerCase().replace(/[.\s\-_/\\,()]+/g, "");
}
