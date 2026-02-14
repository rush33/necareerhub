import { TelegramJob } from "@/types/job";
import { formatDate } from "@/utils/helpers";

export function formatTelegramPost(job: TelegramJob) {
  const url = `${process.env.NEXT_PUBLIC_SITE_URL}/jobs/${job.id}`;

  return `
<b>📢 ${job.title}</b>

🏢 <b>Posted By:</b> ${job.departmentName}
📅 <b>Last Date:</b> ${formatDate(job.lastDate)}

<a href="${url}">👉 View Full Details & Apply Here</a>
`.trim();
}
