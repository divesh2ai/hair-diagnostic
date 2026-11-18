# Dr FACT Hair Assessment — Punjabi Translation Review

> **Generated file — do not edit by hand.**
> Produced by `scripts/build-review-doc.mjs` from the live protocol
> (`questionnaire.schema.json`) and the Punjabi content pack
> (`apps/patient-portal/src/lib/assessment-i18n/content/pa.ts`).
> Re-run the script after any change so this document can never describe
> wording the app no longer renders.

## How to review

You are reviewing the **Punjabi** column only. The **Key** and **Answer code**
columns are internal identifiers — they are stored in the database and read
by the clinical engine, and they are deliberately identical in every
language. Changing them would change clinical meaning; changing the Punjabi
changes only what the patient reads.

If a Punjabi phrase is clinically wrong or hard for a patient to follow,
write the correction in the margin and we will apply it to the content pack.

**Voice rules applied:** respectful second person (`ਤੁਸੀਂ`);
patient-friendly Punjabi over literal translation; familiar
Indian-English clinical terms retained where they read better; brand names
never translated (Dr. FACT, HairOS).

> **Note for the Punjabi reviewer:** written in Gurmukhi, never Shahmukhi,
> in simple conversational Punjabi — ਵਾਲ ਝੜਨਾ for hair fall, ਸਿਰ ਦੀ ਚਮੜੀ for
> scalp, ਡੈਂਡਰਫ਼ / ਸਿੱਕਰੀ for dandruff. Familiar Indian-English clinical terms
> (ਹਾਰਮੋਨ, ਥੈਰੇਪੀ, ਹੇਅਰਲਾਈਨ) are kept where they read better. Flag anything
> that reads as literary or Hindi-influenced.

---

## S1_PATIENT_IDENTITY — About You

### Chapter card

| Key | English | Punjabi |
| --- | --- | --- |
| `S1_PATIENT_IDENTITY.title` | About You | ਤੁਹਾਡੇ ਬਾਰੇ |
| `S1_PATIENT_IDENTITY.body` | A few quick details so we can personalise the rest of the assessment. | ਤੁਹਾਡੇ ਬਾਰੇ ਕੁਝ ਜਾਣਕਾਰੀ ਸਾਨੂੰ ਤੁਹਾਡਾ ਮੁਲਾਂਕਣ ਵਧੇਰੇ ਸਹੀ ਢੰਗ ਨਾਲ ਕਰਨ ਵਿੱਚ ਮਦਦ ਕਰੇਗੀ। |

### `name` — text · required

**Clinical intent:** Patient identity for the report and doctor queue.

| Key | English | Punjabi |
| --- | --- | --- |
| `name.title` | What is your full name? | ਤੁਹਾਡਾ ਪੂਰਾ ਨਾਂ ਕੀ ਹੈ? |
| `name.placeholder` | Your full name | ਤੁਹਾਡਾ ਪੂਰਾ ਨਾਂ |

### `age` — number · required

**Clinical intent:** Drives age-gated option filtering (e.g. greying goal hidden at 30+) and hormonal windows.

| Key | English | Punjabi |
| --- | --- | --- |
| `age.title` | How old are you? | ਤੁਹਾਡੀ ਉਮਰ ਕਿੰਨੀ ਹੈ? |
| `age.placeholder` | Your age in years | ਉਮਰ (ਸਾਲਾਂ ਵਿੱਚ) |

### `goal` — multi_select · required

**Clinical intent:** Primary treatment objective. Regrowth-only suppresses active-shedding analysis.

| Key | English | Punjabi |
| --- | --- | --- |
| `goal.title` | What are your major concerns? | ਵਾਲਾਂ ਬਾਰੇ ਆਪਣੀ ਸਮੱਸਿਆ ਚੁਣੋ। |
| `goal.exclusivityToast` | Regrowth-only mode replaces active shedding analysis. | ਹੁਣ ਸਿਰਫ਼ ਨਵੇਂ ਵਾਲ ਉਗਾਉਣ ’ਤੇ ਧਿਆਨ ਰਹੇਗਾ — ਜਾਰੀ ਵਾਲ ਝੜਨ ਦਾ ਵਿਸ਼ਲੇਸ਼ਣ ਹਟਾ ਦਿੱਤਾ ਗਿਆ ਹੈ। |

| Answer code (stored, never translated) | English label | Punjabi label |
| --- | --- | --- |
| `Reduce hair fall and improve growth` | Reduce hair fall and improve quality & growth | ਵਾਲ ਝੜਨਾ ਘੱਟ ਹੋਵੇ ਅਤੇ ਵਾਲਾਂ ਦੀ ਗੁਣਵੱਤਾ ਤੇ ਵਾਧਾ ਸੁਧਰੇ |
| `Hair fall is stopped but needs to regrow lost hair` | No active hair fall but need to better hair growth quality | ਵਾਲ ਝੜਨਾ ਰੁਕ ਗਿਆ ਹੈ, ਪਰ ਵਾਲਾਂ ਦੀ ਵਾਧਾ ਅਤੇ ਗੁਣਵੱਤਾ ਸੁਧਾਰਨੀ ਹੈ |
| `Early greying of hair` | Early greying of hair | ਘੱਟ ਉਮਰ ਵਿੱਚ ਵਾਲ ਸਫ਼ੇਦ ਹੋਣਾ |

### `sex` — single_select · required

**Clinical intent:** Gates Norwood vs Ludwig grading and every female-specific hormonal option.

| Key | English | Punjabi |
| --- | --- | --- |
| `sex.title` | What is your gender? | ਤੁਹਾਡਾ ਲਿੰਗ ਕੀ ਹੈ? |

| Answer code (stored, never translated) | English label | Punjabi label |
| --- | --- | --- |
| `Male` | Male | ਪੁਰਸ਼ |
| `Female` | Female | ਔਰਤ |
| `Other` | Other | ਹੋਰ |

---

## S2_HAIR_LOSS_ASSESSMENT — Hair History

### Chapter card

| Key | English | Punjabi |
| --- | --- | --- |
| `S2_HAIR_LOSS_ASSESSMENT.title` | Hair History | ਵਾਲਾਂ ਦਾ ਇਤਿਹਾਸ |
| `S2_HAIR_LOSS_ASSESSMENT.body` | These questions help us recognise the pattern, pace and texture of what you are experiencing. | ਇਹ ਸਵਾਲ ਇਹ ਸਮਝਣ ਵਿੱਚ ਮਦਦ ਕਰਦੇ ਹਨ ਕਿ ਤੁਹਾਡੇ ਵਾਲ ਕਿਸ ਤਰ੍ਹਾਂ ਅਤੇ ਕਿੰਨੀ ਤੇਜ਼ੀ ਨਾਲ ਝੜ ਰਹੇ ਹਨ। |

### `duration` — single_select

**Clinical intent:** Acute (1–3 mo) vs chronic shedding — drives TE GOLD eligibility.

| Key | English | Punjabi |
| --- | --- | --- |
| `duration.title` | How long have you been experiencing hair loss? | ਤੁਹਾਡੇ ਵਾਲ ਕਿੰਨੇ ਸਮੇਂ ਤੋਂ ਝੜ ਰਹੇ ਹਨ? |

| Answer code (stored, never translated) | English label | Punjabi label |
| --- | --- | --- |
| `1–3 months` | 1–3 months | 1–3 ਮਹੀਨੇ |
| `3–6 months` | 3–6 months | 3–6 ਮਹੀਨੇ |
| `6–12 months` | 6–12 months | 6–12 ਮਹੀਨੇ |
| `More than 1 year` | More than 1 year | 1 ਸਾਲ ਤੋਂ ਵੱਧ |

### `count` — single_select

**Clinical intent:** Shedding volume band; separates normal turnover from active telogen effluvium.

| Key | English | Punjabi |
| --- | --- | --- |
| `count.title` | How much hair do you lose per day? | ਰੋਜ਼ਾਨਾ ਕਿੰਨੇ ਵਾਲ ਝੜਦੇ ਹਨ? |

| Answer code (stored, never translated) | English label | Punjabi label |
| --- | --- | --- |
| `~20–50 strands␊(Normal range)` | ~20–50 strands (Normal range) | ਲਗਭਗ 20–50 ਵਾਲ (ਸਧਾਰਨ) |
| `~50–100 strands␊(Noticeable)` | ~50–100 strands (Noticeable) | ਲਗਭਗ 50–100 ਵਾਲ (ਸਾਫ਼ ਨਜ਼ਰ ਆਉਂਦਾ ਹੈ) |
| `100+ strands␊(Heavy loss)` | 100+ strands (Heavy loss) | 100 ਤੋਂ ਵੱਧ ਵਾਲ (ਬਹੁਤ ਜ਼ਿਆਦਾ) |
| `Just thinning,␊no visible fall` | Just thinning, no visible fall | ਵਾਲ ਪਤਲੇ ਹੋ ਰਹੇ ਹਨ, ਝੜਦੇ ਨਜ਼ਰ ਨਹੀਂ ਆਉਂਦੇ |

### `hairtype` — multi_select

**Clinical intent:** Shedding morphology — distinguishes diffuse TE from patterned loss and alopecia areata.

| Key | English | Punjabi |
| --- | --- | --- |
| `hairtype.title` | What type of hair fall are you seeing? | ਵਾਲ ਕਿਸ ਤਰ੍ਹਾਂ ਝੜ ਰਹੇ ਹਨ? |

| Answer code (stored, never translated) | English label | Punjabi label |
| --- | --- | --- |
| `Full-length hairs␊with white bulb` | Full-length hairs with white bulb | ਪੂਰੇ ਲੰਮੇ ਵਾਲ, ਜੜ੍ਹ ਕੋਲ ਚਿੱਟਾ ਬਲਬ ਹੋਵੇ |
| `Hair on pillow /␊floor / shower` | Hair on pillow / floor / shower | ਸਿਰਹਾਣੇ, ਫਰਸ਼ ਜਾਂ ਨਹਾਉਣ ਵੇਲੇ ਵਾਲ ਡਿੱਗਣਾ |
| `Widening parting␊or thinning` | Widening parting or thinning | ਮਾਂਗ ਚੌੜੀ ਹੋਣਾ ਜਾਂ ਵਾਲ ਪਤਲੇ ਹੋਣਾ |
| `Circular bald␊patches/␊Coin-sized␊bald spots` | Circular bald patches / Coin-sized bald spots | ਗੋਲ ਗੰਜੇ ਧੱਬੇ / ਸਿੱਕੇ ਜਿੰਨੇ ਗੰਜੇ ਥਾਂ |
| `None of the above` | None of the above | ਇਹਨਾਂ ਵਿੱਚੋਂ ਕੋਈ ਨਹੀਂ |

---

## S3_SCALP_CONDITION — Symptoms

### Chapter card

| Key | English | Punjabi |
| --- | --- | --- |
| `S3_SCALP_CONDITION.title` | Symptoms | ਲੱਛਣ |
| `S3_SCALP_CONDITION.body` | The scalp environment is often the silent factor behind shedding. A few short questions ahead. | ਸਿਰ ਦੀ ਚਮੜੀ ਅਕਸਰ ਵਾਲ ਝੜਨ ਦਾ ਅਣਡਿੱਠਾ ਕਾਰਨ ਹੁੰਦੀ ਹੈ। ਅੱਗੇ ਕੁਝ ਛੋਟੇ ਸਵਾਲ ਹਨ। |

### `scalp` — multi_select · required

**Clinical intent:** Scalp environment: inflammation, seborrhoea, dandruff scoring.

| Key | English | Punjabi |
| --- | --- | --- |
| `scalp.title` | What's your scalp like right now? | ਇਸ ਵੇਲੇ ਤੁਹਾਡੇ ਸਿਰ ਦੀ ਚਮੜੀ ਕਿਹੋ ਜਿਹੀ ਹੈ? |

| Answer code (stored, never translated) | English label | Punjabi label |
| --- | --- | --- |
| `Dandruff / white flakes` | Dandruff | ਡੈਂਡਰਫ਼ / ਸਿੱਕਰੀ (ਚਿੱਟੇ ਫੰਬੇ) |
| `Dandruff + Itching + White flakes` | Dandruff + Itching + White flakes | ਡੈਂਡਰਫ਼ + ਖੁਜਲੀ + ਚਿੱਟੀ ਸਿੱਕਰੀ |
| `Oily scalp` | Oily scalp | ਸਿਰ ਦੀ ਚਮੜੀ ਤੇਲ ਵਾਲੀ |
| `Dry scalp` | Dry scalp | ਸਿਰ ਦੀ ਚਮੜੀ ਖੁਸ਼ਕ |
| `Redness or irritation` | Redness or irritation | ਲਾਲੀ ਜਾਂ ਜਲਣ |
| `Boils or pimples` | Boils or pimples | ਫੋੜੇ ਜਾਂ ਮੁਹਾਸੇ |
| `Burning sensation` | Burning sensation | ਜਲਣ ਮਹਿਸੂਸ ਹੋਣਾ |
| `Normal scalp` | Normal scalp | ਸਧਾਰਨ — ਕੋਈ ਤਕਲੀਫ਼ ਨਹੀਂ |
| `Psoriasis / Inflammation` | Psoriasis / Inflammation | ਚੰਬਲ (ਸੋਰਾਇਸਿਸ) / ਸੋਜ |

---

## S4_MEDICAL_HISTORY — Lifestyle

### Chapter card

| Key | English | Punjabi |
| --- | --- | --- |
| `S4_MEDICAL_HISTORY.title` | Lifestyle | ਜੀਵਨ ਸ਼ੈਲੀ |
| `S4_MEDICAL_HISTORY.body` | Sleep, stress and routines shape the growth cycle more than most people realise. | ਨੀਂਦ, ਤਣਾਅ ਅਤੇ ਰੋਜ਼ਾਨਾ ਦੀਆਂ ਆਦਤਾਂ ਵਾਲਾਂ ਦੇ ਵਾਧੇ ਨੂੰ ਪ੍ਰਭਾਵਿਤ ਕਰਦੀਆਂ ਹਨ। |

### `cause` — multi_select · required

**Clinical intent:** Patient-perceived aetiology; feeds cause ranking alongside objective signals.

| Key | English | Punjabi |
| --- | --- | --- |
| `cause.title` | What do you think is the cause for your hair loss? | ਤੁਹਾਡੇ ਖ਼ਿਆਲ ਵਿੱਚ ਵਾਲ ਝੜਨ ਦਾ ਕਾਰਨ ਕੀ ਹੋ ਸਕਦਾ ਹੈ? |

| Answer code (stored, never translated) | English label | Punjabi label |
| --- | --- | --- |
| `Stress / Anxiety / Depression` | Stress / Anxiety / Depression | ਤਣਾਅ / ਚਿੰਤਾ / ਉਦਾਸੀ |
| `Genetics / Family history` | Genetics / Family history | ਅਨੁਵੰਸ਼ਿਕ / ਘਰ ਵਿੱਚ ਇਹ ਸਮੱਸਿਆ ਹੋਣਾ |
| `Nutritional deficiencies` | Nutritional deficiencies | ਪੋਸ਼ਕ ਤੱਤਾਂ ਦੀ ਕਮੀ |
| `Medication / Recent Illness / Surgery` | Medication / Recent Illness / Surgery | ਕੋਈ ਦਵਾਈ / ਹਾਲ ਦੀ ਬਿਮਾਰੀ / ਆਪਰੇਸ਼ਨ |
| `Post partum — still feeding` | Post partum — still feeding | ਜਣੇਪੇ ਤੋਂ ਬਾਅਦ — ਹਾਲੇ ਦੁੱਧ ਚੁੰਘਾ ਰਹੇ ਹੋ |
| `Post partum — not feeding` | Post partum — not feeding | ਜਣੇਪੇ ਤੋਂ ਬਾਅਦ — ਦੁੱਧ ਨਹੀਂ ਚੁੰਘਾ ਰਹੇ |
| `Hair pulling habit (Trichotillomania)` | Hair pulling habit (Trichotillomania) | ਵਾਲ ਖਿੱਚਣ ਦੀ ਆਦਤ (ਟ੍ਰਾਈਕੋਟਿਲੋਮੇਨੀਆ) |
| `Hard water` | Hard water | ਖਾਰਾ ਪਾਣੀ (ਹਾਰਡ ਵਾਟਰ) |
| `Post GLP-1 receptor agonist (hair loss within 6 months)` | Post GLP-1 receptor agonist (hair loss within 6 months) | GLP-1 ਭਾਰ ਘਟਾਉਣ ਵਾਲੀ ਦਵਾਈ ਤੋਂ ਬਾਅਦ — 6 ਮਹੀਨਿਆਂ ਦੇ ਅੰਦਰ ਵਾਲ ਝੜਨਾ |
| `Post GLP-1 receptor agonist (hair loss after 6 months)` | Post GLP-1 receptor agonist (hair loss after 6 months) | GLP-1 ਭਾਰ ਘਟਾਉਣ ਵਾਲੀ ਦਵਾਈ ਤੋਂ ਬਾਅਦ — 6 ਮਹੀਨਿਆਂ ਬਾਅਦ ਵਾਲ ਝੜਨਾ |
| `Post crash diet` | Rapid weight loss / Crash diet | ਤੇਜ਼ੀ ਨਾਲ ਭਾਰ ਘਟਣਾ / ਕ੍ਰੈਸ਼ ਡਾਈਟ |
| `Not sure` | Not sure | ਪਤਾ ਨਹੀਂ |
| `None of the above` | None of the above | ਇਹਨਾਂ ਵਿੱਚੋਂ ਕੋਈ ਨਹੀਂ |

### `immunity` — multi_select · required

**Clinical intent:** Autoimmune and atopic signals; alopecia areata detection.

| Key | English | Punjabi |
| --- | --- | --- |
| `immunity.title` | Any immunity or skin-related issues? | ਕੀ ਤੁਹਾਨੂੰ ਪ੍ਰਤੀਰੋਧਕ ਸ਼ਕਤੀ ਜਾਂ ਚਮੜੀ ਨਾਲ ਜੁੜੀ ਕੋਈ ਸਮੱਸਿਆ ਹੈ? |

| Answer code (stored, never translated) | English label | Punjabi label |
| --- | --- | --- |
| `Frequent infections / cold / fever` | Frequent infections / cold / fever | ਵਾਰ-ਵਾਰ ਇਨਫੈਕਸ਼ਨ / ਜ਼ੁਕਾਮ / ਬੁਖ਼ਾਰ |
| `Allergies` | Allergies | ਐਲਰਜੀ |
| `Asthma` | Asthma | ਦਮਾ (ਅਸਥਮਾ) |
| `Skin rashes or eczema` | Skin rashes or eczema | ਚਮੜੀ ’ਤੇ ਧੱਫੜ ਜਾਂ ਐਕਜ਼ੀਮਾ |
| `Recurrent Acne / Acne prone skin` | Recurrent Acne / Acne prone skin | ਵਾਰ-ਵਾਰ ਮੁਹਾਸੇ / ਮੁਹਾਸਿਆਂ ਵਾਲੀ ਚਮੜੀ |
| `Alopecia Areata (circular patches)` | Alopecia Areata (circular patches) | ਐਲੋਪੇਸ਼ੀਆ ਏਰੀਆਟਾ (ਗੋਲ ਗੰਜੇ ਧੱਬੇ) |
| `Mouth ulcers` | Mouth ulcers | ਮੂੰਹ ਵਿੱਚ ਛਾਲੇ |
| `None of the above` | None of the above | ਇਹਨਾਂ ਵਿੱਚੋਂ ਕੋਈ ਨਹੀਂ |

### `lifestyle` — multi_select · required

**Clinical intent:** Modifiable lifestyle drivers — metabolic, oxidative and circadian load.

| Key | English | Punjabi |
| --- | --- | --- |
| `lifestyle.title` | How is your lifestyle? | ਤੁਹਾਡੀ ਜੀਵਨ ਸ਼ੈਲੀ ਕਿਹੋ ਜਿਹੀ ਹੈ? |

| Answer code (stored, never translated) | English label | Punjabi label |
| --- | --- | --- |
| `Smoking / Vaping` | Smoking / Vaping | ਸਿਗਰਟ / ਵੇਪਿੰਗ |
| `Alcohol (8–10×/month)` | Alcohol (8–10×/month) | ਸ਼ਰਾਬ (ਮਹੀਨੇ ਵਿੱਚ 8–10 ਵਾਰ) |
| `Bodybuilding / Heavy gym` | Bodybuilding / Heavy gym | ਬਾਡੀਬਿਲਡਿੰਗ / ਭਾਰੀ ਜਿਮ |
| `Obesity / Sedentary / Struggle to lose weight / Slowly gaining weight` | Obesity / Struggle to lose weight | ਮੋਟਾਪਾ / ਭਾਰ ਘਟਾਉਣ ਵਿੱਚ ਮੁਸ਼ਕਲ |
| `Erratic / Outside eating (3–4×/week)` | Irregular eating time / Outside eating (3–4×/week) | ਖਾਣੇ ਦਾ ਵੇਲਾ ਅਨਿਯਮਿਤ / ਬਾਹਰ ਦਾ ਖਾਣਾ (ਹਫ਼ਤੇ ਵਿੱਚ 3–4 ਵਾਰ) |
| `Night shift work` | Night shift work | ਰਾਤ ਦੀ ਸ਼ਿਫ਼ਟ ਦਾ ਕੰਮ |
| `Frequent flying` | Frequent flying | ਵਾਰ-ਵਾਰ ਹਵਾਈ ਸਫ਼ਰ |
| `None of the above` | None of the above | ਇਹਨਾਂ ਵਿੱਚੋਂ ਕੋਈ ਨਹੀਂ |

### `thyroid` — multi_select · required

**Clinical intent:** Thyroid and glycaemic status. Mutually exclusive hypo/hyper pairs.

| Key | English | Punjabi |
| --- | --- | --- |
| `thyroid.title` | Do you have either of the following conditions? | ਕੀ ਇਹਨਾਂ ਵਿੱਚੋਂ ਕੋਈ ਸਮੱਸਿਆ ਤੁਹਾਨੂੰ ਹੈ? |
| `thyroid.exclusivityToast` | Selected the contradicting option — replacing the previous one. | ਇਹ ਵਿਕਲਪ ਪਿਛਲੇ ਵਿਕਲਪ ਦੇ ਉਲਟ ਹੈ, ਇਸ ਲਈ ਪਿਛਲਾ ਹਟਾ ਦਿੱਤਾ ਗਿਆ ਹੈ। |

| Answer code (stored, never translated) | English label | Punjabi label |
| --- | --- | --- |
| `Hypothyroidism` | Hypothyroidism | ਹਾਈਪੋਥਾਇਰਾਇਡ (ਥਾਇਰਾਇਡ ਘੱਟ) |
| `Hyperthyroidism` | Hyperthyroidism | ਹਾਈਪਰਥਾਇਰਾਇਡ (ਥਾਇਰਾਇਡ ਵੱਧ) |
| `Pre diabetes` | Pre diabetes | ਪ੍ਰੀ-ਡਾਇਬਟੀਜ਼ (ਸ਼ੂਗਰ ਵਧਣ ਦੀ ਸ਼ੁਰੂਆਤ) |
| `Diabetes` | Diabetes | ਸ਼ੂਗਰ (ਡਾਇਬਟੀਜ਼) |
| `Not Applicable` | Not Applicable | ਇਹਨਾਂ ਵਿੱਚੋਂ ਕੋਈ ਨਹੀਂ |

### `medical` — single_select · required

**Clinical intent:** Chronic-condition gate for the free-text follow-up below.

| Key | English | Punjabi |
| --- | --- | --- |
| `medical.title` | Are you currently under treatment for any chronic medical condition? | ਕੀ ਤੁਸੀਂ ਕਿਸੇ ਪੁਰਾਣੀ ਬਿਮਾਰੀ ਦਾ ਇਲਾਜ ਕਰਵਾ ਰਹੇ ਹੋ? |

| Answer code (stored, never translated) | English label | Punjabi label |
| --- | --- | --- |
| `Yes, currently on medication` | Yes, currently on medication | ਹਾਂ, ਇਸ ਵੇਲੇ ਦਵਾਈਆਂ ਚੱਲ ਰਹੀਆਂ ਹਨ |
| `No, no chronic conditions` | No, no chronic conditions | ਨਹੀਂ, ਕੋਈ ਪੁਰਾਣੀ ਬਿਮਾਰੀ ਨਹੀਂ |

### `medical_detail` — text

**Clinical intent:** Free-text medication and condition capture for doctor review.

| Key | English | Punjabi |
| --- | --- | --- |
| `medical_detail.title` | Please tell us which condition(s) you are being treated for and any medications you are currently taking: | ਦੱਸੋ ਕਿ ਕਿਸ ਬਿਮਾਰੀ ਦਾ ਇਲਾਜ ਚੱਲ ਰਿਹਾ ਹੈ ਅਤੇ ਤੁਸੀਂ ਕਿਹੜੀਆਂ ਦਵਾਈਆਂ ਲੈਂਦੇ ਹੋ: |
| `medical_detail.placeholder` | e.g. Hypothyroidism, Diabetes, BP — metformin, levothyroxine... | ਜਿਵੇਂ — ਥਾਇਰਾਇਡ, ਸ਼ੂਗਰ, ਬੀਪੀ; ਦਵਾਈਆਂ — ਮੈਟਫੋਰਮਿਨ, ਲੇਵੋਥਾਇਰੋਕਸਿਨ… |

### `hormonal` — multi_select

**Clinical intent:** Female hormonal axis: PCOS, pregnancy, postpartum, menopause continuum.

| Key | English | Punjabi |
| --- | --- | --- |
| `hormonal.title` | Any hormonal or reproductive health issues? | ਕੀ ਤੁਹਾਨੂੰ ਹਾਰਮੋਨ ਜਾਂ ਔਰਤਾਂ ਦੀ ਸਿਹਤ ਨਾਲ ਜੁੜੀ ਕੋਈ ਸਮੱਸਿਆ ਹੈ? |
| `hormonal.exclusivityToast` | Selected the contradicting reproductive state — replacing the previous one. | ਇਹ ਸਥਿਤੀ ਪਿਛਲੇ ਵਿਕਲਪ ਨਾਲ ਮੇਲ ਨਹੀਂ ਖਾਂਦੀ, ਇਸ ਲਈ ਪਿਛਲਾ ਹਟਾ ਦਿੱਤਾ ਗਿਆ ਹੈ। |

| Answer code (stored, never translated) | English label | Punjabi label |
| --- | --- | --- |
| `PCOS / PCOD only` | PMOS / PCOS | ਪੀਸੀਓਐਸ / ਪੀਸੀਓਡੀ |
| `Endometriosis` | Endometriosis | ਐਂਡੋਮੈਟ੍ਰਿਓਸਿਸ |
| `Heavy bleeding periods` | Heavy bleeding periods | ਮਾਹਵਾਰੀ ਵਿੱਚ ਜ਼ਿਆਦਾ ਖ਼ੂਨ ਆਉਣਾ |
| `Currently pregnant` | Currently pregnant | ਇਸ ਵੇਲੇ ਗਰਭਵਤੀ ਹਾਂ |
| `Post-delivery or breastfeeding` | Post-delivery or breastfeeding | ਜਣੇਪੇ ਤੋਂ ਬਾਅਦ ਜਾਂ ਦੁੱਧ ਚੁੰਘਾ ਰਹੇ ਹੋ |
| `Miscarriage` | Miscarriage | ਗਰਭਪਾਤ |
| `Peri-menopause` | Peri-menopause | ਮਾਹਵਾਰੀ ਬੰਦ ਹੋਣ ਦੀ ਸ਼ੁਰੂਆਤ (ਪੈਰੀ-ਮੈਨੋਪੌਜ਼) |
| `Post-menopause` | Post-menopause | ਮਾਹਵਾਰੀ ਬੰਦ ਹੋਣ ਤੋਂ ਬਾਅਦ |
| `Hormone Replacement Therapy (HRT)` | Hormone Replacement Therapy (HRT) | ਹਾਰਮੋਨ ਰਿਪਲੇਸਮੈਂਟ ਥੈਰੇਪੀ (HRT) |
| `Post-hysterectomy` | Post-hysterectomy | ਬੱਚੇਦਾਨੀ ਕੱਢਣ ਤੋਂ ਬਾਅਦ |
| `None of the above` | None of the above | ਇਹਨਾਂ ਵਿੱਚੋਂ ਕੋਈ ਨਹੀਂ |

---

## S5_NUTRITION_AND_DIET — Nutrition, Diet & Treatments

### Chapter card

| Key | English | Punjabi |
| --- | --- | --- |
| `S5_NUTRITION_AND_DIET.title` | Nutrition, Diet & Treatments | ਪੋਸ਼ਣ, ਖੁਰਾਕ ਅਤੇ ਟ੍ਰੀਟਮੈਂਟ |
| `S5_NUTRITION_AND_DIET.body` | Subtle nutritional gaps can mimic genetic loss. We are looking for the difference. | ਪੋਸ਼ਣ ਦੀ ਕਮੀ ਵੀ ਵਾਲ ਝੜਨ ਦਾ ਕਾਰਨ ਬਣ ਸਕਦੀ ਹੈ। |

### `gut` — multi_select · required

**Clinical intent:** Absorption capacity — GI GOLD trigger set is a strict subset of these.

| Key | English | Punjabi |
| --- | --- | --- |
| `gut.title` | Any gut or digestive issues? | ਕੀ ਤੁਹਾਨੂੰ ਪੇਟ ਜਾਂ ਪਾਚਨ ਨਾਲ ਜੁੜੀ ਕੋਈ ਸਮੱਸਿਆ ਹੈ? |

| Answer code (stored, never translated) | English label | Punjabi label |
| --- | --- | --- |
| `Bloating / gas` | Bloating / gas | ਪੇਟ ਫੁੱਲਣਾ / ਗੈਸ |
| `Constipation` | Constipation | ਕਬਜ਼ |
| `IBS / Crohn's` | IBS / Crohn's | ਆਈਬੀਐਸ / ਕ੍ਰੋਨਜ਼ |
| `Acid reflux␊(heartburn) /␊GERD␊(Chronic Heartburn)` | Acid reflux (heartburn) / GERD (Chronic Heartburn) | ਐਸੀਡਿਟੀ, ਛਾਤੀ ਵਿੱਚ ਜਲਣ / GERD (ਲਗਾਤਾਰ ਜਲਣ) |
| `Indigestion` | Indigestion | ਬਦਹਜ਼ਮੀ |
| `No gut issues` | No gut issues | ਪੇਟ ਨਾਲ ਜੁੜੀ ਕੋਈ ਸਮੱਸਿਆ ਨਹੀਂ |

### `deficiency` — multi_select · required

**Clinical intent:** Confirmed lab deficiencies (iron, D3, B12).

| Key | English | Punjabi |
| --- | --- | --- |
| `deficiency.title` | Any confirmed nutritional deficiencies? | ਕੀ ਜਾਂਚ ਵਿੱਚ ਪੋਸ਼ਕ ਤੱਤਾਂ ਦੀ ਕੋਈ ਕਮੀ ਮਿਲੀ ਹੈ? |

| Answer code (stored, never translated) | English label | Punjabi label |
| --- | --- | --- |
| `Iron / Anaemia` | Iron / Anaemia | ਆਇਰਨ ਦੀ ਕਮੀ / ਅਨੀਮੀਆ (ਖ਼ੂਨ ਦੀ ਕਮੀ) |
| `Vitamin D3` | Vitamin D3 | ਵਿਟਾਮਿਨ D3 |
| `Vitamin B12` | Vitamin B12 | ਵਿਟਾਮਿਨ B12 |
| `None / Not tested` | None / Not tested | ਕੋਈ ਨਹੀਂ / ਜਾਂਚ ਨਹੀਂ ਕਰਵਾਈ |

### `diet` — multi_select · required

**Clinical intent:** Dietary pattern and protein adequacy.

| Key | English | Punjabi |
| --- | --- | --- |
| `diet.title` | What best describes your diet? | ਤੁਹਾਡੀ ਖੁਰਾਕ ਕਿਹੋ ਜਿਹੀ ਹੈ? |

| Answer code (stored, never translated) | English label | Punjabi label |
| --- | --- | --- |
| `Normal diet` | Normal diet | ਆਮ ਖੁਰਾਕ |
| `Vegetarian` | Vegetarian | ਸ਼ਾਕਾਹਾਰੀ |
| `Vegan` | Vegan | ਵੀਗਨ (ਕੋਈ ਵੀ ਜਾਨਵਰ ਤੋਂ ਬਣੀ ਚੀਜ਼ ਨਹੀਂ) |
| `Non-vegetarian` | Non-vegetarian | ਮਾਸਾਹਾਰੀ |
| `Pescatarian` | Pescatarian | ਸ਼ਾਕਾਹਾਰੀ, ਪਰ ਮੱਛੀ ਖਾਂਦੇ ਹੋ |
| `High protein diet` | High protein diet | ਹਾਈ-ਪ੍ਰੋਟੀਨ ਖੁਰਾਕ |
| `Irregular / poor diet` | Irregular / poor diet | ਅਨਿਯਮਿਤ ਜਾਂ ਕਮਜ਼ੋਰ ਖੁਰਾਕ |
| `Crash Diet / Keto / IF` | Crash / Keto / Intermittent fasting | ਕ੍ਰੈਸ਼ ਡਾਈਟ / ਕੀਟੋ / ਇੰਟਰਮਿਟੈਂਟ ਫਾਸਟਿੰਗ |
| `None of the above` | None of the above | ਇਹਨਾਂ ਵਿੱਚੋਂ ਕੋਈ ਨਹੀਂ |

### `treatment` — multi_select · required

**Clinical intent:** Heat and chemical damage load on the shaft.

| Key | English | Punjabi |
| --- | --- | --- |
| `treatment.title` | Any heat or chemical treatments on your hair? | ਕੀ ਵਾਲਾਂ ’ਤੇ ਕੋਈ ਹੀਟ ਜਾਂ ਕੈਮੀਕਲ ਟ੍ਰੀਟਮੈਂਟ ਕਰਵਾਇਆ ਹੈ? |

| Answer code (stored, never translated) | English label | Punjabi label |
| --- | --- | --- |
| `Heat styling (straightener etc.)` | Heat styling (straightener etc.) | ਹੀਟ ਸਟਾਈਲਿੰਗ (ਸਟ੍ਰੇਟਨਰ ਆਦਿ) |
| `Chemical treatment (colour / keratin)` | Chemical treatment (colour / keratin) | ਕੈਮੀਕਲ ਟ੍ਰੀਟਮੈਂਟ (ਕਲਰ / ਕੈਰਾਟਿਨ) |
| `No heat or chemical treatments` | No heat or chemical treatments | ਕੋਈ ਹੀਟ ਜਾਂ ਕੈਮੀਕਲ ਟ੍ਰੀਟਮੈਂਟ ਨਹੀਂ |

---

## S6_GRADE_AND_ADDITIONAL — The Final Picture

### Chapter card

| Key | English | Punjabi |
| --- | --- | --- |
| `S6_GRADE_AND_ADDITIONAL.title` | The Final Picture | ਪੂਰੀ ਤਸਵੀਰ |
| `S6_GRADE_AND_ADDITIONAL.body` | A few final questions to complete your hair profile. | ਤੁਹਾਡੇ ਵਾਲਾਂ ਦਾ ਪ੍ਰੋਫਾਈਲ ਪੂਰਾ ਕਰਨ ਲਈ ਕੁਝ ਆਖਰੀ ਸਵਾਲ। |

### `grade` — image_select

**Clinical intent:** Visual severity grade — Norwood (male) or Ludwig (female).

| Key | English | Punjabi |
| --- | --- | --- |
| `grade.title` | Which image best describes your hair loss right now? | ਇਹਨਾਂ ਵਿੱਚੋਂ ਕਿਹੜੀ ਤਸਵੀਰ ਤੁਹਾਡੀ ਮੌਜੂਦਾ ਸਥਿਤੀ ਨਾਲ ਸਭ ਤੋਂ ਵੱਧ ਮੇਲ ਖਾਂਦੀ ਹੈ? |

| Answer code (stored, never translated) | English label | Punjabi label |
| --- | --- | --- |
| `Grade 1 — Norwood I` | Norwood I — No visible recession | ਨੌਰਵੁੱਡ I — ਹੇਅਰਲਾਈਨ ਵਿੱਚ ਕੋਈ ਬਦਲਾਅ ਨਹੀਂ |
| `Grade 1 — Norwood II` | Norwood II — Slight temporal recession | ਨੌਰਵੁੱਡ II — ਕਨਪਟੀਆਂ ਕੋਲ ਥੋੜ੍ਹਾ ਪਿੱਛੇ ਹਟਣਾ |
| `Grade 2 — Norwood IIa` | Norwood IIa — Anterior recession | ਨੌਰਵੁੱਡ IIa — ਅੱਗੇ ਦੀ ਹੇਅਰਲਾਈਨ ਪਿੱਛੇ ਹਟਣਾ |
| `Grade 2 — Norwood III` | Norwood III — Frontotemporal recession | ਨੌਰਵੁੱਡ III — ਮੱਥੇ ਅਤੇ ਕਨਪਟੀਆਂ, ਦੋਵੇਂ ਪਾਸੇ ਪਿੱਛੇ ਹਟਣਾ |
| `Grade 2 — Norwood III vertex` | Norwood III vertex — Crown thinning begins | ਨੌਰਵੁੱਡ III ਵਰਟੈਕਸ — ਸਿਰ ਦੇ ਉੱਪਰਲੇ ਹਿੱਸੇ (ਕ੍ਰਾਊਨ) ਵਿੱਚ ਵਿਰਲਾਪਨ ਸ਼ੁਰੂ |
| `Grade 2 — Norwood IIIa` | Norwood IIIa — Deeper anterior recession | ਨੌਰਵੁੱਡ IIIa — ਅੱਗੇ ਦੀ ਹੇਅਰਲਾਈਨ ਹੋਰ ਪਿੱਛੇ |
| `Grade 3 — Norwood IV` | Norwood IV — Hairline + vertex loss, bridge intact | ਨੌਰਵੁੱਡ IV — ਹੇਅਰਲਾਈਨ ਅਤੇ ਕ੍ਰਾਊਨ ਦੋਵੇਂ ਪ੍ਰਭਾਵਿਤ, ਵਿਚਕਾਰ ਪੱਟੀ ਬਚੀ |
| `Grade 3 — Norwood IVa` | Norwood IVa — Anterior loss extends to mid-scalp | ਨੌਰਵੁੱਡ IVa — ਅੱਗੇ ਦਾ ਹਿੱਸਾ ਸਿਰ ਦੇ ਵਿਚਕਾਰ ਤੱਕ ਖਾਲੀ |
| `Grade 4 — Norwood V` | Norwood V — Hairline + vertex merging, bridge thinning | ਨੌਰਵੁੱਡ V — ਅੱਗੇ ਦਾ ਹਿੱਸਾ ਅਤੇ ਕ੍ਰਾਊਨ ਮਿਲਣ ਲੱਗੇ, ਵਿਚਕਾਰ ਪੱਟੀ ਵਿਰਲੀ |
| `Grade 4 — Norwood Va` | Norwood Va — Advanced anterior merging | ਨੌਰਵੁੱਡ Va — ਅੱਗੇ ਦਾ ਹਿੱਸਾ ਕਾਫ਼ੀ ਹੱਦ ਤੱਕ ਮਿਲਿਆ ਹੋਇਆ |
| `Grade 5 — Norwood VI` | Norwood VI — Bridge gone, large bald zone | ਨੌਰਵੁੱਡ VI — ਵਿਚਕਾਰ ਪੱਟੀ ਖ਼ਤਮ, ਵੱਡਾ ਗੰਜਾ ਹਿੱਸਾ |
| `Grade 5 — Norwood VII` | Norwood VII — Only horseshoe rim remains | ਨੌਰਵੁੱਡ VII — ਸਿਰਫ਼ ਕਿਨਾਰਿਆਂ ’ਤੇ ਵਾਲ ਬਚੇ |
| `Grade 1 — Ludwig 1` | Ludwig Grade 1 — Minimal thinning | ਲੁਡਵਿਗ ਗ੍ਰੇਡ 1 — ਬਹੁਤ ਥੋੜ੍ਹਾ ਵਿਰਲਾਪਨ |
| `Grade 2 — Ludwig 2` | Ludwig Grade 2 — Slight central thinning | ਲੁਡਵਿਗ ਗ੍ਰੇਡ 2 — ਮਾਂਗ ਕੋਲ ਥੋੜ੍ਹਾ ਵਿਰਲਾਪਨ |
| `Grade 3 — Ludwig III` | Ludwig III — Moderate thinning | ਲੁਡਵਿਗ III — ਦਰਮਿਆਨਾ ਵਿਰਲਾਪਨ |
| `Grade 3 — Ludwig I-1` | Ludwig I-1 — Increased thinning | ਲੁਡਵਿਗ I-1 — ਵਧਿਆ ਹੋਇਆ ਵਿਰਲਾਪਨ |
| `Grade 4 — Ludwig II-1` | Ludwig II-1 — Advanced thinning | ਲੁਡਵਿਗ II-1 — ਕਾਫ਼ੀ ਜ਼ਿਆਦਾ ਵਿਰਲਾਪਨ |
| `Grade 5 — Ludwig III-1` | Ludwig III-1 — Severe thinning | ਲੁਡਵਿਗ III-1 — ਬਹੁਤ ਗੰਭੀਰ ਵਿਰਲਾਪਨ |
| `None of these` | None of these | ਇਹਨਾਂ ਵਿੱਚੋਂ ਕੋਈ ਨਹੀਂ |

### `extra` — textarea

**Clinical intent:** Open-ended notes surfaced verbatim to the reviewing doctor.

| Key | English | Punjabi |
| --- | --- | --- |
| `extra.title` | Anything else Dr. FACT should know? (optional) | ਕੀ ਤੁਸੀਂ Dr. FACT ਨੂੰ ਹੋਰ ਕੁਝ ਦੱਸਣਾ ਚਾਹੁੰਦੇ ਹੋ? (ਵਿਕਲਪਿਕ) |
| `extra.placeholder` | Any other symptoms, medical history, treatments tried, or concerns... | ਕੋਈ ਹੋਰ ਲੱਛਣ, ਬਿਮਾਰੀ, ਕਰਵਾਏ ਇਲਾਜ ਜਾਂ ਕੋਈ ਚਿੰਤਾ… |

---

## Coverage

- Questions: 21 / 21
- Answer options: 116 / 116
- Chapter cards: 6 / 6

Enforced by `tests/localisation/assessment-locales.test.ts`, which fails
the build if any question, option or section loses its Punjabi entry,
or if the pack retains a key the protocol no longer defines.

---

## TRANSLATION_REVIEW_REQUIRED

Items where the **English source** is unclear or wrong. Per the localisation
brief these were not silently rewritten — the Punjabi renders the
clinically intended meaning, and the English needs a separate decision.

### 1. `hormonal` option `PCOS / PCOD only`

- **Original English label:** `PMOS / PCOS`
- **Problem:** `PMOS` is a typo. The stored answer code is `PCOS / PCOD only`,
  so the label and the code disagree, and `PMOS` is not a clinical entity.
- **Suggested improved English:** `PCOS / PCOD`
- **Hindi shipped:** `पीसीओएस / पीसीओडी` (renders the code's meaning, not the typo)
- **Action:** English label fix is a protocol edit; out of scope for a
  localisation change. Answer code must NOT change — it is in production data.

### 2. `scalp` option `Dandruff / white flakes`

- **Original English label:** `Dandruff`
- **Problem:** Label is narrower than the answer code, and sits next to
  `Dandruff + Itching + White flakes`, so "Dandruff" alone reads as the same
  thing minus symptoms. Patients cannot tell the two apart.
- **Suggested improved English:** `Dandruff / white flakes (no itching)`
- **Shipped:** `ਡੈਂਡਰਫ਼ / ਸਿੱਕਰੀ (ਚਿੱਟੇ ਫੰਬੇ)`
- **Action:** needs clinical sign-off before either language changes.

### 3. `count` / `hairtype` / `gut` option codes contain literal newlines

- **Problem:** several answer codes embed `\n` (e.g. `~20–50 strands\n(Normal range)`)
  because the original HTML questionnaire baked line breaks into the value.
- **Impact on localisation:** none — the Hindi pack keys match byte-for-byte and
  the test suite enforces it. Flagged so a future cleanup does not assume the
  codes are newline-free.
- **Action:** do not "tidy" these codes; they are in production data.

---

## LANGUAGE_REVIEW_REQUIRED

Items where the **Punjabi wording itself** is a judgement call. The
clinical meaning is correct and the answer codes are untouched — these are
vocabulary choices a native clinical reviewer should confirm or adjust.

### 1. `scalp` dandruff wording

- Shipped `ਡੈਂਡਰਫ਼ / ਸਿੱਕਰੀ`. Both terms are understood; confirm which your patients read faster, or keep both.

### 2. `scalp` first-use of "scalp"

- Rendered as `ਸਿਰ ਦੀ ਚਮੜੀ` throughout. Confirm whether a first-use gloss `ਸਕੈਲਪ (ਸਿਰ ਦੀ ਚਮੜੀ)` reads better for your patients.

### 3. `grade` Norwood/Ludwig descriptors

- Scale names are transliterated (ਨੌਰਵੁੱਡ, ਲੁਡਵਿਗ) and only the descriptor is Punjabi. Confirm the anatomical descriptions read naturally.
