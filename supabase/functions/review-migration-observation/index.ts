import { createClient } from "npm:@supabase/supabase-js@2";

const cors = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, apikey, content-type, x-client-info",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Content-Type": "application/json",
};

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors });
  if (req.method !== "POST") return new Response(JSON.stringify({ error: "Method not allowed" }), { status: 405, headers: cors });
  try {
    const auth = req.headers.get("Authorization");
    if (!auth?.startsWith("Bearer ")) return new Response(JSON.stringify({ error: "Authentication required" }), { status: 401, headers: cors });

    const url = Deno.env.get("SUPABASE_URL");
    const keysRaw = Deno.env.get("SUPABASE_PUBLISHABLE_KEYS");
    if (!url || !keysRaw) throw new Error("Supabase public environment is not configured");
    const key = JSON.parse(keysRaw).default;
    if (!key) throw new Error("Default publishable key is unavailable");

    const supabase = createClient(url, key, {
      global: { headers: { Authorization: auth } },
      auth: { persistSession: false, autoRefreshToken: false },
    });
    const token = auth.slice("Bearer ".length);
    const { data: userData, error: userError } = await supabase.auth.getUser(token);
    if (userError || !userData.user) return new Response(JSON.stringify({ error: "Invalid or expired session" }), { status: 401, headers: cors });

    const body = await req.json();
    const id = String(body.id ?? "");
    const status = String(body.verification_status ?? "");
    const reviewNotes = body.review_notes == null ? null : String(body.review_notes).trim();
    if (!/^[0-9a-f-]{36}$/i.test(id) || !["under_review", "verified", "rejected"].includes(status)) {
      return new Response(JSON.stringify({ error: "Valid observation id and review status are required" }), { status: 400, headers: cors });
    }
    if (reviewNotes !== null && reviewNotes.length > 4000) {
      return new Response(JSON.stringify({ error: "Review notes must be 4,000 characters or fewer" }), { status: 400, headers: cors });
    }

    // Publication is opt-in by default, and the database constraint independently
    // blocks sensitive, precise-location, or unverified observations from publication.
    const isPublic = body.is_public === true;
    if (isPublic && status !== "verified") {
      return new Response(JSON.stringify({ error: "Only verified observations may be published" }), { status: 400, headers: cors });
    }

    const update = {
      verification_status: status,
      review_notes: reviewNotes,
      is_public: isPublic,
      reviewed_by: userData.user.id,
      reviewed_at: new Date().toISOString(),
    };
    const { data, error } = await supabase
      .from("migration_observation_records")
      .update(update)
      .eq("id", id)
      .select("id,verification_status,review_notes,is_public,reviewed_at")
      .single();

    if (error) throw error;
    return new Response(JSON.stringify({ updated: true, observation: data }), { status: 200, headers: cors });
  } catch (error) {
    console.error("Migration observation review failed:", error instanceof Error ? error.name : "UnknownError");
    return new Response(JSON.stringify({
      error: "Observation review failed. Confirm that your account has reviewer permission and try again.",
    }), { status: 403, headers: cors });
  }
});