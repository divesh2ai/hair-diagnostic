/**
 * Centrally configured, approved public-profile content for clinic lead
 * clinicians, used ONLY to fill fields that are not yet persisted on the
 * Doctor row.
 *
 * Precedence (see `resolveLeadDoctorPublicProfile`):
 *   persisted Doctor field (approved edit)  >  entry below  >  nothing
 *
 * Every entry is pinned to BOTH the clinic slug AND the Doctor id, and is
 * additionally guarded by the clinician's name. If the clinic's lead doctor
 * changes, the entry stops matching and the content cannot be shown for a
 * different clinician.
 *
 * Add an entry here only with copy that has been checked against the cited
 * source. Prefer persisting the content on the Doctor row instead.
 */

export interface ClinicianPublicProfileContent {
  clinicSlug: string;
  doctorId: string;
  /** Lower-case fragment that must appear in the persisted doctor name. */
  doctorNameIncludes: string;
  specialization?: string;
  bio?: string;
  profileUrl?: string;
  /** Where the copy was verified, and when. Not rendered. */
  source: { url: string; verifiedOn: string };
}

const ENTRIES: readonly ClinicianPublicProfileContent[] = [
  {
    clinicSlug: 'tressze-clinic',
    doctorId: 'ccccd25260ceb50d1ea75751b',
    doctorNameIncludes: 'meha mhatre',
    specialization: 'Certified trichologist',
    bio:
      'Meha Mhatre founded Tressez Trichology & Advanced Skincare Centre in 2008 in Bandra, Mumbai. ' +
      'She has been a board director at the International Association of Trichologists (IAT), Australia. ' +
      'She holds postgraduate qualifications in food and nutrition and in naturopathy, and a paramedical ' +
      'skin certification from the Christine Valmy Institute in the US.',
    profileUrl: 'https://tressez.com/about-us',
    source: { url: 'https://tressez.com/about-us', verifiedOn: '2026-11-19' },
  },
];

export function findClinicianPublicProfileContent(
  clinicSlug: string,
  doctor: { id: string; name: string },
): ClinicianPublicProfileContent | null {
  const name = doctor.name.toLowerCase();
  return (
    ENTRIES.find(
      (e) =>
        e.clinicSlug === clinicSlug &&
        e.doctorId === doctor.id &&
        name.includes(e.doctorNameIncludes),
    ) ?? null
  );
}

const clean = (v: string | null | undefined): string | null => {
  const t = v?.trim();
  return t ? t : null;
};

export interface PersistedLeadDoctor {
  id: string;
  name: string;
  specialization: string | null;
  credentials: string | null;
  photoUrl: string | null;
  bio: string | null;
}

export interface ResolvedLeadDoctorProfile {
  id: string;
  name: string;
  specialization: string | null;
  credentials: string | null;
  photoUrl: string | null;
  bio: string | null;
  profileUrl: string | null;
}

/**
 * Merge persisted public fields with configured content. Persisted values
 * always win; configured content fills gaps only for the exact clinic+doctor.
 */
export function resolveLeadDoctorPublicProfile(
  clinicSlug: string,
  doctor: PersistedLeadDoctor,
): ResolvedLeadDoctorProfile {
  const content = findClinicianPublicProfileContent(clinicSlug, doctor);
  return {
    id: doctor.id,
    name: doctor.name,
    credentials: clean(doctor.credentials),
    photoUrl: clean(doctor.photoUrl),
    specialization: clean(doctor.specialization) ?? content?.specialization ?? null,
    bio: clean(doctor.bio) ?? content?.bio ?? null,
    profileUrl: content?.profileUrl ?? null,
  };
}

/**
 * Clinic-scoped colour theme for the "Your Doctor" card. Defaults to the
 * platform's forest green + champagne gold; a clinic can opt into a palette
 * that matches its own approved print branding.
 */
export type ClinicianProfileTheme = 'forest' | 'royal';

const CLINIC_PROFILE_THEMES: Readonly<Record<string, ClinicianProfileTheme>> = {
  // Matches the clinic's royal-blue + gold assessment poster.
  'tressze-clinic': 'royal',
};

export function getClinicianProfileTheme(clinicSlug: string): ClinicianProfileTheme {
  return CLINIC_PROFILE_THEMES[clinicSlug] ?? 'forest';
}
