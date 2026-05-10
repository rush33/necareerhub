// lib/redis/client.ts
import { Redis } from "@upstash/redis";

export const redis = Redis.fromEnv();
