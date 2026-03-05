import { TelegramJob } from "@/types/job";
import { cleanJobTitle, formatDate } from "@/utils/helpers";

export function formatTelegramPost(job: TelegramJob) {
  const url = `${process.env.NEXT_PUBLIC_SITE_URL}/job/${job.slug}`;

  return `
🔔 ${cleanJobTitle(job.title)}
🏢 ${job.departmentName}
📍 ${job.state}
🎓 ${job.minQualification || "Check Notification"}
📅 Last Date: ${formatDate(job.lastDate)}

View Full Details & Apply Here 👇
${url}
`.trim();
}
