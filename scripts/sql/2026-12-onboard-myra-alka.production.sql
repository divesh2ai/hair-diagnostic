-- Production onboarding: Myra Skin & Hair Solutions + Dr Alka Goel Skin & Laser Clinic
-- Target: Supabase project drfact-hairos-production (pykoyxbleowxwechotth) ONLY.
-- Mirrors scripts/onboard-myra-alka-clinics.ts --target=production --apply.
--
-- Creates exactly 2 Clinic rows and 2 Doctor rows. No patients, assessments,
-- consultations, invitations, orders, settings, RLS or schema changes.
-- Idempotent: re-running changes nothing. Aborts if either slug already
-- belongs to a different clinic name, or if run against the wrong project.
--
-- Doctor.email is NOT NULL in production. No confirmed address exists, so the
-- doctors get the established reserved placeholder (<name>+placeholder@hairos.invalid,
-- RFC 2606 — undeliverable, cannot be a Google account) and CONTACT_REQUIRED.

begin;

do $$
begin
  -- Wrong-project guard: only production has this exact pre-existing clinic.
  if not exists (select 1 from "Clinic" where id = 'd3a598c0-7a6b-4cf2-b3d9-affda38efc14' and slug = 'ballani-skin-aesthetics') then
    raise exception 'Not the production project (Ballani anchor row missing). Aborting.';
  end if;
  -- Slug-collision guard.
  if exists (select 1 from "Clinic" where slug = 'myra-skin-hair-solutions' and name <> 'Myra Skin & Hair Solutions')
     or exists (select 1 from "Clinic" where slug = 'dr-alka-goel-skin-laser-clinic' and name <> 'Dr Alka Goel Skin & Laser Clinic') then
    raise exception 'A target slug already belongs to a different clinic. Aborting.';
  end if;
end $$;

with src(clinic_name, slug) as (values
  ('Myra Skin & Hair Solutions',       'myra-skin-hair-solutions'),
  ('Dr Alka Goel Skin & Laser Clinic', 'dr-alka-goel-skin-laser-clinic'))
insert into "Clinic"(id, name, slug, region, "updatedAt")
select gen_random_uuid()::text, s.clinic_name, s.slug, 'IN', now()
from src s
on conflict (slug) do nothing;

with src(doctor, slug, email, qualification) as (values
  ('Dr. Sonia Mangal', 'myra-skin-hair-solutions',       'dr.sonia.mangal.myra+placeholder@hairos.invalid',    'MBBS, MD (Gold Medalist)'),
  ('Dr. Alka Goel',    'dr-alka-goel-skin-laser-clinic', 'dr.alka.goel.skin-laser+placeholder@hairos.invalid', null))
insert into "Doctor"(id, "clinicId", name, "isPrimary", email, credentials, qualification,
                     "provisioningStatus", "provisioningSource", "provisionedAt", "updatedAt")
select gen_random_uuid()::text, c.id, s.doctor, true, s.email, s.qualification, s.qualification,
       'CONTACT_REQUIRED', 'onboard-myra-alka-2026-12', now(), now()
from src s join "Clinic" c on c.slug = s.slug
where not exists (select 1 from "Doctor" d where d."clinicId" = c.id and d.name = s.doctor and d."deletedAt" is null);

commit;

-- Read-back (run after commit).
select c.id clinic_id, c.slug, c.name, c.status, c."isActive",
       d.id doctor_id, d.name doctor, d."isPrimary", d."provisioningStatus", d.credentials,
       d.email like '%@hairos.invalid' email_is_placeholder, d."supabaseUserId" is not null google_linked
from "Clinic" c join "Doctor" d on d."clinicId" = c.id and d."deletedAt" is null
where c.slug in ('myra-skin-hair-solutions', 'dr-alka-goel-skin-laser-clinic');
