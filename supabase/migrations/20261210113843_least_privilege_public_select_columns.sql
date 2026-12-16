-- Revoke anonymous table-wide SELECT. Public clients receive only the
-- explicit columns used by published website queries; RLS still filters rows.
REVOKE SELECT ON ALL TABLES IN SCHEMA public FROM anon;
REVOKE SELECT (
  id, species, observed_on, broad_area, observation_notes,
  source_name, source_url, verification_status
) ON public.migration_observation_records FROM anon;

-- Organisation directory and official public platform profile.
GRANT SELECT (
  id, legal_name, trading_name, organisation_type, county_id, town,
  physical_address, postal_address, website, official_email, official_phone,
  phone_numbers, contact_emails, description, profile_tagline, logo_url,
  profile_slug, social_links, is_platform_profile, public_listing, verification_status
) ON public.organisations TO anon;

-- Publicly published experience and visitor information.
GRANT SELECT (
  id, title, description, activity_category, venue_name, starts_at, ends_at,
  publication_status
) ON public.programme_activities TO anon;
GRANT SELECT (
  id, exhibitor_name, cultural_category, description, county_id, verification_status
) ON public.cultural_exhibitors TO anon;
GRANT SELECT (id, code, name, description, active)
  ON public.visitor_categories TO anon;
GRANT SELECT (id, code, name, description, fee_amount, currency, capacity, active)
  ON public.registration_types TO anon;
GRANT SELECT (
  id, property_name, accommodation_type, town, capacity, indicative_price,
  currency, listing_status
) ON public.accommodation_listings TO anon;
GRANT SELECT (
  id, transport_type, service_area, passenger_capacity, indicative_price,
  currency, listing_status
) ON public.transport_listings TO anon;
GRANT SELECT (
  id, title, body, audience, publish_at, publication_status, expires_at
) ON public.announcements TO anon;
GRANT SELECT (
  id, asset_type, title, description, storage_path, publication_status, rights_status
) ON public.media_assets TO anon;
GRANT SELECT (url, title, media_type, is_published)
  ON public.media_items TO anon;

-- Public reference data and evidence-governed migration intelligence.
GRANT SELECT (id, name, code, region) ON public.counties TO anon;
GRANT SELECT (
  id, common_name, scientific_name, migration_role, seasonal_pattern,
  evidence_summary, source_name, source_url, evidence_status
) ON public.migration_species TO anon;
GRANT SELECT (
  id, habitat_name, region_name, ecological_role, connectivity_notes,
  source_name, source_url, evidence_status
) ON public.migration_habitat_nodes TO anon;
GRANT SELECT (
  id, threat_name, geography, evidence_summary, response_direction,
  source_name, source_url, evidence_strength, evidence_status
) ON public.migration_threat_evidence TO anon;
GRANT SELECT (
  id, title, body, bulletin_type, evidence_status, publication_status, published_at
) ON public.migration_intelligence_bulletins TO anon;

-- The observation projection is the only anonymous entry point for sightings.
GRANT SELECT ON public.migration_public_observation_feed TO anon;
