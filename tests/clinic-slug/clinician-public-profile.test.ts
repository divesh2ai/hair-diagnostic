import { describe, expect, it } from 'vitest';

import { getClinicianProfileTheme, resolveLeadDoctorPublicProfile } from '@/lib/clinics/clinicianPublicProfileContent';
import { toReadableAddress } from '@/components/clinic/ClinicianProfileCard';

const meha = {
  id: 'ccccd25260ceb50d1ea75751b',
  name: 'Mrs. Meha Mhatre',
  specialization: null,
  credentials: null,
  photoUrl: '/api/avatar/x.jpg',
  bio: null,
};

describe('resolveLeadDoctorPublicProfile', () => {
  it('fills Tressez Clinic lead doctor gaps from configured content', () => {
    const p = resolveLeadDoctorPublicProfile('tressze-clinic', meha);
    expect(p.name).toBe('Mrs. Meha Mhatre');
    expect(p.specialization).toBe('Certified trichologist');
    expect(p.bio).toMatch(/^Meha Mhatre founded Tressez/);
    expect(p.bio).toContain('She has been a board director');
    expect(p.profileUrl).toBe('https://tressez.com/about-us');
    expect(p.photoUrl).toBe('/api/avatar/x.jpg');
  });

  it('lets persisted (approved) profile fields win', () => {
    const p = resolveLeadDoctorPublicProfile('tressze-clinic', {
      ...meha,
      specialization: 'Trichologist & nutritionist',
      bio: 'Approved newer bio.',
    });
    expect(p.specialization).toBe('Trichologist & nutritionist');
    expect(p.bio).toBe('Approved newer bio.');
  });

  it('never shows the content for another clinic', () => {
    const p = resolveLeadDoctorPublicProfile('bala-clinic', meha);
    expect(p.bio).toBeNull();
    expect(p.profileUrl).toBeNull();
  });

  it('never shows the content for another clinician at the same clinic', () => {
    for (const other of [
      { ...meha, id: 'someone-else' },
      { ...meha, name: 'Dr. Someone Else' },
    ]) {
      const p = resolveLeadDoctorPublicProfile('tressze-clinic', other);
      expect(p.bio).toBeNull();
      expect(p.specialization).toBeNull();
      expect(p.profileUrl).toBeNull();
    }
  });
});

describe('toReadableAddress', () => {
  it('softens all-caps addresses and leaves mixed case alone', () => {
    expect(toReadableAddress('NEW POWER HOUSE ROAD, JODHPUR')).toBe('New Power House Road, Jodhpur');
    const mixed = '2/ Andrew Villa, Ice Factory Lane, Hill Road, Bandra, Mumbai';
    expect(toReadableAddress(mixed)).toBe(mixed);
  });
});

describe('getClinicianProfileTheme', () => {
  it('uses royal blue for Tressez and forest green for everyone else', () => {
    expect(getClinicianProfileTheme('tressze-clinic')).toBe('royal');
    expect(getClinicianProfileTheme('bala-clinic')).toBe('forest');
  });
});
