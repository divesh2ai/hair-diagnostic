/**
 * Onboard two clinics into HairOS / Dr FACT, in staging or production:
 *
 *   Dr. Sonia Mangal — Myra Skin & Hair Solutions        /q/myra-skin-hair-solutions
 *   Dr. Alka Goel    — Dr Alka Goel Skin & Laser Clinic  /q/dr-alka-goel-skin-laser-clinic
 *
 * ── Data only ───────────────────────────────────────────────────────────────
 * The landing page, questionnaire, clinical pipeline, doctor dashboard, PDF
 * branding and super-admin views all resolve from the Clinic + Doctor rows by
 * slug / clinicId. Onboarding a clinic is one Clinic row and one primary Doctor
 * row. No component, route or clinical-engine change; no clinic id is
 * hardcoded anywhere. This script never creates patients, assessments,
 * consultations or orders, and never copies data between databases.
 *
 * ── Not the same person ─────────────────────────────────────────────────────
 * Dr. Sonia MANGAL (Myra) is unrelated to Dr. Sonia TEKCHANDANI (Tender Skin).
 * Doctors are matched on (clinicId, exact name) only — never fuzzily.
 *
 * ── Login email ─────────────────────────────────────────────────────────────
 * Doctor.email is the Google login identity. No confirmed address exists for
 * either doctor, so none is written. Production differs from staging here:
 *
 *   staging     Doctor.email is nullable  → stored as NULL
 *   production  Doctor.email is NOT NULL  → stored as a reserved placeholder,
 *               <name>+placeholder@hairos.invalid, the convention production
 *               already uses for every doctor without a confirmed address.
 *               `.invalid` is reserved (RFC 2606): it can never be a mailbox
 *               or a Google account, so nobody can sign in with it.
 *
 * Both are provisioningStatus = CONTACT_REQUIRED. When a confirmed address is
 * supplied (scripts/myra-alka-doctors.contacts.json, never committed), a rerun
 * replaces NULL or the placeholder — and only those — and moves the doctor to
 * READY_TO_INVITE. Invite only after that: acceptance binds the Doctor row whose
 * (clinicId, email) equals the invitation's email.
 *
 *   { "Dr. Sonia Mangal": { "email": "...", "phone": "+91..." } }
 *
 * ── No city is invented ─────────────────────────────────────────────────────
 * Clinic.region is required. No city was supplied, so it is "IN"; no branch
 * (ClinicLocation) is created.
 *
 * ── Guards ──────────────────────────────────────────────────────────────────
 *   --target=staging|production   required; must equal the configured database
 *   staging     assertSafeDatabaseTarget + positive staging-ref check
 *   production  additionally needs DANGEROUSLY_ALLOW_PRODUCTION_DB=yes-i-understand
 *               AND --confirm-production=pykoyxbleowxwechotth
 *   Writes need --apply; otherwise it is a dry run.
 *
 * ── Usage ───────────────────────────────────────────────────────────────────
 *   npx tsx scripts/onboard-myra-alka-clinics.ts --target=staging            # dry run
 *   npx tsx scripts/onboard-myra-alka-clinics.ts --target=staging --apply
 *   npx tsx scripts/onboard-myra-alka-clinics.ts --target=staging --verify
 *   DANGEROUSLY_ALLOW_PRODUCTION_DB=yes-i-understand \
 *     npx tsx scripts/onboard-myra-alka-clinics.ts --target=production \
 *       --confirm-production=pykoyxbleowxwechotth --apply
 *
 * Idempotent: clinics upsert on slug (an existing clinic is never renamed or
 * reconfigured), doctors match on (clinicId, exact name). It never moves a
 * doctor between clinics, never overwrites a real email, never demotes a
 * linked account and touches no other clinic.
 */

import { readFileSync } from "node:fs";
import { join } from "node:path";
import { PrismaClient, type DoctorProvisioningStatus } from "@prisma/client";
import {
  assertSafeDatabaseTarget,
  extractSupabaseRef,
  PRODUCTION_SUPABASE_REF,
  STAGING_SUPABASE_REF,
} from "../packages/shared/env/databaseTarget";
import { hasDashboardAccess } from "../apps/patient-portal/src/lib/doctor/provisioning";

const prisma = new PrismaClient();

type NewClinic = {
  doctor: string;
  clinicName: string;
  slug: string;
  /** Production placeholder local-part. Reserved domain, never deliverable. */
  placeholderLocal: string;
  /** Shown on the public "Your Doctor" card (credentials) and in admin (qualification). */
  qualification?: string;
};

export const CLINICS: readonly NewClinic[] = [
  {
    doctor: "Dr. Sonia Mangal",
    clinicName: "Myra Skin & Hair Solutions",
    slug: "myra-skin-hair-solutions",
    placeholderLocal: "dr.sonia.mangal.myra",
    qualification: "MBBS, MD (Gold Medalist)",
  },
  {
    doctor: "Dr. Alka Goel",
    clinicName: "Dr Alka Goel Skin & Laser Clinic",
    slug: "dr-alka-goel-skin-laser-clinic",
    placeholderLocal: "dr.alka.goel.skin-laser",
  },
];

const PLACEHOLDER_DOMAIN = "hairos.invalid";
const placeholderEmail = (c: NewClinic) => `${c.placeholderLocal}+placeholder@${PLACEHOLDER_DOMAIN}`;
const isPlaceholder = (email: string | null | undefined) =>
  !email || email.toLowerCase().endsWith(`@${PLACEHOLDER_DOMAIN}`);

const PROVISIONING_SOURCE = "onboard-myra-alka-2026-12";
const CONTACTS_FILE = join(__dirname, "myra-alka-doctors.contacts.json");

type Target = "staging" | "production";
type Contact = { email?: string; phone?: string };

function arg(name: string): string | undefined {
  const hit = process.argv.find((a) => a.startsWith(`--${name}=`));
  return hit?.slice(name.length + 3);
}

function guard(): Target {
  const target = arg("target");
  if (target !== "staging" && target !== "production") {
    throw new Error("--target=staging or --target=production is required.");
  }
  // Refuses production unless the explicit override env var is set.
  assertSafeDatabaseTarget(process.env, "onboard-myra-alka-clinics");

  const ref =
    extractSupabaseRef(process.env.DATABASE_URL) ??
    extractSupabaseRef(process.env.NEXT_PUBLIC_SUPABASE_URL);
  const expected = target === "production" ? PRODUCTION_SUPABASE_REF : STAGING_SUPABASE_REF;
  if (ref !== expected) {
    throw new Error(`--target=${target} expects project ${expected}, but DATABASE_URL resolves to ${ref ?? "a non-Supabase database"}.`);
  }
  if (target === "production" && arg("confirm-production") !== PRODUCTION_SUPABASE_REF) {
    throw new Error(`Production needs --confirm-production=${PRODUCTION_SUPABASE_REF}.`);
  }
  return target;
}

function loadContacts(): Map<string, Contact> {
  const map = new Map<string, Contact>();
  let raw: string;
  try {
    raw = readFileSync(CONTACTS_FILE, "utf8");
  } catch {
    return map;
  }
  const known = new Set(CLINICS.map((c) => c.doctor));
  for (const [name, value] of Object.entries(JSON.parse(raw) as Record<string, Contact>)) {
    if (!known.has(name)) throw new Error(`${CONTACTS_FILE} names "${name}", who is not in this onboarding set.`);
    const email = value.email?.trim().toLowerCase();
    const phone = value.phone?.trim();
    if (email && isPlaceholder(email)) throw new Error(`${name}: a placeholder is not a confirmed contact.`);
    if (email || phone) map.set(name, { email: email || undefined, phone: phone || undefined });
  }
  return map;
}

async function apply(target: Target, contacts: Map<string, Contact>) {
  for (const c of CLINICS) {
    await prisma.$transaction(async (tx) => {
      // An existing clinic is left exactly as it is (empty update).
      const clinic = await tx.clinic.upsert({
        where: { slug: c.slug },
        update: {},
        create: { name: c.clinicName, slug: c.slug, region: "IN" },
      });
      if (clinic.name !== c.clinicName) {
        throw new Error(`Slug ${c.slug} already belongs to "${clinic.name}". Refusing to continue.`);
      }

      const contact = contacts.get(c.doctor);
      const existing = await tx.doctor.findFirst({
        where: { clinicId: clinic.id, name: c.doctor, deletedAt: null },
      });

      if (contact?.email) {
        const owner = await tx.doctor.findFirst({ where: { email: contact.email } });
        if (owner && owner.id !== existing?.id) {
          throw new Error(`${c.doctor}: that email already belongs to doctor ${owner.id} (clinic ${owner.clinicId}).`);
        }
      }

      // Email: a confirmed address replaces NULL or the placeholder only.
      const currentEmail = existing?.email ?? null;
      const email =
        contact?.email && isPlaceholder(currentEmail)
          ? contact.email
          : existing
            ? currentEmail
            : target === "production"
              ? placeholderEmail(c)
              : null;
      const phone = existing?.phone ?? contact?.phone ?? null;
      const hasRealContact = (!!email && !isPlaceholder(email)) || !!phone;
      const linked = !!(existing?.supabaseUserId || existing?.supabasePhoneUserId);
      const status = (linked ? "ACTIVE" : hasRealContact ? "READY_TO_INVITE" : "CONTACT_REQUIRED") as DoctorProvisioningStatus;

      const profile = c.qualification
        ? {
            credentials: existing?.credentials || c.qualification,
            qualification: existing?.qualification || c.qualification,
          }
        : {};

      if (existing) {
        await tx.doctor.update({
          where: { id: existing.id },
          data: { email, phone, provisioningStatus: status, ...profile },
        });
      } else {
        await tx.doctor.create({
          data: {
            name: c.doctor,
            clinicId: clinic.id,
            isPrimary: true,
            email,
            phone,
            provisioningStatus: status,
            provisioningSource: PROVISIONING_SOURCE,
            provisionedAt: new Date(),
            ...profile,
          },
        });
      }
    });
    console.log(`  ✓ ${c.clinicName}`);
  }
}

async function report() {
  console.log("\nClinic | id | active | Doctor | doctor id | provisioning | email | dashboard | assessments | consultations | last assessment");
  for (const { slug } of CLINICS) {
    const clinic = await prisma.clinic.findUnique({
      where: { slug },
      include: {
        doctors: { where: { deletedAt: null } },
        _count: { select: { assessments: true, consultations: true } },
      },
    });
    if (!clinic) {
      console.log(`  (absent) ${slug}`);
      continue;
    }
    const last = await prisma.assessment.findFirst({
      where: { clinicId: clinic.id },
      orderBy: { createdAt: "desc" },
      select: { createdAt: true },
    });
    for (const d of clinic.doctors.length ? clinic.doctors : [null]) {
      console.log(
        `  ${clinic.name} | ${clinic.id} | ${clinic.isActive && clinic.status === "ACTIVE" ? "YES" : "NO"} | ` +
          `${d?.name ?? "(no doctor)"} | ${d?.id ?? "-"} | ${d?.provisioningStatus ?? "-"} | ` +
          `${!d?.email ? "none" : isPlaceholder(d.email) ? "placeholder" : "confirmed"} | ` +
          `${d && hasDashboardAccess(d) ? "LINKED" : "pending"} | ${clinic._count.assessments} | ` +
          `${clinic._count.consultations} | ${last?.createdAt.toISOString() ?? "-"}`,
      );
    }
  }
}

async function main() {
  const target = guard();
  if (!process.argv.includes("--verify")) {
    const contacts = loadContacts();
    if (process.argv.includes("--apply")) {
      console.log(`Applying to ${target}…`);
      await apply(target, contacts);
    } else {
      console.log(`DRY RUN against ${target} — nothing written. Re-run with --apply.`);
      for (const c of CLINICS) {
        const ct = contacts.get(c.doctor);
        const login = ct?.email ?? (target === "production" ? `${placeholderEmail(c)} (placeholder)` : "(none)");
        console.log(`  ${c.doctor} → ${c.clinicName} (/q/${c.slug})  login: ${login}`);
      }
    }
  }
  await report();
}

main()
  .catch((e) => {
    console.error(e instanceof Error ? e.message : e);
    process.exitCode = 1;
  })
  .finally(() => prisma.$disconnect());
