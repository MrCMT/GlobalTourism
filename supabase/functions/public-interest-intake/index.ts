import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Content-Type": "application/json",
};

const respond = (status: number, body: Record<string, unknown>) =>
  new Response(JSON.stringify(body), { status, headers: corsHeaders });

const clean = (value: unknown, max: number): string | null => {
  if (typeof value !== "string") return null;
  const valueClean = value.trim();
  return valueClean ? valueClean.slice(0, max) : null;
};

const allowedTypes = new Set(["visitor", "partner", "sponsor", "media", "institution"]);

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  if (req.method !== "POST") return respond(405, { error: "Method not allowed." });

  const length = Number(req.headers.get("content-length") ?? "0");
  if (length > 16_384) return respond(413, { error: "Submission is too large." });

  let body: Record<string, unknown>;
  try {
    body = await req.json();
    if (!body || typeof body !== "object" || Array.isArray(body)) {
      return respond(400, { error: "Invalid submission." });
    }
  } catch {
    return respond(400, { error: "Please submit valid form data." });
  }

  // Honeypot: bots that populate the hidden field receive a neutral success response.
  if (typeof body.company_website === "string" && body.company_website.trim()) {
    return respond(202, { accepted: true, reference: "AS-RECEIVED" });
  }

  const applicationType = clean(body.application_type, 20);
  const fullName = clean(body.full_name, 120);
  const email = clean(body.email, 254)?.toLowerCase() ?? null;
  const phone = clean(body.phone, 40);
  const organisationName = clean(body.organisation_name, 180);
  const countryCode = (clean(body.country_code, 2) ?? "KE").toUpperCase();
  const county = clean(body.county, 100);
  const roleTitle = clean(body.role_title, 120);
  const category = clean(body.category, 100);
  const website = clean(body.website, 300);
  const message = clean(body.message, 4000);
  const participantCount = Number.isInteger(body.participant_count) ? Number(body.participant_count) : 1;
  const consent = body.privacy_consent === true;

  if (!applicationType || !allowedTypes.has(applicationType)) {
    return respond(400, { error: "Choose a valid participation pathway." });
  }
  if (!fullName || fullName.length < 2) return respond(400, { error: "Enter your full name." });
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return respond(400, { error: "Enter a valid email address." });
  }
  if (!/^[A-Z]{2}$/.test(countryCode)) return respond(400, { error: "Choose a valid country code." });
  if (participantCount < 1 || participantCount > 1000) return respond(400, { error: "Group size must be between 1 and 1,000 participants." });
  if (!consent) return respond(400, { error: "Privacy consent is required to submit this application." });

  if (applicationType !== "visitor" && !organisationName) {
    return respond(400, { error: "Enter the organisation or institution name." });
  }
  if (["sponsor", "media", "institution"].includes(applicationType) && !message) {
    return respond(400, { error: "Please describe your proposed participation." });
  }

  const supabaseUrl = Deno.env.get("SUPABASE_URL");
  const serviceRoleKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
  if (!supabaseUrl || !serviceRoleKey) {
    return respond(503, { error: "The application service is not configured. Please try again later." });
  }

  const supabase = createClient(supabaseUrl, serviceRoleKey, {
    auth: { autoRefreshToken: false, persistSession: false },
  });

  const forwardedFor = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim()
    ?? req.headers.get("cf-connecting-ip")
    ?? "unknown";
  const ipDigest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(forwardedFor));
  const ipHash = Array.from(new Uint8Array(ipDigest)).map((byte) => byte.toString(16).padStart(2, "0")).join("");
  const rateWindowStart = new Date(Date.now() - 15 * 60 * 1000).toISOString();
  const { count, error: rateCheckError } = await supabase
    .from("public_intake_rate_limits")
    .select("id", { count: "exact", head: true })
    .eq("ip_hash", ipHash)
    .gte("created_at", rateWindowStart);
  if (rateCheckError) {
    console.error("Public intake rate check failed:", rateCheckError.code);
    return respond(503, { error: "The application service is temporarily unavailable. Please try again later." });
  }
  if ((count ?? 0) >= 5) {
    return respond(429, { error: "Too many submissions from this connection. Please wait 15 minutes before trying again." });
  }
  const { error: rateInsertError } = await supabase.from("public_intake_rate_limits").insert({ ip_hash: ipHash });
  if (rateInsertError) {
    console.error("Public intake rate record failed:", rateInsertError.code);
    return respond(503, { error: "The application service is temporarily unavailable. Please try again later." });
  }

  const reference = `AS-${new Date().toISOString().slice(0, 10).replaceAll("-", "")}-${crypto.randomUUID().slice(0, 8).toUpperCase()}`;
  const { error } = await supabase.from("public_intake_applications").insert({
    reference_code: reference,
    application_type: applicationType,
    full_name: fullName,
    email,
    phone,
    organisation_name: organisationName,
    country_code: countryCode,
    county,
    role_title: roleTitle,
    category,
    website,
    message,
    participant_count: participantCount,
    privacy_consent: true,
    status: "pending_review",
  });

  if (error) {
    console.error("Public intake insert failed:", error.code);
    return respond(500, { error: "We could not save your submission. Please try again." });
  }

  // Intentionally no SMTP, email, payment, ticket or booking side effect here.
  return respond(201, {
    accepted: true,
    reference,
    status: "pending_review",
    message: "Your expression of interest has been received for review.",
  });
});
