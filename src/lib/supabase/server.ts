import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";

export function getSupabaseConfig() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
  const key =
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.trim() ||
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY?.trim();

  if (!url || !key) return null;

  try {
    const parsedUrl = new URL(url);
    if (parsedUrl.protocol !== "https:" && parsedUrl.hostname !== "localhost") {
      return null;
    }
    return { url: parsedUrl.toString().replace(/\/$/, ""), key };
  } catch {
    return null;
  }
}

export async function getGatewayUser() {
  const config = getSupabaseConfig();
  if (!config) return { status: "unconfigured" as const };

  const cookieStore = await cookies();
  const supabase = createServerClient(config.url, config.key, {
    cookies: {
      getAll() {
        return cookieStore.getAll();
      },
      setAll(cookiesToSet) {
        try {
          cookiesToSet.forEach(({ name, value, options }) => {
            cookieStore.set(name, value, options);
          });
        } catch {
          // Server Components cannot write cookies; the CRM and HRM proxies refresh sessions.
        }
      },
    },
  });

  const { data, error } = await supabase.auth.getUser();
  if (error) {
    console.error("Could not verify the shared Supabase session:", error.message);
    return { status: "error" as const };
  }

  return { status: "ready" as const, email: data.user?.email ?? null };
}
