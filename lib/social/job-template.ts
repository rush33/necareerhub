import { JobDetails } from "@/types/job";

export function formatTelegramPost(job: JobDetails) {
  const url = `${process.env.NEXT_PUBLIC_SITE_URL}/jobs/${job.id}`;

  return `
<b>📢 ${job.title}</b>

🏢 <b>Posted By:</b> ${job.departmentName}
📅 <b>Last Date:</b> ${job.lastDate}

<a href="${url}">👉 View Full Details & Apply Here</a>
`.trim();
}
