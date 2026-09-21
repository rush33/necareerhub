"use server";

import slugify from "slugify";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { S3Client, PutObjectCommand } from "@aws-sdk/client-s3";

import { supabaseAdmin } from "@/lib/supabase/admin";

const r2 = new S3Client({
  region: "auto",
  endpoint: `https://${process.env.CLOUDFLARE_R2_ACCOUNT_ID}.r2.cloudflarestorage.com`,
  credentials: {
    accessKeyId: process.env.CLOUDFLARE_R2_ACCESS_KEY_ID!,
    secretAccessKey: process.env.CLOUDFLARE_R2_SECRET_ACCESS_KEY!,
  },
});

export async function createDepartment(prevState: any, formData: FormData) {
  const name = formData.get("name") as string;
  const logoFile = formData.get("logo") as File;

  if (!name) throw new Error("Department name required");
  if (!logoFile || logoFile.size === 0) throw new Error("Logo required");

  const slug = slugify(name, { lower: true, strict: true });
  const ext = logoFile.name.split(".").pop();
  const filePath = `${slug}.${ext}`;

  const buffer = Buffer.from(await logoFile.arrayBuffer());

  await r2.send(
    new PutObjectCommand({
      Bucket: process.env.CLOUDFLARE_R2_BUCKET_NAME!,
      Key: filePath,
      Body: buffer,
      ContentType: logoFile.type,
      CacheControl: "public, max-age=2592000",
    }),
  );

  const image_url = `https://assets.necareerhub.in/${filePath}`;

  const { error } = await supabaseAdmin.from("departments").insert({
    name,
    slug,
    image_url,
  });

  if (error) throw error;

  revalidatePath("/admin/departments");
  redirect("/admin/departments?created=1");
}
