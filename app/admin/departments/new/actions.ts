"use server";

import slugify from "slugify";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { getCloudflareContext } from "@opennextjs/cloudflare";

import { supabaseAdmin } from "@/lib/supabase/admin";

export async function createDepartment(formData: FormData) {
  const { env } = getCloudflareContext();

  const name = formData.get("name") as string;
  const logoFile = formData.get("logo") as File;

  if (!name) throw new Error("Department name required");
  if (!logoFile || logoFile.size === 0) {
    throw new Error("Logo required");
  }

  const slug = slugify(name, {
    lower: true,
    strict: true,
  });

  const ext = logoFile.name.split(".").pop();

  const filePath = `${slug}.${ext}`;

  await env.UPLOADS_BUCKET.put(filePath, await logoFile.arrayBuffer(), {
    httpMetadata: {
      contentType: logoFile.type,
    },
  });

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
