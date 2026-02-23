import { TelegramJob } from "@/types/job";
import { formatDate } from "@/utils/helpers";

export function formatTelegramPost(job: TelegramJob) {
  const url = `${process.env.NEXT_PUBLIC_SITE_URL}/job/${job.slug}`;

  return `
    🔔 New Job Alert!
    <b>📢 ${job.title}</b>

    🏢 Posted By: <b>${job.departmentName}</b>
    📅 Last Date: <b>${formatDate(job.lastDate)}</b>

    View Full Details & Apply Here 👇
    ${url}
`.trim();
}
