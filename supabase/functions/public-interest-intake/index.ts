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
const countryPhoneRules: Record<string, { dialCode: string; lengths: number[] }> = {"US":{"dialCode":"+1","lengths":[10]},"AW":{"dialCode":"+297","lengths":[7]},"AF":{"dialCode":"+93","lengths":[9]},"AO":{"dialCode":"+244","lengths":[9]},"AI":{"dialCode":"+","lengths":[]},"AX":{"dialCode":"+358","lengths":[6,7,8]},"AL":{"dialCode":"+355","lengths":[9]},"AD":{"dialCode":"+376","lengths":[6]},"AE":{"dialCode":"+971","lengths":[9]},"AR":{"dialCode":"+54","lengths":[6,7,8,9]},"AM":{"dialCode":"+374","lengths":[8]},"AS":{"dialCode":"+1","lengths":[10]},"AG":{"dialCode":"+1","lengths":[10]},"AU":{"dialCode":"+61","lengths":[9]},"AT":{"dialCode":"+43","lengths":[10,11,12,13,14]},"AZ":{"dialCode":"+994","lengths":[9]},"BI":{"dialCode":"+257","lengths":[8]},"BE":{"dialCode":"+32","lengths":[9]},"BJ":{"dialCode":"+229","lengths":[8]},"BF":{"dialCode":"+226","lengths":[8]},"BD":{"dialCode":"+880","lengths":[8,9,10]},"BG":{"dialCode":"+359","lengths":[8,9]},"BH":{"dialCode":"+973","lengths":[8]},"BS":{"dialCode":"+1","lengths":[10]},"BA":{"dialCode":"+387","lengths":[8]},"BY":{"dialCode":"+","lengths":[]},"BZ":{"dialCode":"+501","lengths":[7]},"BM":{"dialCode":"+1","lengths":[10]},"BO":{"dialCode":"+591","lengths":[8]},"BR":{"dialCode":"+55","lengths":[10,11]},"BB":{"dialCode":"+1","lengths":[10]},"BN":{"dialCode":"+673","lengths":[7]},"BT":{"dialCode":"+975","lengths":[8]},"BW":{"dialCode":"+267","lengths":[8]},"CF":{"dialCode":"+236","lengths":[8]},"CA":{"dialCode":"+1","lengths":[10]},"CH":{"dialCode":"+41","lengths":[9]},"CL":{"dialCode":"+56","lengths":[9]},"CN":{"dialCode":"+86","lengths":[11]},"CI":{"dialCode":"+225","lengths":[8]},"CM":{"dialCode":"+237","lengths":[8]},"CD":{"dialCode":"+243","lengths":[9]},"CG":{"dialCode":"+242","lengths":[9]},"CK":{"dialCode":"+682","lengths":[5]},"CO":{"dialCode":"+57","lengths":[10]},"KM":{"dialCode":"+269","lengths":[7]},"CV":{"dialCode":"+238","lengths":[7]},"CR":{"dialCode":"+506","lengths":[8]},"CU":{"dialCode":"+53","lengths":[8]},"KY":{"dialCode":"+1","lengths":[10]},"CY":{"dialCode":"+357","lengths":[8]},"CZ":{"dialCode":"+420","lengths":[9]},"DE":{"dialCode":"+49","lengths":[10,11]},"DJ":{"dialCode":"+253","lengths":[8]},"DM":{"dialCode":"+1","lengths":[10]},"DK":{"dialCode":"+45","lengths":[8]},"DO":{"dialCode":"+1","lengths":[10]},"DZ":{"dialCode":"+213","lengths":[9]},"EC":{"dialCode":"+593","lengths":[9]},"EG":{"dialCode":"+20","lengths":[10]},"ER":{"dialCode":"+291","lengths":[7]},"ES":{"dialCode":"+34","lengths":[9]},"EE":{"dialCode":"+372","lengths":[7,8]},"ET":{"dialCode":"+251","lengths":[9]},"FI":{"dialCode":"+358","lengths":[9,10]},"FJ":{"dialCode":"+679","lengths":[7]},"FK":{"dialCode":"+500","lengths":[5]},"FR":{"dialCode":"+33","lengths":[9]},"FO":{"dialCode":"+298","lengths":[6]},"FM":{"dialCode":"+691","lengths":[7]},"GA":{"dialCode":"+241","lengths":[8]},"GB":{"dialCode":"+44","lengths":[10]},"GE":{"dialCode":"+","lengths":[]},"GH":{"dialCode":"+233","lengths":[9]},"GI":{"dialCode":"+350","lengths":[8]},"GN":{"dialCode":"+224","lengths":[8]},"GP":{"dialCode":"+590","lengths":[9]},"GM":{"dialCode":"+220","lengths":[7]},"GW":{"dialCode":"+245","lengths":[7]},"GQ":{"dialCode":"+240","lengths":[9]},"GR":{"dialCode":"+30","lengths":[10]},"GD":{"dialCode":"+1","lengths":[10]},"GL":{"dialCode":"+299","lengths":[6]},"GT":{"dialCode":"+502","lengths":[8]},"GF":{"dialCode":"+594","lengths":[9]},"GU":{"dialCode":"+1","lengths":[10]},"GY":{"dialCode":"+592","lengths":[7]},"HK":{"dialCode":"+852","lengths":[8]},"HN":{"dialCode":"+504","lengths":[8]},"HR":{"dialCode":"+385","lengths":[8,9]},"HT":{"dialCode":"+509","lengths":[8]},"HU":{"dialCode":"+36","lengths":[9]},"ID":{"dialCode":"+62","lengths":[9,10,11,12]},"IN":{"dialCode":"+91","lengths":[10]},"IE":{"dialCode":"+353","lengths":[9]},"IR":{"dialCode":"+98","lengths":[10]},"IQ":{"dialCode":"+964","lengths":[10]},"IS":{"dialCode":"+354","lengths":[7]},"IL":{"dialCode":"+972","lengths":[9]},"IT":{"dialCode":"+39","lengths":[10]},"JM":{"dialCode":"+1","lengths":[10]},"JO":{"dialCode":"+962","lengths":[9]},"JP":{"dialCode":"+81","lengths":[10]},"KZ":{"dialCode":"+7","lengths":[10]},"KE":{"dialCode":"+254","lengths":[9]},"KG":{"dialCode":"+996","lengths":[9]},"KH":{"dialCode":"+855","lengths":[8,9]},"KI":{"dialCode":"+686","lengths":[5]},"KN":{"dialCode":"+1","lengths":[10]},"KP":{"dialCode":"+850","lengths":[6,7]},"KR":{"dialCode":"+82","lengths":[9,10]},"KW":{"dialCode":"+965","lengths":[8]},"LA":{"dialCode":"+856","lengths":[10]},"LB":{"dialCode":"+961","lengths":[7,8]},"LR":{"dialCode":"+231","lengths":[7,8]},"LY":{"dialCode":"+218","lengths":[9]},"LC":{"dialCode":"+1","lengths":[10]},"LI":{"dialCode":"+423","lengths":[7]},"LK":{"dialCode":"+94","lengths":[9]},"LS":{"dialCode":"+266","lengths":[8]},"LT":{"dialCode":"+370","lengths":[8]},"LU":{"dialCode":"+352","lengths":[9]},"LV":{"dialCode":"+371","lengths":[8]},"MO":{"dialCode":"+853","lengths":[8]},"MA":{"dialCode":"+212","lengths":[9]},"MC":{"dialCode":"+377","lengths":[8,9]},"MD":{"dialCode":"+373","lengths":[8]},"MG":{"dialCode":"+261","lengths":[9]},"MV":{"dialCode":"+960","lengths":[7]},"MX":{"dialCode":"+52","lengths":[10,11]},"MH":{"dialCode":"+692","lengths":[7]},"MK":{"dialCode":"+389","lengths":[8]},"ML":{"dialCode":"+223","lengths":[8]},"MT":{"dialCode":"+356","lengths":[8]},"MM":{"dialCode":"+95","lengths":[8,9,10]},"ME":{"dialCode":"+382","lengths":[8]},"MN":{"dialCode":"+976","lengths":[8]},"MP":{"dialCode":"+1","lengths":[10]},"MZ":{"dialCode":"+258","lengths":[9]},"MR":{"dialCode":"+222","lengths":[8]},"MS":{"dialCode":"+1","lengths":[10]},"MQ":{"dialCode":"+596","lengths":[9]},"MU":{"dialCode":"+230","lengths":[8]},"MW":{"dialCode":"+265","lengths":[9]},"MY":{"dialCode":"+60","lengths":[9,10]},"YT":{"dialCode":"+269","lengths":[9]},"NA":{"dialCode":"+264","lengths":[9]},"NC":{"dialCode":"+687","lengths":[6]},"NE":{"dialCode":"+227","lengths":[8]},"NF":{"dialCode":"+672","lengths":[5]},"NG":{"dialCode":"+234","lengths":[10]},"NI":{"dialCode":"+505","lengths":[8]},"NU":{"dialCode":"+683","lengths":[4]},"NL":{"dialCode":"+31","lengths":[9]},"NO":{"dialCode":"+47","lengths":[8]},"NP":{"dialCode":"+977","lengths":[10]},"NR":{"dialCode":"+674","lengths":[7]},"NZ":{"dialCode":"+64","lengths":[8,9,10]},"OM":{"dialCode":"+968","lengths":[8]},"PK":{"dialCode":"+92","lengths":[10]},"PA":{"dialCode":"+507","lengths":[8]},"PE":{"dialCode":"+51","lengths":[9]},"PH":{"dialCode":"+63","lengths":[10]},"PW":{"dialCode":"+680","lengths":[7]},"PG":{"dialCode":"+675","lengths":[8]},"PL":{"dialCode":"+48","lengths":[9]},"PR":{"dialCode":"+1","lengths":[10]},"PT":{"dialCode":"+351","lengths":[9]},"PY":{"dialCode":"+595","lengths":[9]},"PS":{"dialCode":"+970","lengths":[9]},"PF":{"dialCode":"+689","lengths":[6]},"QA":{"dialCode":"+974","lengths":[8]},"RE":{"dialCode":"+262","lengths":[9]},"RO":{"dialCode":"+40","lengths":[9]},"RU":{"dialCode":"+7","lengths":[10]},"RW":{"dialCode":"+250","lengths":[9]},"SA":{"dialCode":"+966","lengths":[9]},"SD":{"dialCode":"+249","lengths":[9]},"SN":{"dialCode":"+221","lengths":[9]},"SG":{"dialCode":"+65","lengths":[8]},"SH":{"dialCode":"+290","lengths":[4]},"SJ":{"dialCode":"+47","lengths":[8]},"SB":{"dialCode":"+677","lengths":[7]},"SL":{"dialCode":"+232","lengths":[8]},"SV":{"dialCode":"+503","lengths":[8]},"SM":{"dialCode":"+378","lengths":[10]},"SO":{"dialCode":"+252","lengths":[8]},"SX":{"dialCode":"+1","lengths":[10]},"PM":{"dialCode":"+508","lengths":[6]},"RS":{"dialCode":"+381","lengths":[8,9]},"ST":{"dialCode":"+239","lengths":[7]},"SR":{"dialCode":"+597","lengths":[7]},"SK":{"dialCode":"+","lengths":[]},"SI":{"dialCode":"+386","lengths":[8]},"SE":{"dialCode":"+46","lengths":[9]},"SC":{"dialCode":"+248","lengths":[7]},"SY":{"dialCode":"+963","lengths":[9]},"TC":{"dialCode":"+1","lengths":[10]},"TD":{"dialCode":"+235","lengths":[8]},"TG":{"dialCode":"+228","lengths":[8]},"TH":{"dialCode":"+66","lengths":[9]},"TJ":{"dialCode":"+992","lengths":[9]},"TK":{"dialCode":"+690","lengths":[4]},"TM":{"dialCode":"+993","lengths":[8]},"TL":{"dialCode":"+670","lengths":[8]},"TO":{"dialCode":"+676","lengths":[5]},"TT":{"dialCode":"+1","lengths":[10]},"TN":{"dialCode":"+216","lengths":[8]},"TR":{"dialCode":"+90","lengths":[10]},"TV":{"dialCode":"+688","lengths":[5]},"TW":{"dialCode":"+886","lengths":[9]},"TZ":{"dialCode":"+255","lengths":[9]},"UG":{"dialCode":"+256","lengths":[9]},"UA":{"dialCode":"+380","lengths":[9]},"UY":{"dialCode":"+598","lengths":[8]},"UZ":{"dialCode":"+998","lengths":[9]},"VC":{"dialCode":"+1","lengths":[10]},"VE":{"dialCode":"+58","lengths":[10]},"VG":{"dialCode":"+1","lengths":[10]},"VI":{"dialCode":"+1","lengths":[10]},"VN":{"dialCode":"+84","lengths":[9,10]},"VU":{"dialCode":"+678","lengths":[7]},"WF":{"dialCode":"+681","lengths":[6]},"WS":{"dialCode":"+685","lengths":[7]},"YE":{"dialCode":"+967","lengths":[9]},"ZA":{"dialCode":"+27","lengths":[9]},"ZM":{"dialCode":"+260","lengths":[9]},"ZW":{"dialCode":"+263","lengths":[9]},"AC":{"dialCode":"+247","lengths":[]},"BQ":{"dialCode":"+","lengths":[]},"BU":{"dialCode":"+","lengths":[]},"CP":{"dialCode":"+","lengths":[]},"CS":{"dialCode":"+","lengths":[]},"CT":{"dialCode":"+","lengths":[]},"CW":{"dialCode":"+599","lengths":[]},"DD":{"dialCode":"+","lengths":[]},"DG":{"dialCode":"+","lengths":[]},"DY":{"dialCode":"+","lengths":[]},"EA":{"dialCode":"+","lengths":[]},"EU":{"dialCode":"+388","lengths":[]},"FX":{"dialCode":"+241","lengths":[]},"HV":{"dialCode":"+","lengths":[]},"IC":{"dialCode":"+","lengths":[]},"JT":{"dialCode":"+","lengths":[]},"MI":{"dialCode":"+","lengths":[]},"NH":{"dialCode":"+","lengths":[]},"NQ":{"dialCode":"+","lengths":[]},"NT":{"dialCode":"+","lengths":[]},"PC":{"dialCode":"+","lengths":[]},"PU":{"dialCode":"+","lengths":[]},"PZ":{"dialCode":"+","lengths":[]},"RH":{"dialCode":"+","lengths":[]},"SU":{"dialCode":"+","lengths":[]},"TA":{"dialCode":"+290","lengths":[]},"TP":{"dialCode":"+","lengths":[]},"VD":{"dialCode":"+","lengths":[]},"WK":{"dialCode":"+","lengths":[]},"XK":{"dialCode":"+383","lengths":[]},"YD":{"dialCode":"+","lengths":[]},"YU":{"dialCode":"+","lengths":[]},"ZR":{"dialCode":"+","lengths":[]}};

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
  const phone = clean(body.phone, 16);
  const organisationName = clean(body.organisation_name, 180);
  const countryCode = (clean(body.country_code, 2) ?? "KE").toUpperCase();
  const callingCode = clean(body.calling_code, 5);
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
  const countryRule = countryPhoneRules[countryCode];
  if (phone && (!/^\\+[1-9][0-9]{7,14}$/.test(phone) || !countryRule || callingCode !== countryRule.dialCode || !phone.startsWith(countryRule.dialCode))) {
    return respond(400, { error: "Enter a valid international phone number beginning with + and matching the selected country calling code." });
  }
  if (phone && countryRule.lengths.length > 0 && !countryRule.lengths.includes(phone.slice(countryRule.dialCode.length).length)) {
    return respond(400, { error: "The phone number length is not valid for the selected country." });
  }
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
