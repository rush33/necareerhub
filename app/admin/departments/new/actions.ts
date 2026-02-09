"use server";

import slugify from "slugify";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

import { supabaseAdmin } from "@/utils/supabase/admin";

export async function createDepartment(formData: FormData) {
  const name = formData.get("name") as string;
  const logoFile = formData.get("logo") as File;

  if (!name) throw new Error("Department name required");
  if (!logoFile || logoFile.size === 0) {
    throw new Error("Logo required");
  }

  const slug = slugify(name, { lower: true, strict: true });

  const ext = logoFile.name.split(".").pop();
  const filePath = `${slug}.${ext}`;

  const { error: uploadError } = await supabaseAdmin.storage
    .from("necareers")
    .upload(filePath, logoFile, {
      upsert: true,
      contentType: logoFile.type,
    });

  if (uploadError) throw uploadError;

  const { data } = supabaseAdmin.storage
    .from("necareers")
    .getPublicUrl(filePath);

  const image_url = data.publicUrl;

  const { error } = await supabaseAdmin.from("departments").insert({
    name,
    slug,
    image_url,
  });

  if (error) throw error;

  revalidatePath("/admin/departments");
  redirect("/admin/departments?created=1");
}
