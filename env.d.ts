declare global {
  interface CloudflareEnv {
    UPLOADS_BUCKET: R2Bucket;
  }
}

export {};
