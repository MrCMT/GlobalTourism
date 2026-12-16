import { createClient } from "npm:@supabase/supabase-js@2";

const cors = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, apikey, content-type, x-client-info",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Content-Type": "application/json",
};
const allowedSpecies = new Set(["Blue wildebeest", "Plains zebra", "Thomson's gazelle", "Grant's gazelle"]);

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

    const rawBody = await req.text();
    if (rawBody.length > 8192) return new Response(JSON.stringify({ error: "Submission is too large" }), { status: 413, headers: cors });
    let body: Record<string, unknown>;
    try {
      const parsed: unknown = JSON.parse(rawBody);
      if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) return new Response(JSON.stringify({ error: "Invalid observation submission" }), { status: 400, headers: cors });
      body = parsed as Record<string, unknown>;
    } catch {
      return new Response(JSON.stringify({ error: "Submit valid form data" }), { status: 400, headers: cors });
    }
    const species = String(body.species ?? "");
    const observedOn = String(body.observed_on ?? "");
    const broadArea = String(body.broad_area ?? "").trim();
    const sourceName = String(body.source_name ?? "").trim();
    const sourceUrl = body.source_url == null ? null : String(body.source_url);
    const notes = String(body.observation_notes ?? "").trim();
    const precision = String(body.location_precision ?? "regional");
    if (!allowedSpecies.has(species)) return new Response(JSON.stringify({ error: "Species is not in the migration observation submission list" }), { status: 400, headers: cors });
    const parsedDate = new Date(`${observedOn}T00:00:00.000Z`);
    if (!/^\d{4}-\d{2}-\d{2}$/.test(observedOn) || Number.isNaN(parsedDate.getTime()) || parsedDate.toISOString().slice(0, 10) !== observedOn || observedOn > new Date().toISOString().slice(0, 10)) return new Response(JSON.stringify({ error: "observed_on must be a valid date no later than today" }), { status: 400, headers: cors });
    if (!broadArea || broadArea.length > 160 || !sourceName || sourceName.length > 160 || notes.length > 2000) return new Response(JSON.stringify({ error: "Provide a broad area, source name and concise observation notes" }), { status: 400, headers: cors });
    if (!["regional", "county"].includes(precision)) return new Response(JSON.stringify({ error: "Only regional or county-level location precision is accepted" }), { status: 400, headers: cors });
    if (sourceUrl) {
      try {
        const parsedUrl = new URL(sourceUrl);
        if (parsedUrl.protocol !== "https:" || sourceUrl.length > 500) throw new Error("invalid source URL");
      } catch {
        return new Response(JSON.stringify({ error: "source_url must be a valid HTTPS URL" }), { status: 400, headers: cors });
      }
    }

    const rateWindowStart = new Date(Date.now() - 15 * 60 * 1000).toISOString();
    const { count, error: rateError } = await supabase.from("migration_observation_records").select("id", { count: "exact", head: true }).eq("submitted_by", userData.user.id).gte("created_at", rateWindowStart);
    if (rateError) throw rateError;
    if ((count ?? 0) >= 5) return new Response(JSON.stringify({ error: "You have reached the observation submission limit. Please try again in 15 minutes." }), { status: 429, headers: cors });

    const record = {
      species, observed_on: observedOn, broad_area: broadArea,
      observation_window: "user_submitted",
      location_precision: precision,
      observation_notes: notes,
      source_name: sourceName, source_url: sourceUrl,
      verification_status: "submitted",
      sensitive_species: false,
      submitted_by: userData.user.id,
    };
    const { data, error } = await supabase.from("migration_observation_records").insert(record).select("id,verification_status,created_at").single();
    if (error) throw error;
    return new Response(JSON.stringify({ accepted: true, observation: data, notice: "Submitted for review. It is not a verified sighting and will not appear in public migration intelligence until reviewed." }), { status: 201, headers: cors });
  } catch (error) {
    console.error("Migration observation submission failed:", error instanceof Error ? error.name : "UnknownError");
    return new Response(JSON.stringify({ error: "Observation submission failed. Please try again." }), { status: 500, headers: cors });
  }
});