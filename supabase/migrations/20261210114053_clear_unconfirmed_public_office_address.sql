-- Remove unconfirmed office and placeholder postal details from the public profile.
-- The contact page already has a truthful "to be confirmed" fallback.
UPDATE public.organisations
SET physical_address = NULL,
    postal_address = NULL,
    updated_at = now()
WHERE is_platform_profile = true
  AND legal_name = 'AFRICA SPECTACLE';
