import { createClient } from "@supabase/supabase-js";

import { Database } from "@/types/database.types";

export function createPublicServerClient() {
  return createClient<Database>(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!,
    {
      auth: {
        persistSession: false,
      },
    },
  );
}
