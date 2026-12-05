import { createClient } from "https://esm.sh/@supabase/supabase-js@2";
const corsHeaders = { "Access-Control-Allow-Origin": "*", "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type", "Access-Control-Allow-Methods": "POST, OPTIONS", "Content-Type": "application/json" };
const respond = (status: number, body: Record<string, unknown>) => new Response(JSON.stringify(body), { status, headers: corsHeaders });
const clean = (v: unknown, max: number) => typeof v === "string" && v.trim() ? v.trim().slice(0, max) : null;
const categories = new Set(["individual","family","school_group","community_group","international_visitor","accessibility_support"]);
Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  if (req.method !== "POST") return respond(405, { error: "Method not allowed." });
  if (Number(req.headers.get("content-length") ?? "0") > 12000) return respond(413, { error: "Submission is too large." });
  let body: Record<string, unknown>;
  try { body = await req.json(); if (!body || typeof body !== "object" || Array.isArray(body)) return respond(400, { error: "Invalid booking request." }); }
  catch { return respond(400, { error: "Please submit valid form data." }); }
  if (clean(body.website, 300)) return respond(202, { accepted: true, reference: "AS-RECEIVED" });
  const fullName = clean(body.full_name, 120);
  const email = clean(body.email, 254)?.toLowerCase() ?? null;
  const phone = clean(body.phone_e164, 16);
  const country = clean(body.country_iso2, 2)?.toUpperCase() ?? null;
  const callingCode = clean(body.calling_code, 5);
  const category = clean(body.booking_category, 40);
  const attendeeCount = Number(body.attendee_count);
  const accessibility = clean(body.accessibility_requirements, 1500);
  const travel = clean(body.travel_support_interest, 1500);
  if (!fullName || fullName.length < 2) return respond(400, { error: "Enter your full name (2–120 characters)." });
  if (!email || email.length > 254 || !/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(email)) return respond(400, { error: "Enter a valid email address." });
  if (!phone || !/^\\+[1-9][0-9]{7,14}$/.test(phone)) return respond(400, { error: "Enter a valid international phone number in E.164 format, beginning with + and the country calling code." });
  if (!country || !/^[A-Z]{2}$/.test(country)) return respond(400, { error: "Select a valid country." });
  if (!callingCode || !/^\\+[1-9][0-9]{0,3}$/.test(callingCode) || !phone.startsWith(callingCode)) return respond(400, { error: "The phone number must begin with the selected country's calling code." });
  if (!category || !categories.has(category)) return respond(400, { error: "Select a valid booking category." });
  if (!Number.isInteger(attendeeCount) || attendeeCount < 1 || attendeeCount > 1000) return respond(400, { error: "Attendee count must be a whole number between 1 and 1,000." });
  if (body.privacy_consent !== true) return respond(400, { error: "Privacy consent is required." });
  const url = Deno.env.get("SUPABASE_URL"), key = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
  if (!url || !key) return respond(503, { error: "The booking service is not configured." });
  const supabase = createClient(url, key, { auth: { autoRefreshToken: false, persistSession: false } });
  const reference = `AS-KS27-${crypto.randomUUID().slice(0,8).toUpperCase()}`;
  const { error } = await supabase.from("event_booking_requests").insert({ reference_code: reference, booking_category: category, full_name: fullName, email, phone_e164: phone, country_iso2: country, calling_code: callingCode, attendee_count: attendeeCount, accessibility_requirements: accessibility, travel_support_interest: travel, privacy_consent: true, status: "awaiting_payment_setup" });
  if (error) { console.error("Event booking insert failed:", error.code); return respond(500, { error: "We could not save your booking request. Please try again." }); }
  return respond(201, { accepted: true, reference, status: "awaiting_payment_setup", event: { start_date: "2027-07-23", end_date: "2027-07-25" }, payment: { enabled: false, message: "Payment options will open when official package prices and payment-provider credentials are configured." } });
});
