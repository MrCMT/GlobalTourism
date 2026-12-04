alter table public.public_intake_applications add column participant_count integer not null default 1 check (participant_count between 1 and 1000);
