import { createClient } from "https://esm.sh/@supabase/supabase-js@2";
const corsHeaders = { "Access-Control-Allow-Origin": "*", "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type", "Access-Control-Allow-Methods": "POST, OPTIONS", "Content-Type": "application/json" };
const respond = (status: number, body: Record<string, unknown>) => new Response(JSON.stringify(body), { status, headers: corsHeaders });
const clean = (v: unknown, max: number) => typeof v === "string" && v.trim() && v.trim().length <= max ? v.trim() : null;
const categories = new Set(["individual","family","school_group","community_group","international_visitor","accessibility_support"]);
const countryPhoneRules: Record<string, { dialCode: string; lengths: number[] }> = {"US":{"dialCode":"+1","lengths":[10]},"AW":{"dialCode":"+297","lengths":[7]},"AF":{"dialCode":"+93","lengths":[9]},"AO":{"dialCode":"+244","lengths":[9]},"AI":{"dialCode":"+1","lengths":[10]},"AX":{"dialCode":"+358","lengths":[6,7,8]},"AL":{"dialCode":"+355","lengths":[9]},"AD":{"dialCode":"+376","lengths":[6]},"AE":{"dialCode":"+971","lengths":[9]},"AR":{"dialCode":"+54","lengths":[6,7,8,9]},"AM":{"dialCode":"+374","lengths":[8]},"AS":{"dialCode":"+1","lengths":[10]},"AG":{"dialCode":"+1","lengths":[10]},"AU":{"dialCode":"+61","lengths":[9]},"AT":{"dialCode":"+43","lengths":[10,11,12,13,14]},"AZ":{"dialCode":"+994","lengths":[9]},"BI":{"dialCode":"+257","lengths":[8]},"BE":{"dialCode":"+32","lengths":[9]},"BJ":{"dialCode":"+229","lengths":[8]},"BF":{"dialCode":"+226","lengths":[8]},"BD":{"dialCode":"+880","lengths":[8,9,10]},"BG":{"dialCode":"+359","lengths":[8,9]},"BH":{"dialCode":"+973","lengths":[8]},"BS":{"dialCode":"+1","lengths":[10]},"BA":{"dialCode":"+387","lengths":[8]},"BY":{"dialCode":"+375","lengths":[9]},"BZ":{"dialCode":"+501","lengths":[7]},"BM":{"dialCode":"+1","lengths":[10]},"BO":{"dialCode":"+591","lengths":[8]},"BR":{"dialCode":"+55","lengths":[10,11]},"BB":{"dialCode":"+1","lengths":[10]},"BN":{"dialCode":"+673","lengths":[7]},"BT":{"dialCode":"+975","lengths":[8]},"BW":{"dialCode":"+267","lengths":[8]},"CF":{"dialCode":"+236","lengths":[8]},"CA":{"dialCode":"+1","lengths":[10]},"CH":{"dialCode":"+41","lengths":[9]},"CL":{"dialCode":"+56","lengths":[9]},"CN":{"dialCode":"+86","lengths":[11]},"CI":{"dialCode":"+225","lengths":[8]},"CM":{"dialCode":"+237","lengths":[8]},"CD":{"dialCode":"+243","lengths":[9]},"CG":{"dialCode":"+242","lengths":[9]},"CK":{"dialCode":"+682","lengths":[5]},"CO":{"dialCode":"+57","lengths":[10]},"KM":{"dialCode":"+269","lengths":[7]},"CV":{"dialCode":"+238","lengths":[7]},"CR":{"dialCode":"+506","lengths":[8]},"CU":{"dialCode":"+53","lengths":[8]},"KY":{"dialCode":"+1","lengths":[10]},"CY":{"dialCode":"+357","lengths":[8]},"CZ":{"dialCode":"+420","lengths":[9]},"DE":{"dialCode":"+49","lengths":[10,11]},"DJ":{"dialCode":"+253","lengths":[8]},"DM":{"dialCode":"+1","lengths":[10]},"DK":{"dialCode":"+45","lengths":[8]},"DO":{"dialCode":"+1","lengths":[10]},"DZ":{"dialCode":"+213","lengths":[9]},"EC":{"dialCode":"+593","lengths":[9]},"EG":{"dialCode":"+20","lengths":[10]},"ER":{"dialCode":"+291","lengths":[7]},"ES":{"dialCode":"+34","lengths":[9]},"EE":{"dialCode":"+372","lengths":[7,8]},"ET":{"dialCode":"+251","lengths":[9]},"FI":{"dialCode":"+358","lengths":[9,10]},"FJ":{"dialCode":"+679","lengths":[7]},"FK":{"dialCode":"+500","lengths":[5]},"FR":{"dialCode":"+33","lengths":[9]},"FO":{"dialCode":"+298","lengths":[6]},"FM":{"dialCode":"+691","lengths":[7]},"GA":{"dialCode":"+241","lengths":[8]},"GB":{"dialCode":"+44","lengths":[10]},"GE":{"dialCode":"+995","lengths":[9]},"GH":{"dialCode":"+233","lengths":[9]},"GI":{"dialCode":"+350","lengths":[8]},"GN":{"dialCode":"+224","lengths":[8]},"GP":{"dialCode":"+590","lengths":[9]},"GM":{"dialCode":"+220","lengths":[7]},"GW":{"dialCode":"+245","lengths":[7]},"GQ":{"dialCode":"+240","lengths":[9]},"GR":{"dialCode":"+30","lengths":[10]},"GD":{"dialCode":"+1","lengths":[10]},"GL":{"dialCode":"+299","lengths":[6]},"GT":{"dialCode":"+502","lengths":[8]},"GF":{"dialCode":"+594","lengths":[9]},"GU":{"dialCode":"+1","lengths":[10]},"GY":{"dialCode":"+592","lengths":[7]},"HK":{"dialCode":"+852","lengths":[8]},"HN":{"dialCode":"+504","lengths":[8]},"HR":{"dialCode":"+385","lengths":[8,9]},"HT":{"dialCode":"+509","lengths":[8]},"HU":{"dialCode":"+36","lengths":[9]},"ID":{"dialCode":"+62","lengths":[9,10,11,12]},"IN":{"dialCode":"+91","lengths":[10]},"IE":{"dialCode":"+353","lengths":[9]},"IR":{"dialCode":"+98","lengths":[10]},"IQ":{"dialCode":"+964","lengths":[10]},"IS":{"dialCode":"+354","lengths":[7]},"IL":{"dialCode":"+972","lengths":[9]},"IT":{"dialCode":"+39","lengths":[10]},"JM":{"dialCode":"+1","lengths":[10]},"JO":{"dialCode":"+962","lengths":[9]},"JP":{"dialCode":"+81","lengths":[10]},"KZ":{"dialCode":"+7","lengths":[10]},"KE":{"dialCode":"+254","lengths":[9]},"KG":{"dialCode":"+996","lengths":[9]},"KH":{"dialCode":"+855","lengths":[8,9]},"KI":{"dialCode":"+686","lengths":[5]},"KN":{"dialCode":"+1","lengths":[10]},"KP":{"dialCode":"+850","lengths":[6,7]},"KR":{"dialCode":"+82","lengths":[9,10]},"KW":{"dialCode":"+965","lengths":[8]},"LA":{"dialCode":"+856","lengths":[10]},"LB":{"dialCode":"+961","lengths":[7,8]},"LR":{"dialCode":"+231","lengths":[7,8]},"LY":{"dialCode":"+218","lengths":[9]},"LC":{"dialCode":"+1","lengths":[10]},"LI":{"dialCode":"+423","lengths":[7]},"LK":{"dialCode":"+94","lengths":[9]},"LS":{"dialCode":"+266","lengths":[8]},"LT":{"dialCode":"+370","lengths":[8]},"LU":{"dialCode":"+352","lengths":[9]},"LV":{"dialCode":"+371","lengths":[8]},"MO":{"dialCode":"+853","lengths":[8]},"MA":{"dialCode":"+212","lengths":[9]},"MC":{"dialCode":"+377","lengths":[8,9]},"MD":{"dialCode":"+373","lengths":[8]},"MG":{"dialCode":"+261","lengths":[9]},"MV":{"dialCode":"+960","lengths":[7]},"MX":{"dialCode":"+52","lengths":[10,11]},"MH":{"dialCode":"+692","lengths":[7]},"MK":{"dialCode":"+389","lengths":[8]},"ML":{"dialCode":"+223","lengths":[8]},"MT":{"dialCode":"+356","lengths":[8]},"MM":{"dialCode":"+95","lengths":[8,9,10]},"ME":{"dialCode":"+382","lengths":[8]},"MN":{"dialCode":"+976","lengths":[8]},"MP":{"dialCode":"+1","lengths":[10]},"MZ":{"dialCode":"+258","lengths":[9]},"MR":{"dialCode":"+222","lengths":[8]},"MS":{"dialCode":"+1","lengths":[10]},"MQ":{"dialCode":"+596","lengths":[9]},"MU":{"dialCode":"+230","lengths":[8]},"MW":{"dialCode":"+265","lengths":[9]},"MY":{"dialCode":"+60","lengths":[9,10]},"YT":{"dialCode":"+269","lengths":[9]},"NA":{"dialCode":"+264","lengths":[9]},"NC":{"dialCode":"+687","lengths":[6]},"NE":{"dialCode":"+227","lengths":[8]},"NF":{"dialCode":"+672","lengths":[5]},"NG":{"dialCode":"+234","lengths":[10]},"NI":{"dialCode":"+505","lengths":[8]},"NU":{"dialCode":"+683","lengths":[4]},"NL":{"dialCode":"+31","lengths":[9]},"NO":{"dialCode":"+47","lengths":[8]},"NP":{"dialCode":"+977","lengths":[10]},"NR":{"dialCode":"+674","lengths":[7]},"NZ":{"dialCode":"+64","lengths":[8,9,10]},"OM":{"dialCode":"+968","lengths":[8]},"PK":{"dialCode":"+92","lengths":[10]},"PA":{"dialCode":"+507","lengths":[8]},"PE":{"dialCode":"+51","lengths":[9]},"PH":{"dialCode":"+63","lengths":[10]},"PW":{"dialCode":"+680","lengths":[7]},"PG":{"dialCode":"+675","lengths":[8]},"PL":{"dialCode":"+48","lengths":[9]},"PR":{"dialCode":"+1","lengths":[10]},"PT":{"dialCode":"+351","lengths":[9]},"PY":{"dialCode":"+595","lengths":[9]},"PS":{"dialCode":"+970","lengths":[9]},"PF":{"dialCode":"+689","lengths":[6]},"QA":{"dialCode":"+974","lengths":[8]},"RE":{"dialCode":"+262","lengths":[9]},"RO":{"dialCode":"+40","lengths":[9]},"RU":{"dialCode":"+7","lengths":[10]},"RW":{"dialCode":"+250","lengths":[9]},"SA":{"dialCode":"+966","lengths":[9]},"SD":{"dialCode":"+249","lengths":[9]},"SN":{"dialCode":"+221","lengths":[9]},"SG":{"dialCode":"+65","lengths":[8]},"SH":{"dialCode":"+290","lengths":[4]},"SJ":{"dialCode":"+47","lengths":[8]},"SB":{"dialCode":"+677","lengths":[7]},"SL":{"dialCode":"+232","lengths":[8]},"SV":{"dialCode":"+503","lengths":[8]},"SM":{"dialCode":"+378","lengths":[10]},"SO":{"dialCode":"+252","lengths":[8]},"SX":{"dialCode":"+1","lengths":[10]},"PM":{"dialCode":"+508","lengths":[6]},"RS":{"dialCode":"+381","lengths":[8,9]},"ST":{"dialCode":"+239","lengths":[7]},"SR":{"dialCode":"+597","lengths":[7]},"SK":{"dialCode":"+421","lengths":[9]},"SI":{"dialCode":"+386","lengths":[8]},"SE":{"dialCode":"+46","lengths":[9]},"SC":{"dialCode":"+248","lengths":[7]},"SY":{"dialCode":"+963","lengths":[9]},"TC":{"dialCode":"+1","lengths":[10]},"TD":{"dialCode":"+235","lengths":[8]},"TG":{"dialCode":"+228","lengths":[8]},"TH":{"dialCode":"+66","lengths":[9]},"TJ":{"dialCode":"+992","lengths":[9]},"TK":{"dialCode":"+690","lengths":[4]},"TM":{"dialCode":"+993","lengths":[8]},"TL":{"dialCode":"+670","lengths":[8]},"TO":{"dialCode":"+676","lengths":[5]},"TT":{"dialCode":"+1","lengths":[10]},"TN":{"dialCode":"+216","lengths":[8]},"TR":{"dialCode":"+90","lengths":[10]},"TV":{"dialCode":"+688","lengths":[5]},"TW":{"dialCode":"+886","lengths":[9]},"TZ":{"dialCode":"+255","lengths":[9]},"UG":{"dialCode":"+256","lengths":[9]},"UA":{"dialCode":"+380","lengths":[9]},"UY":{"dialCode":"+598","lengths":[8]},"UZ":{"dialCode":"+998","lengths":[9]},"VC":{"dialCode":"+1","lengths":[10]},"VE":{"dialCode":"+58","lengths":[10]},"VG":{"dialCode":"+1","lengths":[10]},"VI":{"dialCode":"+1","lengths":[10]},"VN":{"dialCode":"+84","lengths":[9,10]},"VU":{"dialCode":"+678","lengths":[7]},"WF":{"dialCode":"+681","lengths":[6]},"WS":{"dialCode":"+685","lengths":[7]},"YE":{"dialCode":"+967","lengths":[9]},"ZA":{"dialCode":"+27","lengths":[9]},"ZM":{"dialCode":"+260","lengths":[9]},"ZW":{"dialCode":"+263","lengths":[9]},"AC":{"dialCode":"+247","lengths":[]},"BQ":{"dialCode":"+599","lengths":[]},"CW":{"dialCode":"+599","lengths":[]},"EU":{"dialCode":"+388","lengths":[]},"FX":{"dialCode":"+241","lengths":[]},"TA":{"dialCode":"+290","lengths":[]},"XK":{"dialCode":"+383","lengths":[]}};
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
  const phoneCountry = clean(body.country_iso2, 2)?.toUpperCase() ?? null;
  const citizenshipCountry = clean(body.citizenship_country_iso2, 2)?.toUpperCase() ?? null;
  const callingCode = clean(body.calling_code, 5);
  const category = clean(body.booking_category, 40);
  const adultCount = Number(body.adult_count);
  const childCount = Number(body.child_count);
  const attendeeCount = adultCount + childCount;
  const eventDays = Array.isArray(body.event_days) ? body.event_days : [];
  const validDays = new Set(["friday", "saturday", "sunday"]);
  const accessibility = clean(body.accessibility_requirements, 1500);
  const travel = clean(body.travel_support_interest, 1500);
  const plansToExtend = body.plans_to_extend_kenya_stay === true;
  if (!fullName || fullName.length < 2) return respond(400, { error: "Enter your full name (2–120 characters)." });
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return respond(400, { error: "Enter a valid email address." });
  if (!phone || !/^\+[1-9][0-9]{7,14}$/.test(phone)) return respond(400, { error: "Enter a valid international phone number in E.164 format." });
  if (!phoneCountry || !/^[A-Z]{2}$/.test(phoneCountry)) return respond(400, { error: "Select a valid phone country." });
  if (!citizenshipCountry || !/^[A-Z]{2}$/.test(citizenshipCountry) || !countryPhoneRules[citizenshipCountry]) return respond(400, { error: "Select a valid country of citizenship." });
  const phoneRule = countryPhoneRules[phoneCountry];
  const nationalDigits = phone && callingCode ? phone.slice(callingCode.length).replace(/\D/g, "") : "";
  if (!phoneRule || !callingCode || callingCode !== phoneRule.dialCode || !phone.startsWith(phoneRule.dialCode)) return respond(400, { error: "The selected phone country and calling code do not match." });
  if (phoneRule.lengths.length > 0 && !phoneRule.lengths.includes(nationalDigits.length)) return respond(400, { error: "The phone number length is not valid for the selected country." });
  if (!category || !categories.has(category)) return respond(400, { error: "Select a valid booking category." });
  if (!Number.isInteger(adultCount) || !Number.isInteger(childCount) || adultCount < 0 || childCount < 0 || attendeeCount < 1 || attendeeCount > 1000) return respond(400, { error: "Adult and child ticket counts must be whole numbers. Total attendees must be between 1 and 1,000." });
  if (!eventDays.length || eventDays.length > 3 || new Set(eventDays).size !== eventDays.length || eventDays.some(day => typeof day !== "string" || !validDays.has(day))) return respond(400, { error: "Select one or more valid event days." });
  if (body.privacy_consent !== true) return respond(400, { error: "Privacy consent is required." });
  const adultPrice = citizenshipCountry === "KE" ? 10000 : 15000;
  const childPrice = 5000;
  const totalAmount = (adultCount * adultPrice + childCount * childPrice) * eventDays.length;
  if (!Number.isSafeInteger(totalAmount) || totalAmount < 1 || totalAmount > 45000000) return respond(400, { error: "The calculated ticket total is outside the permitted range." });

  const url = Deno.env.get("SUPABASE_URL");
  const secretKeys = Deno.env.get("SUPABASE_SECRET_KEYS");
  const key = secretKeys ? JSON.parse(secretKeys)["default"] as string | undefined : Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
  if (!url || !key) return respond(503, { error: "The booking service is not configured." });
  const supabase = createClient(url, key, { auth: { autoRefreshToken: false, persistSession: false } });
  const forwardedFor = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? req.headers.get("cf-connecting-ip") ?? "unknown";
  const ipDigest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(forwardedFor));
  const ipHash = Array.from(new Uint8Array(ipDigest)).map(byte => byte.toString(16).padStart(2, "0")).join("");
  const rateWindowStart = new Date(Date.now() - 15 * 60 * 1000).toISOString();
  const { count, error: rateCheckError } = await supabase.from("public_intake_rate_limits").select("id", { count: "exact", head: true }).eq("ip_hash", ipHash).gte("created_at", rateWindowStart);
  if (rateCheckError) return respond(503, { error: "The booking service is temporarily unavailable." });
  if ((count ?? 0) >= 5) return respond(429, { error: "Too many booking requests. Please wait 15 minutes before trying again." });
  const { error: rateInsertError } = await supabase.from("public_intake_rate_limits").insert({ ip_hash: ipHash });
  if (rateInsertError) return respond(503, { error: "The booking service is temporarily unavailable." });
  const reference = `AS-KS27-${crypto.randomUUID().slice(0,8).toUpperCase()}`;
  const { error } = await supabase.from("event_booking_requests").insert({
    reference_code: reference,
    booking_category: category,
    full_name: fullName,
    email,
    phone_e164: phone,
    country_iso2: phoneCountry,
    citizenship_country_iso2: citizenshipCountry,
    calling_code: callingCode,
    event_days: eventDays,
    adult_count: adultCount,
    child_count: childCount,
    adult_price_per_day_kes: adultPrice,
    child_price_per_day_kes: childPrice,
    total_amount_kes: totalAmount,
    accessibility_requirements: accessibility,
    travel_support_interest: travel,
    plans_to_extend_kenya_stay: plansToExtend,
    privacy_consent: true,
    status: "awaiting_payment_setup"
  });
  if (error) { console.error("Event booking insert failed:", error.code); return respond(500, { error: "We could not save your booking request. Please try again." }); }
  return respond(201, {
    accepted: true,
    reference,
    status: "awaiting_payment_setup",
    event: { start_date: "2027-07-23", end_date: "2027-07-25", selected_days: eventDays },
    tickets: { adult_count: adultCount, child_count: childCount, adult_price_per_day_kes: adultPrice, child_price_per_day_kes: childPrice, total_amount_kes: totalAmount, currency: "KES" },
    payment: { enabled: false, message: "This is a booking request with an indicative KES amount. No payment has been collected." }
  });
});
