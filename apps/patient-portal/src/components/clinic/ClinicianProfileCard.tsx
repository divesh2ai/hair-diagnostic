'use client';

import { Fragment, useId, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Clock, Lock, MapPin, ShieldCheck, Stethoscope } from 'lucide-react';

import type { LeadDoctorPublicProfile } from '@/lib/clinics/getClinicLandingData';

import type { ClinicianProfileTheme } from '@/lib/clinics/clinicianPublicProfileContent';

interface Palette {
  cardBg: string;
  glow: string;
  border: string;
  line: string;
  gold: string;
  goldSoft: string;
  goldDeep: string;
  name: string;
  body: string;
  muted: string;
  photoShadow: string;
  chipBg: string;
  buttonInk: string;
  buttonShadow: string;
  /** Print-style ornaments: lotus crest, silk waves, gold ribbon and closing line. */
  ornate: boolean;
}

const PALETTES: Record<ClinicianProfileTheme, Palette> = {
  /* Platform default: dark forest green + champagne gold. */
  forest: {
    cardBg: 'linear-gradient(160deg, #10241A 0%, #0C1B12 100%)',
    glow: 'rgba(217,188,122,0.10)',
    border: 'rgba(219,197,140,0.28)',
    line: 'rgba(219,197,140,0.14)',
    gold: '#D9BC7A',
    goldSoft: '#F0DCA8',
    goldDeep: '#B8954F',
    name: '#F4EFE2',
    body: '#D8E0D5',
    muted: 'rgba(214,222,208,0.72)',
    photoShadow: '0 30px 70px -30px rgba(217,188,122,0.28)',
    chipBg: 'rgba(8,18,9,0.35)',
    buttonInk: '#1A2415',
    buttonShadow: '0 18px 50px -14px rgba(217,188,122,0.55)',
    ornate: false,
  },
  /* Royal blue + rich gold, for clinics whose print branding uses it. */
  royal: {
    cardBg: 'radial-gradient(120% 90% at 25% 10%, #1F3BC4 0%, #142A9E 35%, #0B1866 75%, #08104A 100%)',
    glow: 'rgba(240,200,110,0.14)',
    border: 'rgba(232,190,100,0.55)',
    line: 'rgba(232,190,100,0.45)',
    gold: '#E8BE64',
    goldSoft: '#FBE3A0',
    goldDeep: '#B98A33',
    name: '#FFFFFF',
    body: '#E6EBFA',
    muted: 'rgba(230,235,250,0.88)',
    photoShadow: '0 0 0 1px rgba(251,227,160,0.35), 0 0 38px -4px rgba(240,200,110,0.65), 0 30px 70px -28px rgba(0,0,0,0.6)',
    chipBg: 'rgba(6,12,60,0.40)',
    buttonInk: '#0E1A5C',
    buttonShadow: '0 0 0 1px rgba(251,227,160,0.5), 0 18px 50px -14px rgba(240,200,110,0.7)',
    ornate: true,
  },
};

const easeOut = [0.22, 1, 0.36, 1] as const;

/** Upper-case-only addresses ("H. NO. 119, NEW POWER HOUSE ROAD") read as shouting; soften them. */
export function toReadableAddress(address: string): string {
  const letters = address.replace(/[^A-Za-z]/g, '');
  if (!letters || letters !== letters.toUpperCase()) return address;
  return address.toLowerCase().replace(/(^|[\s,(/-])([a-z])/g, (_, p: string, c: string) => p + c.toUpperCase());
}

/** Small five-petal lotus used as a print-style crest. */
function Lotus({ color, className }: { color: string; className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 64 36" className={className} fill={color}>
      <path d="M32 2c5 6 7 13 7 19 0 6-3 10-7 13-4-3-7-7-7-13 0-6 2-13 7-19z" />
      <path d="M22 10c4 4 6 9 6 14 0 4-1 7-3 10-5-2-9-6-10-11-1-4 2-9 7-13z" opacity=".9" />
      <path d="M42 10c-4 4-6 9-6 14 0 4 1 7 3 10 5-2 9-6 10-11 1-4-2-9-7-13z" opacity=".9" />
      <path d="M10 18c5 1 9 5 11 9 1 3 2 5 2 7-6 0-12-2-15-7-1-3 0-6 2-9z" opacity=".75" />
      <path d="M54 18c-5 1-9 5-11 9-1 3-2 5-2 7 6 0 12-2 15-7 1-3 0-6-2-9z" opacity=".75" />
    </svg>
  );
}

function PortraitPlaceholder({ muted }: { muted: string }) {
  return (
    <div className="flex aspect-[4/5] w-full items-center justify-center">
      <Stethoscope className="h-14 w-14" style={{ color: muted }} aria-hidden />
    </div>
  );
}

/**
 * Doctor photograph. The src is a stored URL (served by /api/avatar); if it is
 * missing, deleted or unreachable, the placeholder replaces it instead of a
 * broken image.
 */
function DoctorPortrait({ src, name, muted }: { src: string; name: string; muted: string }) {
  const [failed, setFailed] = useState(false);
  if (failed) return <PortraitPlaceholder muted={muted} />;
  return (
    /* eslint-disable-next-line @next/next/no-img-element -- photo is served by /api/avatar, not a static asset */
    <img
      src={src}
      alt={`Portrait of ${name}`}
      width={360}
      height={450}
      loading="lazy"
      decoding="async"
      onError={() => setFailed(true)}
      className="aspect-[4/5] w-full object-cover object-top"
    />
  );
}

export interface ClinicianProfileCardProps {
  clinicName: string;
  clinicAddress: string | null;
  clinicTagline?: string | null;
  doctor: LeadDoctorPublicProfile | null;
  onStartAssessment: () => void;
  ctaLabel?: string;
  theme?: ClinicianProfileTheme;
}

const CHIPS = [
  { icon: Clock, label: '~3 minutes' },
  { icon: Lock, label: 'Private & encrypted' },
  { icon: ShieldCheck, label: 'Clinician-reviewed' },
];

/**
 * "Your Doctor" profile card for a clinic's patient landing page. Purely
 * presentational: every clinic passes its own lead clinician (resolved
 * server-side, clinic-scoped) so the photo and copy always belong together.
 */
export function ClinicianProfileCard({
  clinicName,
  clinicAddress,
  clinicTagline,
  doctor,
  onStartAssessment,
  ctaLabel = 'Start My Hair Assessment',
  theme = 'forest',
}: ClinicianProfileCardProps) {
  const t = PALETTES[theme];
  const uid = useId().replace(/:/g, '');
  const address = clinicAddress ? toReadableAddress(clinicAddress) : null;
  const goldText = {
    backgroundImage: `linear-gradient(180deg, ${t.goldSoft} 0%, ${t.gold} 55%, ${t.goldDeep} 100%)`,
    WebkitBackgroundClip: 'text',
    backgroundClip: 'text',
    color: 'transparent',
  } as const;

  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.8, ease: easeOut }}
      className="relative overflow-hidden rounded-[2rem] border font-[family-name:var(--font-jakarta)]"
      style={{
        borderColor: t.border,
        background: t.cardBg,
        boxShadow: '0 40px 90px -50px rgba(0,0,0,0.7)',
      }}
    >
      {/* Ambient light */}
      <div
        aria-hidden
        className="pointer-events-none absolute -right-32 -top-32 h-80 w-80 rounded-full blur-3xl"
        style={{ background: t.glow }}
      />

      {t.ornate && (
        <>
          {/* Silk sheen + corner gold arc */}
          <svg
            aria-hidden
            viewBox="0 0 1200 900"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-0 h-full w-full"
          >
            <defs>
              <linearGradient id={`${uid}-sheen`} x1="0" x2="1" y1="0" y2="1">
                <stop offset="0" stopColor="#5B7BFF" stopOpacity="0" />
                <stop offset="0.5" stopColor="#6F8CFF" stopOpacity="0.22" />
                <stop offset="1" stopColor="#5B7BFF" stopOpacity="0" />
              </linearGradient>
              <linearGradient id={`${uid}-arc`} x1="0" x2="1" y1="0" y2="0">
                <stop offset="0" stopColor={t.goldSoft} stopOpacity="0.95" />
                <stop offset="1" stopColor={t.gold} stopOpacity="0" />
              </linearGradient>
            </defs>
            <path d="M-50 520 C 260 380, 520 700, 1250 420 L 1250 560 C 600 820, 300 520, -50 650 Z" fill={`url(#${uid}-sheen)`} />
            <path d="M600 -40 C 820 120, 1000 60, 1250 200 L 1250 300 C 1000 160, 820 220, 600 40 Z" fill={`url(#${uid}-sheen)`} opacity="0.7" />
            <path d="M-20 180 C 40 80, 140 20, 280 -10" fill="none" stroke={`url(#${uid}-arc)`} strokeWidth="5" strokeLinecap="round" />
          </svg>
        </>
      )}

      <div className="relative px-6 pb-8 pt-9 sm:px-10 sm:pt-12 lg:px-14 lg:pt-14">
        <div
          className={
            'grid gap-9 md:items-center md:gap-12 ' +
            (doctor ? 'md:grid-cols-[minmax(0,300px)_1fr] lg:grid-cols-[minmax(0,360px)_1fr] lg:gap-14' : '')
          }
        >
          {doctor && (
            <div className="mx-auto w-full max-w-[320px] md:mx-0 md:max-w-none">
              <div
                className="relative overflow-hidden rounded-[1.75rem] p-[2px]"
                style={{
                  background: `linear-gradient(160deg, ${t.goldSoft} 0%, ${t.gold} 45%, ${t.goldDeep} 100%)`,
                  boxShadow: t.photoShadow,
                }}
              >
                <div className="overflow-hidden rounded-[calc(1.75rem-2px)]" style={{ background: t.cardBg }}>
                  {doctor.photoUrl ? (
                    /* Keyed by URL so a navigation to another clinic gets a fresh attempt. */
                    <DoctorPortrait key={doctor.photoUrl} src={doctor.photoUrl} name={doctor.name} muted={t.muted} />
                  ) : (
                    <PortraitPlaceholder muted={t.muted} />
                  )}
                </div>
              </div>
            </div>
          )}

          <div className="min-w-0 text-center md:text-left">
            <div className="flex items-center justify-center gap-4 md:justify-start">
              <span aria-hidden className="h-px w-10 sm:w-16" style={{ background: t.line }} />
              <p className="text-[12px] font-semibold uppercase tracking-[0.32em] sm:text-[13px]" style={{ color: t.gold }}>
                {doctor ? 'Your Doctor' : 'Your Clinic'}
              </p>
              <span aria-hidden className="h-px w-10 sm:w-16" style={{ background: t.line }} />
            </div>

            <h2
              className="mt-3 font-[family-name:var(--font-fraunces)] text-[36px] font-medium italic leading-[1.08] tracking-[-0.015em] [text-wrap:balance] md:text-[46px] lg:text-[56px]"
              style={{ color: t.name, textShadow: t.ornate ? '0 2px 24px rgba(0,0,0,0.35)' : undefined }}
            >
              {doctor ? doctor.name : clinicName}
            </h2>

            {doctor?.specialization && (
              <p className="mt-2 text-[17px] font-medium leading-snug sm:text-[18px]" style={{ color: t.body }}>
                {doctor.specialization}
              </p>
            )}
            {doctor?.credentials && (
              <p className="mt-1.5 text-[14px] leading-snug" style={{ color: t.muted }}>
                {doctor.credentials}
              </p>
            )}

            {doctor &&
              (t.ornate ? (
                <div className="mt-5 max-w-[460px] md:max-w-[440px] mx-auto md:mx-0">
                  <div className="flex items-end gap-3">
                    <span aria-hidden className="mb-1 h-px flex-1" style={{ background: `linear-gradient(90deg, transparent, ${t.line})` }} />
                    <Lotus color={t.gold} className="h-8 w-14" />
                    <span aria-hidden className="mb-1 h-px flex-1" style={{ background: `linear-gradient(90deg, ${t.line}, transparent)` }} />
                  </div>
                  <p
                    className="mt-1.5 text-center font-[family-name:var(--font-fraunces)] text-[26px] font-semibold uppercase leading-tight tracking-[0.08em] sm:text-[32px]"
                    style={goldText}
                  >
                    {clinicName}
                  </p>
                  <span
                    aria-hidden
                    className="mt-2 block h-px w-full"
                    style={{ background: `linear-gradient(90deg, transparent, ${t.line} 20%, ${t.line} 80%, transparent)` }}
                  />
                </div>
              ) : (
                <p className="mt-4 text-[14px] font-semibold uppercase tracking-[0.14em]" style={{ color: t.gold }}>
                  {clinicName}
                </p>
              ))}

            {doctor?.bio ? (
              <p className="mx-auto mt-5 max-w-[62ch] text-left text-[16px] leading-[1.7] md:mx-0" style={{ color: t.body }}>
                {doctor.bio}
              </p>
            ) : (
              clinicTagline && (
                <p className="mx-auto mt-6 max-w-[62ch] text-[16px] italic leading-[1.7] md:mx-0" style={{ color: t.body }}>
                  &ldquo;{clinicTagline}&rdquo;
                </p>
              )
            )}

            <div className="mt-5 flex flex-col items-center gap-4 md:items-start">
              {doctor?.profileUrl && (
                <a
                  href={doctor.profileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 border-b pb-1 text-[16px] font-semibold transition-colors focus-visible:rounded focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4"
                  style={{ color: t.goldSoft, borderColor: t.gold, outlineColor: t.gold }}
                >
                  View full profile
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden />
                  <span className="sr-only"> of {doctor.name} (opens in a new tab)</span>
                </a>
              )}

              {address && (
                <p className="inline-flex items-start gap-2 text-left text-[14px] leading-relaxed sm:text-[15px]" style={{ color: t.muted }}>
                  <MapPin className="mt-0.5 h-[18px] w-[18px] shrink-0" style={{ color: t.gold }} aria-hidden />
                  <span>{address}</span>
                </p>
              )}
            </div>

            <button
              type="button"
              onClick={onStartAssessment}
              className="group mt-7 inline-flex w-full items-center justify-center gap-3 rounded-full px-8 py-4 text-[17px] font-bold transition-all hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 sm:w-auto sm:min-w-[340px] sm:py-[18px] sm:text-[19px]"
              style={{
                background: `linear-gradient(180deg, ${t.goldSoft} 0%, ${t.gold} 55%, ${t.goldDeep} 100%)`,
                color: t.buttonInk,
                boxShadow: t.buttonShadow,
                outlineColor: t.gold,
              }}
            >
              {ctaLabel}
              <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" aria-hidden />
            </button>
          </div>
        </div>

        {/* Reassurance chips, centred across the full card */}
        <ul className="mt-9 flex flex-wrap items-center justify-center gap-3 text-[14px] sm:text-[15px]" style={{ color: t.body }}>
          {CHIPS.map(({ icon: Icon, label }, i) => (
            <Fragment key={label}>
              {i > 0 && (
                <li aria-hidden className="hidden h-8 w-px sm:block" style={{ background: t.line }} />
              )}
              <li
                className="inline-flex items-center gap-2 rounded-full border px-5 py-2"
                style={{ borderColor: t.ornate ? t.gold : t.line, background: t.chipBg }}
              >
                <Icon className="h-[18px] w-[18px]" style={{ color: t.gold }} aria-hidden />
                {label}
              </li>
            </Fragment>
          ))}
        </ul>
      </div>

      {t.ornate && (
        <div className="relative mt-2 pb-8 pt-14 text-center sm:pb-10 sm:pt-20">
          {/* Gold ribbon */}
          <svg
            aria-hidden
            viewBox="0 0 1200 140"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-x-0 top-0 h-16 w-full sm:h-24"
          >
            <defs>
              <linearGradient id={`${uid}-ribbon`} x1="0" x2="1" y1="0" y2="0">
                <stop offset="0" stopColor={t.goldDeep} />
                <stop offset="0.35" stopColor={t.goldSoft} />
                <stop offset="0.7" stopColor={t.gold} />
                <stop offset="1" stopColor={t.goldSoft} />
              </linearGradient>
            </defs>
            <path d="M0 40 C 260 0, 520 70, 760 50 S 1080 10, 1200 120 L 1200 132 C 1080 30, 900 74, 760 66 S 260 18, 0 60 Z" fill={`url(#${uid}-ribbon)`} />
            <path d="M0 74 C 300 34, 560 96, 800 80 S 1100 60, 1200 140" fill="none" stroke={t.gold} strokeOpacity="0.45" strokeWidth="1.5" />
          </svg>

          <p
            className="relative px-6 font-[family-name:var(--font-fraunces)] text-[24px] italic leading-tight sm:text-[32px]"
            style={{ color: t.name }}
          >
            Start your journey to
          </p>
          <p
            className="relative px-6 font-[family-name:var(--font-fraunces)] text-[30px] font-semibold italic leading-[1.15] [text-wrap:balance] sm:text-[52px]"
            style={goldText}
          >
            healthier, stronger hair
          </p>
          <div className="relative mx-auto mt-3 flex max-w-[420px] items-center gap-3 px-6">
            <span aria-hidden className="h-px flex-1" style={{ background: `linear-gradient(90deg, transparent, ${t.line})` }} />
            <Lotus color={t.gold} className="h-6 w-10" />
            <span aria-hidden className="h-px flex-1" style={{ background: `linear-gradient(90deg, ${t.line}, transparent)` }} />
          </div>
        </div>
      )}
    </motion.div>
  );
}
