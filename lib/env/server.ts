import "server-only";
import { z } from "zod";

/**
 * Server-only secrets. The `server-only` import makes it a build error to
 * pull this module into a Client Component — the enforcement is at build
 * time, not just convention.
 */
const serverSchema = z.object({
  SUPABASE_SERVICE_ROLE_KEY: z
    .string()
    .min(1, "SUPABASE_SERVICE_ROLE_KEY is required"),
  ANTHROPIC_API_KEY: z.string().min(1, "ANTHROPIC_API_KEY is required"),
  N8N_WEBHOOK_SECRET: z.string().min(1, "N8N_WEBHOOK_SECRET is required"),
});

type ServerEnv = z.infer<typeof serverSchema>;

let cached: ServerEnv | null = null;

/**
 * Validated lazily on first use, per key group — only the code path that
 * actually needs Supabase/Anthropic/n8n secrets pays the cost of requiring
 * them to be set. Marketing pages using only mock data never call this.
 */
export function getServerEnv(): ServerEnv {
  if (!cached) {
    cached = serverSchema.parse({
      SUPABASE_SERVICE_ROLE_KEY: process.env.SUPABASE_SERVICE_ROLE_KEY,
      ANTHROPIC_API_KEY: process.env.ANTHROPIC_API_KEY,
      N8N_WEBHOOK_SECRET: process.env.N8N_WEBHOOK_SECRET,
    });
  }
  return cached;
}
