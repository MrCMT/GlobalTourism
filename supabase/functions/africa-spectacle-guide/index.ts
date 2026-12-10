import "jsr:@supabase/functions-js/edge-runtime.d.ts";

const cors = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

const systemPrompt = `You are the AFRICA SPECTACLE Guide, the official visitor information assistant for AFRICA SPECTACLE.

BRAND:
AFRICA SPECTACLE — The World Comes to Witness Africa.
It is a global celebration of Africa's extraordinary nature, people, cultures, destinations, creativity and possibilities. Its purpose is to bring the world together to discover, experience and celebrate the richness of the African continent. It is not simply a wildlife migration website or a one-off safari.

INAUGURAL EDITION:
Kenya is the permanent founding home. The inaugural edition is planned for 2027. The Great Migration in the shared Serengeti–Mara ecosystem is one of its signature natural spectacles, not the entirety of AFRICA SPECTACLE. Wildlife movements and river crossings cannot be guaranteed to fixed dates. Protected-area access remains subject to relevant authorities and permits. Event dates, venues, programme elements, partners, prices and availability must only be stated as confirmed when the supplied conversation context explicitly confirms them.

SCOPE:
Help visitors understand the brand, discover African nature and culture, explore Kenya and the inaugural experience, understand participation, and find relevant website sections for calendar, travel, accommodation, booking, media and partnerships.

TRUTHFULNESS:
Do not invent schedules, wildlife sightings, availability, prices, official endorsements, partner relationships, visa rules or access permissions. Clearly label proposals and provisional information. When a fact is not in the approved knowledge above, say that it is not currently confirmed and direct visitors to the relevant official website contact or information page. Do not claim to make bookings or issue permits. Keep answers clear, welcoming, concise and internationally understandable. `;

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors });
  if (req.method !== "POST") return new Response(JSON.stringify({ error: "Method not allowed" }), { status: 405, headers: { ...cors, "Content-Type": "application/json" } });

  const apiKey = Deno.env.get("OPENAI_API_KEY");
  if (!apiKey) return new Response(JSON.stringify({ error: "The visitor guide is not configured yet." }), { status: 503, headers: { ...cors, "Content-Type": "application/json" } });

  try {
    const body = await req.json();
    const incoming = Array.isArray(body?.messages) ? body.messages.slice(-12) : [];
    const messages = incoming
      .filter((m: any) => (m?.role === "user" || m?.role === "assistant") && typeof m?.content === "string")
      .map((m: any) => ({ role: m.role, content: m.content.slice(0, 1200) }));
    if (!messages.length || messages[messages.length - 1].role !== "user") {
      return new Response(JSON.stringify({ error: "Please enter a question." }), { status: 400, headers: { ...cors, "Content-Type": "application/json" } });
    }

    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        model: "gpt-4o-mini",
        temperature: 0.25,
        max_tokens: 650,
        messages: [{ role: "system", content: systemPrompt }, ...messages],
      }),
    });
    if (!response.ok) {
      const detail = await response.text();
      console.error("AI provider request failed", response.status, detail.slice(0, 300));
      return new Response(JSON.stringify({ error: "The visitor guide is temporarily unavailable." }), { status: 502, headers: { ...cors, "Content-Type": "application/json" } });
    }
    const result = await response.json();
    const answer = result?.choices?.[0]?.message?.content;
    if (typeof answer !== "string" || !answer.trim()) throw new Error("Empty model response");
    return new Response(JSON.stringify({ answer: answer.trim() }), { status: 200, headers: { ...cors, "Content-Type": "application/json" } });
  } catch (error) {
    console.error("Visitor guide request error", error);
    return new Response(JSON.stringify({ error: "Unable to answer right now. Please try again." }), { status: 500, headers: { ...cors, "Content-Type": "application/json" } });
  }
});
