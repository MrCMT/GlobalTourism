import { createClient } from "npm:@supabase/supabase-js@2";

const cors = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, apikey, content-type, x-client-info",
  "Access-Control-Allow-Methods": "GET, OPTIONS",
  "Content-Type": "application/json",
};

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors });
  if (req.method !== "GET") return new Response(JSON.stringify({ error: "Method not allowed" }), { status: 405, headers: cors });
  try {
    const url = Deno.env.get("SUPABASE_URL");
    const keysRaw = Deno.env.get("SUPABASE_PUBLISHABLE_KEYS");
    if (!url || !keysRaw) throw new Error("Supabase public environment is not configured");
    const key = JSON.parse(keysRaw).default;
    if (!key) throw new Error("Default publishable key is unavailable");
    const db = createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false } });
    const requests = [
      db.from("migration_species").select("common_name,scientific_name,taxonomic_group,migration_role,seasonal_pattern,evidence_summary,source_name,source_url").eq("evidence_status","source_supported").order("common_name"),
      db.from("migration_cycle_phases").select("phase_code,phase_name,approximate_start_month,approximate_end_month,principal_region,countries,ecological_driver,species_notes,variability_caveat,source_name,source_url").eq("evidence_status","source_supported").order("approximate_start_month"),
      db.from("migration_habitat_nodes").select("node_code,habitat_name,country_code,region_name,habitat_type,ecological_role,connectivity_notes,source_name,source_url").eq("evidence_status","source_supported").order("country_code"),
      db.from("migration_threat_evidence").select("threat_code,threat_name,affected_process,evidence_summary,geography,evidence_strength,response_direction,source_name,source_url").eq("evidence_status","source_supported").order("threat_code"),
      db.from("migration_population_estimates").select("survey_name,survey_date,species,estimated_count,geographic_scope,method,source_name,source_url,estimate_notes").eq("evidence_status","published_source").order("survey_date",{ascending:false}),
      db.from("migration_intelligence_bulletins").select("slug,title,bulletin_type,summary,body,geography,species,published_at,valid_from,valid_until").eq("publication_status","published").in("evidence_status",["source_supported","verified"]).order("published_at",{ascending:false}).limit(20),
      db.from("migration_learning_modules").select("slug,title,description,learning_level,language_code,topic,estimated_minutes,content_markdown,source_urls").eq("publication_status","published").in("evidence_status",["source_supported","verified"]).order("topic").limit(50),
      db.from("migration_experience_guides").select("slug,title,experience_type,country_code,region_name,related_phase_code,description,responsible_practice,safety_guidance,access_guidance,no_sighting_guarantee,source_urls").eq("publication_status","published").eq("verification_status","verified").order("country_code").limit(50),
      db.from("migration_public_observation_feed").select("id,species,observed_on,broad_area,observation_notes,source_name,source_url,verification_status").order("observed_on",{ascending:false}).limit(50),
      db.from("migration_platform_public_overview").select("supported_species_count,supported_cycle_phases_count,supported_habitat_nodes_count,supported_threat_records_count,published_population_estimates_count,verified_public_observations_count,published_bulletins_count,published_learning_modules_count,verified_experience_guides_count,approved_global_activations_count").single()
    ];
    const results = await Promise.all(requests);
    for (const r of results) if (r.error) throw r.error;
    const [species, phases, habitats, threats, estimates, bulletins, learning, guides, observations, overview] = results;
    return new Response(JSON.stringify({
      platform: "Great Migration Intelligence and Global Experience Platform",
      ecological_focus: "The Great Serengeti-Mara Migration across the connected Kenya-Tanzania ecosystem",
      generated_at: new Date().toISOString(),
      overview: overview.data,
      data: {
        species: species.data,
        seasonal_phases: phases.data,
        habitat_nodes: habitats.data,
        conservation_threats: threats.data,
        historical_population_estimates: estimates.data,
        published_intelligence: bulletins.data,
        learning_modules: learning.data,
        verified_responsible_experience_guides: guides.data,
        verified_public_observations: observations.data
      },
      data_integrity: {
        seasonal_windows_are_indicative: true,
        historical_estimates_are_not_live_counts: true,
        sightings_are_never_guaranteed: true,
        submitted_observations_are_not_public_until_reviewed: true,
        unverified_operators_or_partners_are_not_presented_as_approved: true
      }
    }), { status: 200, headers: cors });
  } catch (error) {
    console.error("Unable to load migration platform data:", error instanceof Error ? error.name : "UnknownError");
    return new Response(JSON.stringify({ error: "Unable to load migration platform data" }), { status: 500, headers: cors });
  }
});