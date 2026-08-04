import { z } from "zod";

/**
 * Env vars safe to reach the browser. Anything without the NEXT_PUBLIC_
 * prefix belongs in ./server.ts instead — Next.js only inlines
 * NEXT_PUBLIC_* vars into the client bundle, so this file is the one
 * honest boundary for "is this safe to ship to the browser?"
 */
const clientSchema = z.object({
  NEXT_PUBLIC_SUPABASE_URL: z
    .string()
    .url({ message: "NEXT_PUBLIC_SUPABASE_URL must be a valid URL" }),
  NEXT_PUBLIC_SUPABASE_ANON_KEY: z
    .string()
    .min(1, "NEXT_PUBLIC_SUPABASE_ANON_KEY is required"),
});

type ClientEnv = z.infer<typeof clientSchema>;

let cached: ClientEnv | null = null;

/**
 * Validated lazily (not at module import time) so pages that don't touch
 * Supabase yet — the current marketing pages — can build and run without
 * these vars being set.
 */
export function getClientEnv(): ClientEnv {
  if (!cached) {
    cached = clientSchema.parse({
      NEXT_PUBLIC_SUPABASE_URL: process.env.NEXT_PUBLIC_SUPABASE_URL,
      NEXT_PUBLIC_SUPABASE_ANON_KEY: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
    });
  }
  return cached;
}
