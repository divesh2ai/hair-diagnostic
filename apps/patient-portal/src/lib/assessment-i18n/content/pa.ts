/**
 * Punjabi (Gurmukhi) content pack for the hair assessment protocol.
 *
 * ─────────────────────────────────────────────────────────────────────────────
 * READ THIS BEFORE EDITING
 *
 * Every key in `options` is a canonical ANSWER CODE — the protocol's
 * `SchemaOption.value`, which the runtime stores in `answers` and every
 * clinical engine downstream reads. Some of these codes contain literal `\n`
 * (the original HTML questionnaire baked line breaks into the value). The keys
 * must match those strings byte-for-byte, newlines included, or the Punjabi
 * label silently falls back to English.
 *
 * NEVER translate a key. Only ever translate the value.
 *
 * `tests/localisation/assessment-locales.test.ts` asserts that every question
 * and every option in the live protocol has a key here, and that no key here is
 * orphaned — so a protocol edit that renames an option fails the suite instead
 * of quietly degrading Punjabi to English.
 *
 * Clinically loaded wording (pregnancy, miscarriage, PCOS, thyroid, diabetes,
 * GLP-1, menopause, anaemia, alopecia, psoriasis …) preserves the exact English
 * clinical intent and is flagged for native clinical review in
 * docs/localisation/assessment-pa-review.md — the label is presentation only
 * and never changes the answer code the engine reads.
 * ─────────────────────────────────────────────────────────────────────────────
 */

import type { AssessmentContentPack } from '../types';

export const paContent: AssessmentContentPack = {
  sections: {
    S1_PATIENT_IDENTITY: {
      title: 'ਤੁਹਾਡੇ ਬਾਰੇ',
      body: 'ਤੁਹਾਡੇ ਬਾਰੇ ਕੁਝ ਜਾਣਕਾਰੀ ਸਾਨੂੰ ਤੁਹਾਡਾ ਮੁਲਾਂਕਣ ਵਧੇਰੇ ਸਹੀ ਢੰਗ ਨਾਲ ਕਰਨ ਵਿੱਚ ਮਦਦ ਕਰੇਗੀ।',
    },
    S2_HAIR_LOSS_ASSESSMENT: {
      title: 'ਵਾਲਾਂ ਦਾ ਇਤਿਹਾਸ',
      body: 'ਇਹ ਸਵਾਲ ਇਹ ਸਮਝਣ ਵਿੱਚ ਮਦਦ ਕਰਦੇ ਹਨ ਕਿ ਤੁਹਾਡੇ ਵਾਲ ਕਿਸ ਤਰ੍ਹਾਂ ਅਤੇ ਕਿੰਨੀ ਤੇਜ਼ੀ ਨਾਲ ਝੜ ਰਹੇ ਹਨ।',
    },
    S3_SCALP_CONDITION: {
      title: 'ਲੱਛਣ',
      body: 'ਸਿਰ ਦੀ ਚਮੜੀ ਅਕਸਰ ਵਾਲ ਝੜਨ ਦਾ ਅਣਡਿੱਠਾ ਕਾਰਨ ਹੁੰਦੀ ਹੈ। ਅੱਗੇ ਕੁਝ ਛੋਟੇ ਸਵਾਲ ਹਨ।',
    },
    S4_MEDICAL_HISTORY: {
      title: 'ਜੀਵਨ ਸ਼ੈਲੀ',
      body: 'ਨੀਂਦ, ਤਣਾਅ ਅਤੇ ਰੋਜ਼ਾਨਾ ਦੀਆਂ ਆਦਤਾਂ ਵਾਲਾਂ ਦੇ ਵਾਧੇ ਨੂੰ ਪ੍ਰਭਾਵਿਤ ਕਰਦੀਆਂ ਹਨ।',
    },
    S5_NUTRITION_AND_DIET: {
      title: 'ਪੋਸ਼ਣ, ਖੁਰਾਕ ਅਤੇ ਟ੍ਰੀਟਮੈਂਟ',
      body: 'ਪੋਸ਼ਣ ਦੀ ਕਮੀ ਵੀ ਵਾਲ ਝੜਨ ਦਾ ਕਾਰਨ ਬਣ ਸਕਦੀ ਹੈ।',
    },
    S6_GRADE_AND_ADDITIONAL: {
      title: 'ਪੂਰੀ ਤਸਵੀਰ',
      body: 'ਤੁਹਾਡੇ ਵਾਲਾਂ ਦਾ ਪ੍ਰੋਫਾਈਲ ਪੂਰਾ ਕਰਨ ਲਈ ਕੁਝ ਆਖਰੀ ਸਵਾਲ।',
    },
  },

  questions: {
    // ── S1 · Patient identity ────────────────────────────────────────────────
    name: {
      title: 'ਤੁਹਾਡਾ ਪੂਰਾ ਨਾਂ ਕੀ ਹੈ?',
      placeholder: 'ਤੁਹਾਡਾ ਪੂਰਾ ਨਾਂ',
    },
    age: {
      title: 'ਤੁਹਾਡੀ ਉਮਰ ਕਿੰਨੀ ਹੈ?',
      placeholder: 'ਉਮਰ (ਸਾਲਾਂ ਵਿੱਚ)',
    },
    goal: {
      title: 'ਵਾਲਾਂ ਬਾਰੇ ਆਪਣੀ ਸਮੱਸਿਆ ਚੁਣੋ।',
      exclusivityToast:
        'ਹੁਣ ਸਿਰਫ਼ ਨਵੇਂ ਵਾਲ ਉਗਾਉਣ ’ਤੇ ਧਿਆਨ ਰਹੇਗਾ — ਜਾਰੀ ਵਾਲ ਝੜਨ ਦਾ ਵਿਸ਼ਲੇਸ਼ਣ ਹਟਾ ਦਿੱਤਾ ਗਿਆ ਹੈ।',
      options: {
        'Reduce hair fall and improve growth':
          'ਵਾਲ ਝੜਨਾ ਘੱਟ ਹੋਵੇ ਅਤੇ ਵਾਲਾਂ ਦੀ ਗੁਣਵੱਤਾ ਤੇ ਵਾਧਾ ਸੁਧਰੇ',
        'Hair fall is stopped but needs to regrow lost hair':
          'ਵਾਲ ਝੜਨਾ ਰੁਕ ਗਿਆ ਹੈ, ਪਰ ਵਾਲਾਂ ਦੀ ਵਾਧਾ ਅਤੇ ਗੁਣਵੱਤਾ ਸੁਧਾਰਨੀ ਹੈ',
        'Early greying of hair': 'ਘੱਟ ਉਮਰ ਵਿੱਚ ਵਾਲ ਸਫ਼ੇਦ ਹੋਣਾ',
      },
    },
    sex: {
      title: 'ਤੁਹਾਡਾ ਲਿੰਗ ਕੀ ਹੈ?',
      options: {
        Male: 'ਪੁਰਸ਼',
        Female: 'ਔਰਤ',
        Other: 'ਹੋਰ',
      },
    },

    // ── S2 · Hair loss assessment ────────────────────────────────────────────
    duration: {
      title: 'ਤੁਹਾਡੇ ਵਾਲ ਕਿੰਨੇ ਸਮੇਂ ਤੋਂ ਝੜ ਰਹੇ ਹਨ?',
      options: {
        '1–3 months': '1–3 ਮਹੀਨੇ',
        '3–6 months': '3–6 ਮਹੀਨੇ',
        '6–12 months': '6–12 ਮਹੀਨੇ',
        'More than 1 year': '1 ਸਾਲ ਤੋਂ ਵੱਧ',
      },
    },
    count: {
      title: 'ਰੋਜ਼ਾਨਾ ਕਿੰਨੇ ਵਾਲ ਝੜਦੇ ਹਨ?',
      options: {
        '~20–50 strands\n(Normal range)': 'ਲਗਭਗ 20–50 ਵਾਲ (ਸਧਾਰਨ)',
        '~50–100 strands\n(Noticeable)': 'ਲਗਭਗ 50–100 ਵਾਲ (ਸਾਫ਼ ਨਜ਼ਰ ਆਉਂਦਾ ਹੈ)',
        '100+ strands\n(Heavy loss)': '100 ਤੋਂ ਵੱਧ ਵਾਲ (ਬਹੁਤ ਜ਼ਿਆਦਾ)',
        'Just thinning,\nno visible fall': 'ਵਾਲ ਪਤਲੇ ਹੋ ਰਹੇ ਹਨ, ਝੜਦੇ ਨਜ਼ਰ ਨਹੀਂ ਆਉਂਦੇ',
      },
    },
    hairtype: {
      title: 'ਵਾਲ ਕਿਸ ਤਰ੍ਹਾਂ ਝੜ ਰਹੇ ਹਨ?',
      options: {
        'Full-length hairs\nwith white bulb': 'ਪੂਰੇ ਲੰਮੇ ਵਾਲ, ਜੜ੍ਹ ਕੋਲ ਚਿੱਟਾ ਬਲਬ ਹੋਵੇ',
        'Hair on pillow /\nfloor / shower': 'ਸਿਰਹਾਣੇ, ਫਰਸ਼ ਜਾਂ ਨਹਾਉਣ ਵੇਲੇ ਵਾਲ ਡਿੱਗਣਾ',
        'Widening parting\nor thinning': 'ਮਾਂਗ ਚੌੜੀ ਹੋਣਾ ਜਾਂ ਵਾਲ ਪਤਲੇ ਹੋਣਾ',
        'Circular bald\npatches/\nCoin-sized\nbald spots': 'ਗੋਲ ਗੰਜੇ ਧੱਬੇ / ਸਿੱਕੇ ਜਿੰਨੇ ਗੰਜੇ ਥਾਂ',
        'None of the above': 'ਇਹਨਾਂ ਵਿੱਚੋਂ ਕੋਈ ਨਹੀਂ',
      },
    },

    // ── S3 · Scalp condition ─────────────────────────────────────────────────
    scalp: {
      title: 'ਇਸ ਵੇਲੇ ਤੁਹਾਡੇ ਸਿਰ ਦੀ ਚਮੜੀ ਕਿਹੋ ਜਿਹੀ ਹੈ?',
      options: {
        'Dandruff / white flakes': 'ਡੈਂਡਰਫ਼ / ਸਿੱਕਰੀ (ਚਿੱਟੇ ਫੰਬੇ)',
        'Dandruff + Itching + White flakes': 'ਡੈਂਡਰਫ਼ + ਖੁਜਲੀ + ਚਿੱਟੀ ਸਿੱਕਰੀ',
        'Oily scalp': 'ਸਿਰ ਦੀ ਚਮੜੀ ਤੇਲ ਵਾਲੀ',
        'Dry scalp': 'ਸਿਰ ਦੀ ਚਮੜੀ ਖੁਸ਼ਕ',
        'Redness or irritation': 'ਲਾਲੀ ਜਾਂ ਜਲਣ',
        'Boils or pimples': 'ਫੋੜੇ ਜਾਂ ਮੁਹਾਸੇ',
        'Burning sensation': 'ਜਲਣ ਮਹਿਸੂਸ ਹੋਣਾ',
        'Normal scalp': 'ਸਧਾਰਨ — ਕੋਈ ਤਕਲੀਫ਼ ਨਹੀਂ',
        'Psoriasis / Inflammation': 'ਚੰਬਲ (ਸੋਰਾਇਸਿਸ) / ਸੋਜ',
      },
    },

    // ── S4 · Medical history & causes ────────────────────────────────────────
    cause: {
      title: 'ਤੁਹਾਡੇ ਖ਼ਿਆਲ ਵਿੱਚ ਵਾਲ ਝੜਨ ਦਾ ਕਾਰਨ ਕੀ ਹੋ ਸਕਦਾ ਹੈ?',
      options: {
        'Stress / Anxiety / Depression': 'ਤਣਾਅ / ਚਿੰਤਾ / ਉਦਾਸੀ',
        'Genetics / Family history': 'ਅਨੁਵੰਸ਼ਿਕ / ਘਰ ਵਿੱਚ ਇਹ ਸਮੱਸਿਆ ਹੋਣਾ',
        'Nutritional deficiencies': 'ਪੋਸ਼ਕ ਤੱਤਾਂ ਦੀ ਕਮੀ',
        'Medication / Recent Illness / Surgery': 'ਕੋਈ ਦਵਾਈ / ਹਾਲ ਦੀ ਬਿਮਾਰੀ / ਆਪਰੇਸ਼ਨ',
        'Post partum — still feeding': 'ਜਣੇਪੇ ਤੋਂ ਬਾਅਦ — ਹਾਲੇ ਦੁੱਧ ਚੁੰਘਾ ਰਹੇ ਹੋ',
        'Post partum — not feeding': 'ਜਣੇਪੇ ਤੋਂ ਬਾਅਦ — ਦੁੱਧ ਨਹੀਂ ਚੁੰਘਾ ਰਹੇ',
        'Hair pulling habit (Trichotillomania)': 'ਵਾਲ ਖਿੱਚਣ ਦੀ ਆਦਤ (ਟ੍ਰਾਈਕੋਟਿਲੋਮੇਨੀਆ)',
        'Hard water': 'ਖਾਰਾ ਪਾਣੀ (ਹਾਰਡ ਵਾਟਰ)',
        'Post GLP-1 receptor agonist (hair loss within 6 months)':
          'GLP-1 ਭਾਰ ਘਟਾਉਣ ਵਾਲੀ ਦਵਾਈ ਤੋਂ ਬਾਅਦ — 6 ਮਹੀਨਿਆਂ ਦੇ ਅੰਦਰ ਵਾਲ ਝੜਨਾ',
        'Post GLP-1 receptor agonist (hair loss after 6 months)':
          'GLP-1 ਭਾਰ ਘਟਾਉਣ ਵਾਲੀ ਦਵਾਈ ਤੋਂ ਬਾਅਦ — 6 ਮਹੀਨਿਆਂ ਬਾਅਦ ਵਾਲ ਝੜਨਾ',
        'Post crash diet': 'ਤੇਜ਼ੀ ਨਾਲ ਭਾਰ ਘਟਣਾ / ਕ੍ਰੈਸ਼ ਡਾਈਟ',
        'Not sure': 'ਪਤਾ ਨਹੀਂ',
        'None of the above': 'ਇਹਨਾਂ ਵਿੱਚੋਂ ਕੋਈ ਨਹੀਂ',
      },
    },
    immunity: {
      title: 'ਕੀ ਤੁਹਾਨੂੰ ਪ੍ਰਤੀਰੋਧਕ ਸ਼ਕਤੀ ਜਾਂ ਚਮੜੀ ਨਾਲ ਜੁੜੀ ਕੋਈ ਸਮੱਸਿਆ ਹੈ?',
      options: {
        'Frequent infections / cold / fever': 'ਵਾਰ-ਵਾਰ ਇਨਫੈਕਸ਼ਨ / ਜ਼ੁਕਾਮ / ਬੁਖ਼ਾਰ',
        Allergies: 'ਐਲਰਜੀ',
        Asthma: 'ਦਮਾ (ਅਸਥਮਾ)',
        'Skin rashes or eczema': 'ਚਮੜੀ ’ਤੇ ਧੱਫੜ ਜਾਂ ਐਕਜ਼ੀਮਾ',
        'Recurrent Acne / Acne prone skin': 'ਵਾਰ-ਵਾਰ ਮੁਹਾਸੇ / ਮੁਹਾਸਿਆਂ ਵਾਲੀ ਚਮੜੀ',
        'Alopecia Areata (circular patches)': 'ਐਲੋਪੇਸ਼ੀਆ ਏਰੀਆਟਾ (ਗੋਲ ਗੰਜੇ ਧੱਬੇ)',
        'Mouth ulcers': 'ਮੂੰਹ ਵਿੱਚ ਛਾਲੇ',
        'None of the above': 'ਇਹਨਾਂ ਵਿੱਚੋਂ ਕੋਈ ਨਹੀਂ',
      },
    },
    lifestyle: {
      title: 'ਤੁਹਾਡੀ ਜੀਵਨ ਸ਼ੈਲੀ ਕਿਹੋ ਜਿਹੀ ਹੈ?',
      options: {
        'Smoking / Vaping': 'ਸਿਗਰਟ / ਵੇਪਿੰਗ',
        'Alcohol (8–10×/month)': 'ਸ਼ਰਾਬ (ਮਹੀਨੇ ਵਿੱਚ 8–10 ਵਾਰ)',
        'Bodybuilding / Heavy gym': 'ਬਾਡੀਬਿਲਡਿੰਗ / ਭਾਰੀ ਜਿਮ',
        'Obesity / Sedentary / Struggle to lose weight / Slowly gaining weight':
          'ਮੋਟਾਪਾ / ਭਾਰ ਘਟਾਉਣ ਵਿੱਚ ਮੁਸ਼ਕਲ',
        'Erratic / Outside eating (3–4×/week)':
          'ਖਾਣੇ ਦਾ ਵੇਲਾ ਅਨਿਯਮਿਤ / ਬਾਹਰ ਦਾ ਖਾਣਾ (ਹਫ਼ਤੇ ਵਿੱਚ 3–4 ਵਾਰ)',
        'Night shift work': 'ਰਾਤ ਦੀ ਸ਼ਿਫ਼ਟ ਦਾ ਕੰਮ',
        'Frequent flying': 'ਵਾਰ-ਵਾਰ ਹਵਾਈ ਸਫ਼ਰ',
        'None of the above': 'ਇਹਨਾਂ ਵਿੱਚੋਂ ਕੋਈ ਨਹੀਂ',
      },
    },
    thyroid: {
      title: 'ਕੀ ਇਹਨਾਂ ਵਿੱਚੋਂ ਕੋਈ ਸਮੱਸਿਆ ਤੁਹਾਨੂੰ ਹੈ?',
      exclusivityToast: 'ਇਹ ਵਿਕਲਪ ਪਿਛਲੇ ਵਿਕਲਪ ਦੇ ਉਲਟ ਹੈ, ਇਸ ਲਈ ਪਿਛਲਾ ਹਟਾ ਦਿੱਤਾ ਗਿਆ ਹੈ।',
      options: {
        Hypothyroidism: 'ਹਾਈਪੋਥਾਇਰਾਇਡ (ਥਾਇਰਾਇਡ ਘੱਟ)',
        Hyperthyroidism: 'ਹਾਈਪਰਥਾਇਰਾਇਡ (ਥਾਇਰਾਇਡ ਵੱਧ)',
        'Pre diabetes': 'ਪ੍ਰੀ-ਡਾਇਬਟੀਜ਼ (ਸ਼ੂਗਰ ਵਧਣ ਦੀ ਸ਼ੁਰੂਆਤ)',
        Diabetes: 'ਸ਼ੂਗਰ (ਡਾਇਬਟੀਜ਼)',
        'Not Applicable': 'ਇਹਨਾਂ ਵਿੱਚੋਂ ਕੋਈ ਨਹੀਂ',
      },
    },
    medical: {
      title: 'ਕੀ ਤੁਸੀਂ ਕਿਸੇ ਪੁਰਾਣੀ ਬਿਮਾਰੀ ਦਾ ਇਲਾਜ ਕਰਵਾ ਰਹੇ ਹੋ?',
      options: {
        'Yes, currently on medication': 'ਹਾਂ, ਇਸ ਵੇਲੇ ਦਵਾਈਆਂ ਚੱਲ ਰਹੀਆਂ ਹਨ',
        'No, no chronic conditions': 'ਨਹੀਂ, ਕੋਈ ਪੁਰਾਣੀ ਬਿਮਾਰੀ ਨਹੀਂ',
      },
    },
    medical_detail: {
      title: 'ਦੱਸੋ ਕਿ ਕਿਸ ਬਿਮਾਰੀ ਦਾ ਇਲਾਜ ਚੱਲ ਰਿਹਾ ਹੈ ਅਤੇ ਤੁਸੀਂ ਕਿਹੜੀਆਂ ਦਵਾਈਆਂ ਲੈਂਦੇ ਹੋ:',
      placeholder: 'ਜਿਵੇਂ — ਥਾਇਰਾਇਡ, ਸ਼ੂਗਰ, ਬੀਪੀ; ਦਵਾਈਆਂ — ਮੈਟਫੋਰਮਿਨ, ਲੇਵੋਥਾਇਰੋਕਸਿਨ…',
    },
    hormonal: {
      title: 'ਕੀ ਤੁਹਾਨੂੰ ਹਾਰਮੋਨ ਜਾਂ ਔਰਤਾਂ ਦੀ ਸਿਹਤ ਨਾਲ ਜੁੜੀ ਕੋਈ ਸਮੱਸਿਆ ਹੈ?',
      exclusivityToast: 'ਇਹ ਸਥਿਤੀ ਪਿਛਲੇ ਵਿਕਲਪ ਨਾਲ ਮੇਲ ਨਹੀਂ ਖਾਂਦੀ, ਇਸ ਲਈ ਪਿਛਲਾ ਹਟਾ ਦਿੱਤਾ ਗਿਆ ਹੈ।',
      options: {
        'PCOS / PCOD only': 'ਪੀਸੀਓਐਸ / ਪੀਸੀਓਡੀ',
        Endometriosis: 'ਐਂਡੋਮੈਟ੍ਰਿਓਸਿਸ',
        'Heavy bleeding periods': 'ਮਾਹਵਾਰੀ ਵਿੱਚ ਜ਼ਿਆਦਾ ਖ਼ੂਨ ਆਉਣਾ',
        'Currently pregnant': 'ਇਸ ਵੇਲੇ ਗਰਭਵਤੀ ਹਾਂ',
        'Post-delivery or breastfeeding': 'ਜਣੇਪੇ ਤੋਂ ਬਾਅਦ ਜਾਂ ਦੁੱਧ ਚੁੰਘਾ ਰਹੇ ਹੋ',
        Miscarriage: 'ਗਰਭਪਾਤ',
        'Peri-menopause': 'ਮਾਹਵਾਰੀ ਬੰਦ ਹੋਣ ਦੀ ਸ਼ੁਰੂਆਤ (ਪੈਰੀ-ਮੈਨੋਪੌਜ਼)',
        'Post-menopause': 'ਮਾਹਵਾਰੀ ਬੰਦ ਹੋਣ ਤੋਂ ਬਾਅਦ',
        'Hormone Replacement Therapy (HRT)': 'ਹਾਰਮੋਨ ਰਿਪਲੇਸਮੈਂਟ ਥੈਰੇਪੀ (HRT)',
        'Post-hysterectomy': 'ਬੱਚੇਦਾਨੀ ਕੱਢਣ ਤੋਂ ਬਾਅਦ',
        'None of the above': 'ਇਹਨਾਂ ਵਿੱਚੋਂ ਕੋਈ ਨਹੀਂ',
      },
    },

    // ── S5 · Nutrition, diet & treatments ────────────────────────────────────
    gut: {
      title: 'ਕੀ ਤੁਹਾਨੂੰ ਪੇਟ ਜਾਂ ਪਾਚਨ ਨਾਲ ਜੁੜੀ ਕੋਈ ਸਮੱਸਿਆ ਹੈ?',
      options: {
        'Bloating / gas': 'ਪੇਟ ਫੁੱਲਣਾ / ਗੈਸ',
        Constipation: 'ਕਬਜ਼',
        "IBS / Crohn's": 'ਆਈਬੀਐਸ / ਕ੍ਰੋਨਜ਼',
        'Acid reflux\n(heartburn) /\nGERD\n(Chronic Heartburn)':
          'ਐਸੀਡਿਟੀ, ਛਾਤੀ ਵਿੱਚ ਜਲਣ / GERD (ਲਗਾਤਾਰ ਜਲਣ)',
        Indigestion: 'ਬਦਹਜ਼ਮੀ',
        'No gut issues': 'ਪੇਟ ਨਾਲ ਜੁੜੀ ਕੋਈ ਸਮੱਸਿਆ ਨਹੀਂ',
      },
    },
    deficiency: {
      title: 'ਕੀ ਜਾਂਚ ਵਿੱਚ ਪੋਸ਼ਕ ਤੱਤਾਂ ਦੀ ਕੋਈ ਕਮੀ ਮਿਲੀ ਹੈ?',
      options: {
        'Iron / Anaemia': 'ਆਇਰਨ ਦੀ ਕਮੀ / ਅਨੀਮੀਆ (ਖ਼ੂਨ ਦੀ ਕਮੀ)',
        'Vitamin D3': 'ਵਿਟਾਮਿਨ D3',
        'Vitamin B12': 'ਵਿਟਾਮਿਨ B12',
        'None / Not tested': 'ਕੋਈ ਨਹੀਂ / ਜਾਂਚ ਨਹੀਂ ਕਰਵਾਈ',
      },
    },
    diet: {
      title: 'ਤੁਹਾਡੀ ਖੁਰਾਕ ਕਿਹੋ ਜਿਹੀ ਹੈ?',
      options: {
        'Normal diet': 'ਆਮ ਖੁਰਾਕ',
        Vegetarian: 'ਸ਼ਾਕਾਹਾਰੀ',
        Vegan: 'ਵੀਗਨ (ਕੋਈ ਵੀ ਜਾਨਵਰ ਤੋਂ ਬਣੀ ਚੀਜ਼ ਨਹੀਂ)',
        'Non-vegetarian': 'ਮਾਸਾਹਾਰੀ',
        Pescatarian: 'ਸ਼ਾਕਾਹਾਰੀ, ਪਰ ਮੱਛੀ ਖਾਂਦੇ ਹੋ',
        'High protein diet': 'ਹਾਈ-ਪ੍ਰੋਟੀਨ ਖੁਰਾਕ',
        'Irregular / poor diet': 'ਅਨਿਯਮਿਤ ਜਾਂ ਕਮਜ਼ੋਰ ਖੁਰਾਕ',
        'Crash Diet / Keto / IF': 'ਕ੍ਰੈਸ਼ ਡਾਈਟ / ਕੀਟੋ / ਇੰਟਰਮਿਟੈਂਟ ਫਾਸਟਿੰਗ',
        'None of the above': 'ਇਹਨਾਂ ਵਿੱਚੋਂ ਕੋਈ ਨਹੀਂ',
      },
    },
    treatment: {
      title: 'ਕੀ ਵਾਲਾਂ ’ਤੇ ਕੋਈ ਹੀਟ ਜਾਂ ਕੈਮੀਕਲ ਟ੍ਰੀਟਮੈਂਟ ਕਰਵਾਇਆ ਹੈ?',
      options: {
        'Heat styling (straightener etc.)': 'ਹੀਟ ਸਟਾਈਲਿੰਗ (ਸਟ੍ਰੇਟਨਰ ਆਦਿ)',
        'Chemical treatment (colour / keratin)': 'ਕੈਮੀਕਲ ਟ੍ਰੀਟਮੈਂਟ (ਕਲਰ / ਕੈਰਾਟਿਨ)',
        'No heat or chemical treatments': 'ਕੋਈ ਹੀਟ ਜਾਂ ਕੈਮੀਕਲ ਟ੍ਰੀਟਮੈਂਟ ਨਹੀਂ',
      },
    },

    // ── S6 · Grade & additional notes ────────────────────────────────────────
    // Norwood / Ludwig are clinical scale names — kept as proper nouns in
    // Gurmukhi transliteration, with the descriptor translated.
    grade: {
      title: 'ਇਹਨਾਂ ਵਿੱਚੋਂ ਕਿਹੜੀ ਤਸਵੀਰ ਤੁਹਾਡੀ ਮੌਜੂਦਾ ਸਥਿਤੀ ਨਾਲ ਸਭ ਤੋਂ ਵੱਧ ਮੇਲ ਖਾਂਦੀ ਹੈ?',
      options: {
        'Grade 1 — Norwood I': 'ਨੌਰਵੁੱਡ I — ਹੇਅਰਲਾਈਨ ਵਿੱਚ ਕੋਈ ਬਦਲਾਅ ਨਹੀਂ',
        'Grade 1 — Norwood II': 'ਨੌਰਵੁੱਡ II — ਕਨਪਟੀਆਂ ਕੋਲ ਥੋੜ੍ਹਾ ਪਿੱਛੇ ਹਟਣਾ',
        'Grade 2 — Norwood IIa': 'ਨੌਰਵੁੱਡ IIa — ਅੱਗੇ ਦੀ ਹੇਅਰਲਾਈਨ ਪਿੱਛੇ ਹਟਣਾ',
        'Grade 2 — Norwood III': 'ਨੌਰਵੁੱਡ III — ਮੱਥੇ ਅਤੇ ਕਨਪਟੀਆਂ, ਦੋਵੇਂ ਪਾਸੇ ਪਿੱਛੇ ਹਟਣਾ',
        'Grade 2 — Norwood III vertex':
          'ਨੌਰਵੁੱਡ III ਵਰਟੈਕਸ — ਸਿਰ ਦੇ ਉੱਪਰਲੇ ਹਿੱਸੇ (ਕ੍ਰਾਊਨ) ਵਿੱਚ ਵਿਰਲਾਪਨ ਸ਼ੁਰੂ',
        'Grade 2 — Norwood IIIa': 'ਨੌਰਵੁੱਡ IIIa — ਅੱਗੇ ਦੀ ਹੇਅਰਲਾਈਨ ਹੋਰ ਪਿੱਛੇ',
        'Grade 3 — Norwood IV':
          'ਨੌਰਵੁੱਡ IV — ਹੇਅਰਲਾਈਨ ਅਤੇ ਕ੍ਰਾਊਨ ਦੋਵੇਂ ਪ੍ਰਭਾਵਿਤ, ਵਿਚਕਾਰ ਪੱਟੀ ਬਚੀ',
        'Grade 3 — Norwood IVa': 'ਨੌਰਵੁੱਡ IVa — ਅੱਗੇ ਦਾ ਹਿੱਸਾ ਸਿਰ ਦੇ ਵਿਚਕਾਰ ਤੱਕ ਖਾਲੀ',
        'Grade 4 — Norwood V':
          'ਨੌਰਵੁੱਡ V — ਅੱਗੇ ਦਾ ਹਿੱਸਾ ਅਤੇ ਕ੍ਰਾਊਨ ਮਿਲਣ ਲੱਗੇ, ਵਿਚਕਾਰ ਪੱਟੀ ਵਿਰਲੀ',
        'Grade 4 — Norwood Va': 'ਨੌਰਵੁੱਡ Va — ਅੱਗੇ ਦਾ ਹਿੱਸਾ ਕਾਫ਼ੀ ਹੱਦ ਤੱਕ ਮਿਲਿਆ ਹੋਇਆ',
        'Grade 5 — Norwood VI': 'ਨੌਰਵੁੱਡ VI — ਵਿਚਕਾਰ ਪੱਟੀ ਖ਼ਤਮ, ਵੱਡਾ ਗੰਜਾ ਹਿੱਸਾ',
        'Grade 5 — Norwood VII': 'ਨੌਰਵੁੱਡ VII — ਸਿਰਫ਼ ਕਿਨਾਰਿਆਂ ’ਤੇ ਵਾਲ ਬਚੇ',
        'Grade 1 — Ludwig 1': 'ਲੁਡਵਿਗ ਗ੍ਰੇਡ 1 — ਬਹੁਤ ਥੋੜ੍ਹਾ ਵਿਰਲਾਪਨ',
        'Grade 2 — Ludwig 2': 'ਲੁਡਵਿਗ ਗ੍ਰੇਡ 2 — ਮਾਂਗ ਕੋਲ ਥੋੜ੍ਹਾ ਵਿਰਲਾਪਨ',
        'Grade 3 — Ludwig III': 'ਲੁਡਵਿਗ III — ਦਰਮਿਆਨਾ ਵਿਰਲਾਪਨ',
        'Grade 3 — Ludwig I-1': 'ਲੁਡਵਿਗ I-1 — ਵਧਿਆ ਹੋਇਆ ਵਿਰਲਾਪਨ',
        'Grade 4 — Ludwig II-1': 'ਲੁਡਵਿਗ II-1 — ਕਾਫ਼ੀ ਜ਼ਿਆਦਾ ਵਿਰਲਾਪਨ',
        'Grade 5 — Ludwig III-1': 'ਲੁਡਵਿਗ III-1 — ਬਹੁਤ ਗੰਭੀਰ ਵਿਰਲਾਪਨ',
        'None of these': 'ਇਹਨਾਂ ਵਿੱਚੋਂ ਕੋਈ ਨਹੀਂ',
      },
    },
    extra: {
      title: 'ਕੀ ਤੁਸੀਂ Dr. FACT ਨੂੰ ਹੋਰ ਕੁਝ ਦੱਸਣਾ ਚਾਹੁੰਦੇ ਹੋ? (ਵਿਕਲਪਿਕ)',
      placeholder: 'ਕੋਈ ਹੋਰ ਲੱਛਣ, ਬਿਮਾਰੀ, ਕਰਵਾਏ ਇਲਾਜ ਜਾਂ ਕੋਈ ਚਿੰਤਾ…',
    },
  },
};
