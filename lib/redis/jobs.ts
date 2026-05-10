// lib/cache/jobs.ts
import { redis } from "@/lib/redis/client";
import { JobCardProps } from "@/types/job";

const EXPIRING_JOBS_TTL = 60 * 60; // 1 hour
const DEPARTMENTS_TTL = 60 * 60 * 24; // 24 hours
const JOB_DETAIL_TTL = 60 * 60 * 24; // 24 hours

// ─── Expiring Jobs (raw DB rows, not mapped) ───────────────────────
export async function getCachedExpiringJobsRaw(): Promise<unknown[] | null> {
  return await redis.get("expiring_jobs_raw");
}

export async function setCachedExpiringJobsRaw(data: unknown[]) {
  await redis.set("expiring_jobs_raw", data, { ex: EXPIRING_JOBS_TTL });
}

export async function invalidateExpiringJobs() {
  await redis.del("expiring_jobs_raw");
}

// ─── Departments ───────────────────────────────────────────────────
export async function getCachedDepartments(): Promise<unknown[] | null> {
  return await redis.get("departments");
}

export async function setCachedDepartments(data: unknown[]) {
  await redis.set("departments", data, { ex: DEPARTMENTS_TTL });
}

export async function invalidateDepartments() {
  await redis.del("departments");
}

// ─── Job Detail ────────────────────────────────────────────────────
export async function getCachedJobDetail(
  slug: string,
): Promise<unknown | null> {
  return await redis.get(`job:${slug}`);
}

export async function setCachedJobDetail(slug: string, data: unknown) {
  await redis.set(`job:${slug}`, data, { ex: JOB_DETAIL_TTL });
}

export async function invalidateCachedJobDetail(slug: string) {
  await redis.del(`job:${slug}`);
}
