# Dr FACT Hair Assessment — Telugu Translation Review

> **Generated file — do not edit by hand.**
> Produced by `scripts/build-review-doc.mjs` from the live protocol
> (`questionnaire.schema.json`) and the Telugu content pack
> (`apps/patient-portal/src/lib/assessment-i18n/content/te.ts`).
> Re-run the script after any change so this document can never describe
> wording the app no longer renders.

## How to review

You are reviewing the **Telugu** column only. The **Key** and **Answer code**
columns are internal identifiers — they are stored in the database and read
by the clinical engine, and they are deliberately identical in every
language. Changing them would change clinical meaning; changing the Telugu
changes only what the patient reads.

If a Telugu phrase is clinically wrong or hard for a patient to follow,
write the correction in the margin and we will apply it to the content pack.

**Voice rules applied:** respectful second person (`మీరు`);
patient-friendly Telugu over literal translation; familiar
Indian-English clinical terms retained where they read better; brand names
never translated (Dr. FACT, HairOS).

> **Note for the Telugu reviewer:** clear, modern, patient-friendly Telugu —
> the way a clinic assistant would explain things — not literary or
> government-document register. జుట్టు రాలడం for hair fall, తల చర్మం for scalp,
> చుండ్రు for dandruff. Familiar English-derived terms (హార్మోన్, థెరపీ,
> హెయిర్‌లైన్) are kept where patients read them more easily. Flag anything that
> reads as too formal or as a word-for-word English rendering.

---

## S1_PATIENT_IDENTITY — About You

### Chapter card

| Key | English | Telugu |
| --- | --- | --- |
| `S1_PATIENT_IDENTITY.title` | About You | మీ గురించి |
| `S1_PATIENT_IDENTITY.body` | A few quick details so we can personalise the rest of the assessment. | మీ గురించి కొంత సమాచారం మీ అంచనాను మరింత కచ్చితంగా చేయడానికి మాకు సహాయపడుతుంది. |

### `name` — text · required

**Clinical intent:** Patient identity for the report and doctor queue.

| Key | English | Telugu |
| --- | --- | --- |
| `name.title` | What is your full name? | మీ పూర్తి పేరు ఏమిటి? |
| `name.placeholder` | Your full name | మీ పూర్తి పేరు |

### `age` — number · required

**Clinical intent:** Drives age-gated option filtering (e.g. greying goal hidden at 30+) and hormonal windows.

| Key | English | Telugu |
| --- | --- | --- |
| `age.title` | How old are you? | మీ వయసు ఎంత? |
| `age.placeholder` | Your age in years | వయసు (సంవత్సరాలలో) |

### `goal` — multi_select · required

**Clinical intent:** Primary treatment objective. Regrowth-only suppresses active-shedding analysis.

| Key | English | Telugu |
| --- | --- | --- |
| `goal.title` | What are your major concerns? | జుట్టు గురించి మీ సమస్యను ఎంచుకోండి. |
| `goal.exclusivityToast` | Regrowth-only mode replaces active shedding analysis. | ఇప్పుడు కొత్త జుట్టు పెంచడంపై మాత్రమే దృష్టి ఉంటుంది — కొనసాగుతున్న జుట్టు రాలడం విశ్లేషణ తీసివేయబడింది. |

| Answer code (stored, never translated) | English label | Telugu label |
| --- | --- | --- |
| `Reduce hair fall and improve growth` | Reduce hair fall and improve quality & growth | జుట్టు రాలడం తగ్గాలి, జుట్టు నాణ్యత మరియు పెరుగుదల మెరుగవ్వాలి |
| `Hair fall is stopped but needs to regrow lost hair` | No active hair fall but need to better hair growth quality | జుట్టు రాలడం ఆగిపోయింది, కానీ జుట్టు పెరుగుదల మరియు నాణ్యత మెరుగుపరచాలి |
| `Early greying of hair` | Early greying of hair | చిన్న వయసులోనే జుట్టు తెల్లబడటం |

### `sex` — single_select · required

**Clinical intent:** Gates Norwood vs Ludwig grading and every female-specific hormonal option.

| Key | English | Telugu |
| --- | --- | --- |
| `sex.title` | What is your gender? | మీ లింగం ఏమిటి? |

| Answer code (stored, never translated) | English label | Telugu label |
| --- | --- | --- |
| `Male` | Male | పురుషుడు |
| `Female` | Female | స్త్రీ |
| `Other` | Other | ఇతర |

---

## S2_HAIR_LOSS_ASSESSMENT — Hair History

### Chapter card

| Key | English | Telugu |
| --- | --- | --- |
| `S2_HAIR_LOSS_ASSESSMENT.title` | Hair History | జుట్టు చరిత్ర |
| `S2_HAIR_LOSS_ASSESSMENT.body` | These questions help us recognise the pattern, pace and texture of what you are experiencing. | ఈ ప్రశ్నలు మీ జుట్టు ఏ విధంగా, ఎంత వేగంగా రాలుతోందో అర్థం చేసుకోవడానికి సహాయపడతాయి. |

### `duration` — single_select

**Clinical intent:** Acute (1–3 mo) vs chronic shedding — drives TE GOLD eligibility.

| Key | English | Telugu |
| --- | --- | --- |
| `duration.title` | How long have you been experiencing hair loss? | మీ జుట్టు ఎంతకాలంగా రాలుతోంది? |

| Answer code (stored, never translated) | English label | Telugu label |
| --- | --- | --- |
| `1–3 months` | 1–3 months | 1–3 నెలలు |
| `3–6 months` | 3–6 months | 3–6 నెలలు |
| `6–12 months` | 6–12 months | 6–12 నెలలు |
| `More than 1 year` | More than 1 year | 1 సంవత్సరం కంటే ఎక్కువ |

### `count` — single_select

**Clinical intent:** Shedding volume band; separates normal turnover from active telogen effluvium.

| Key | English | Telugu |
| --- | --- | --- |
| `count.title` | How much hair do you lose per day? | రోజుకు ఎన్ని వెంట్రుకలు రాలుతాయి? |

| Answer code (stored, never translated) | English label | Telugu label |
| --- | --- | --- |
| `~20–50 strands␊(Normal range)` | ~20–50 strands (Normal range) | సుమారు 20–50 వెంట్రుకలు (సాధారణం) |
| `~50–100 strands␊(Noticeable)` | ~50–100 strands (Noticeable) | సుమారు 50–100 వెంట్రుకలు (స్పష్టంగా కనిపిస్తుంది) |
| `100+ strands␊(Heavy loss)` | 100+ strands (Heavy loss) | 100 కంటే ఎక్కువ వెంట్రుకలు (చాలా ఎక్కువ) |
| `Just thinning,␊no visible fall` | Just thinning, no visible fall | జుట్టు పలుచబడుతోంది, రాలడం కనిపించడం లేదు |

### `hairtype` — multi_select

**Clinical intent:** Shedding morphology — distinguishes diffuse TE from patterned loss and alopecia areata.

| Key | English | Telugu |
| --- | --- | --- |
| `hairtype.title` | What type of hair fall are you seeing? | జుట్టు ఏ విధంగా రాలుతోంది? |

| Answer code (stored, never translated) | English label | Telugu label |
| --- | --- | --- |
| `Full-length hairs␊with white bulb` | Full-length hairs with white bulb | పూర్తి పొడవు వెంట్రుకలు, మొదట్లో తెల్లని బల్బుతో |
| `Hair on pillow /␊floor / shower` | Hair on pillow / floor / shower | దిండు, నేల లేదా స్నానం చేసేటప్పుడు జుట్టు రాలడం |
| `Widening parting␊or thinning` | Widening parting or thinning | పాపిడి వెడల్పు అవడం లేదా జుట్టు పలుచబడటం |
| `Circular bald␊patches/␊Coin-sized␊bald spots` | Circular bald patches / Coin-sized bald spots | గుండ్రని బట్టతల మచ్చలు / నాణెం పరిమాణంలో బట్టతల మచ్చలు |
| `None of the above` | None of the above | పైవేవీ కావు |

---

## S3_SCALP_CONDITION — Symptoms

### Chapter card

| Key | English | Telugu |
| --- | --- | --- |
| `S3_SCALP_CONDITION.title` | Symptoms | లక్షణాలు |
| `S3_SCALP_CONDITION.body` | The scalp environment is often the silent factor behind shedding. A few short questions ahead. | తల చర్మం చాలాసార్లు జుట్టు రాలడానికి గుర్తించని కారణం అవుతుంది. ముందు కొన్ని చిన్న ప్రశ్నలు ఉన్నాయి. |

### `scalp` — multi_select · required

**Clinical intent:** Scalp environment: inflammation, seborrhoea, dandruff scoring.

| Key | English | Telugu |
| --- | --- | --- |
| `scalp.title` | What's your scalp like right now? | ప్రస్తుతం మీ తల చర్మం ఎలా ఉంది? |

| Answer code (stored, never translated) | English label | Telugu label |
| --- | --- | --- |
| `Dandruff / white flakes` | Dandruff | చుండ్రు / తెల్లని పొట్టు |
| `Dandruff + Itching + White flakes` | Dandruff + Itching + White flakes | చుండ్రు + దురద + తెల్లని పొట్టు |
| `Oily scalp` | Oily scalp | తల చర్మం జిడ్డుగా |
| `Dry scalp` | Dry scalp | తల చర్మం పొడిగా |
| `Redness or irritation` | Redness or irritation | ఎరుపు లేదా చికాకు |
| `Boils or pimples` | Boils or pimples | కురుపులు లేదా మొటిమలు |
| `Burning sensation` | Burning sensation | మంట అనిపించడం |
| `Normal scalp` | Normal scalp | సాధారణం — ఎలాంటి ఇబ్బంది లేదు |
| `Psoriasis / Inflammation` | Psoriasis / Inflammation | సోరియాసిస్ / వాపు |

---

## S4_MEDICAL_HISTORY — Lifestyle

### Chapter card

| Key | English | Telugu |
| --- | --- | --- |
| `S4_MEDICAL_HISTORY.title` | Lifestyle | జీవనశైలి |
| `S4_MEDICAL_HISTORY.body` | Sleep, stress and routines shape the growth cycle more than most people realise. | నిద్ర, ఒత్తిడి మరియు రోజువారీ అలవాట్లు జుట్టు పెరుగుదలపై ప్రభావం చూపుతాయి. |

### `cause` — multi_select · required

**Clinical intent:** Patient-perceived aetiology; feeds cause ranking alongside objective signals.

| Key | English | Telugu |
| --- | --- | --- |
| `cause.title` | What do you think is the cause for your hair loss? | మీ అభిప్రాయంలో జుట్టు రాలడానికి కారణం ఏమై ఉంటుంది? |

| Answer code (stored, never translated) | English label | Telugu label |
| --- | --- | --- |
| `Stress / Anxiety / Depression` | Stress / Anxiety / Depression | ఒత్తిడి / ఆందోళన / కుంగుబాటు |
| `Genetics / Family history` | Genetics / Family history | వంశపారంపర్యం / కుటుంబంలో ఈ సమస్య ఉండటం |
| `Nutritional deficiencies` | Nutritional deficiencies | పోషక పదార్థాల లోపం |
| `Medication / Recent Illness / Surgery` | Medication / Recent Illness / Surgery | ఏదైనా మందు / ఇటీవలి అనారోగ్యం / శస్త్రచికిత్స |
| `Post partum — still feeding` | Post partum — still feeding | ప్రసవం తర్వాత — ఇంకా పాలు ఇస్తున్నారు |
| `Post partum — not feeding` | Post partum — not feeding | ప్రసవం తర్వాత — పాలు ఇవ్వడం లేదు |
| `Hair pulling habit (Trichotillomania)` | Hair pulling habit (Trichotillomania) | జుట్టు లాగే అలవాటు (ట్రైకోటిల్లోమేనియా) |
| `Hard water` | Hard water | గట్టి నీరు (హార్డ్ వాటర్) |
| `Post GLP-1 receptor agonist (hair loss within 6 months)` | Post GLP-1 receptor agonist (hair loss within 6 months) | GLP-1 బరువు తగ్గించే మందు తర్వాత — 6 నెలల్లోపు జుట్టు రాలడం |
| `Post GLP-1 receptor agonist (hair loss after 6 months)` | Post GLP-1 receptor agonist (hair loss after 6 months) | GLP-1 బరువు తగ్గించే మందు తర్వాత — 6 నెలల తర్వాత జుట్టు రాలడం |
| `Post crash diet` | Rapid weight loss / Crash diet | వేగంగా బరువు తగ్గడం / క్రాష్ డైట్ |
| `Not sure` | Not sure | ఖచ్చితంగా తెలియదు |
| `None of the above` | None of the above | పైవేవీ కావు |

### `immunity` — multi_select · required

**Clinical intent:** Autoimmune and atopic signals; alopecia areata detection.

| Key | English | Telugu |
| --- | --- | --- |
| `immunity.title` | Any immunity or skin-related issues? | మీకు రోగనిరోధక శక్తి లేదా చర్మానికి సంబంధించిన ఏదైనా సమస్య ఉందా? |

| Answer code (stored, never translated) | English label | Telugu label |
| --- | --- | --- |
| `Frequent infections / cold / fever` | Frequent infections / cold / fever | తరచూ ఇన్‌ఫెక్షన్లు / జలుబు / జ్వరం |
| `Allergies` | Allergies | అలెర్జీలు |
| `Asthma` | Asthma | ఆస్తమా (ఉబ్బసం) |
| `Skin rashes or eczema` | Skin rashes or eczema | చర్మంపై దద్దుర్లు లేదా ఎగ్జిమా |
| `Recurrent Acne / Acne prone skin` | Recurrent Acne / Acne prone skin | తరచూ మొటిమలు / మొటిమల చర్మం |
| `Alopecia Areata (circular patches)` | Alopecia Areata (circular patches) | అలోపేసియా ఏరియాటా (గుండ్రని బట్టతల మచ్చలు) |
| `Mouth ulcers` | Mouth ulcers | నోటి పుండ్లు |
| `None of the above` | None of the above | పైవేవీ కావు |

### `lifestyle` — multi_select · required

**Clinical intent:** Modifiable lifestyle drivers — metabolic, oxidative and circadian load.

| Key | English | Telugu |
| --- | --- | --- |
| `lifestyle.title` | How is your lifestyle? | మీ జీవనశైలి ఎలా ఉంటుంది? |

| Answer code (stored, never translated) | English label | Telugu label |
| --- | --- | --- |
| `Smoking / Vaping` | Smoking / Vaping | ధూమపానం / వేపింగ్ |
| `Alcohol (8–10×/month)` | Alcohol (8–10×/month) | మద్యం (నెలకు 8–10 సార్లు) |
| `Bodybuilding / Heavy gym` | Bodybuilding / Heavy gym | బాడీబిల్డింగ్ / భారీ జిమ్ |
| `Obesity / Sedentary / Struggle to lose weight / Slowly gaining weight` | Obesity / Struggle to lose weight | ఊబకాయం / బరువు తగ్గడంలో ఇబ్బంది |
| `Erratic / Outside eating (3–4×/week)` | Irregular eating time / Outside eating (3–4×/week) | భోజన సమయాలు క్రమం తప్పడం / బయటి ఆహారం (వారానికి 3–4 సార్లు) |
| `Night shift work` | Night shift work | రాత్రి షిఫ్ట్ పని |
| `Frequent flying` | Frequent flying | తరచూ విమాన ప్రయాణం |
| `None of the above` | None of the above | పైవేవీ కావు |

### `thyroid` — multi_select · required

**Clinical intent:** Thyroid and glycaemic status. Mutually exclusive hypo/hyper pairs.

| Key | English | Telugu |
| --- | --- | --- |
| `thyroid.title` | Do you have either of the following conditions? | వీటిలో ఏదైనా సమస్య మీకు ఉందా? |
| `thyroid.exclusivityToast` | Selected the contradicting option — replacing the previous one. | ఈ ఎంపిక మునుపటి ఎంపికకు విరుద్ధం, అందుకే మునుపటిది తీసివేయబడింది. |

| Answer code (stored, never translated) | English label | Telugu label |
| --- | --- | --- |
| `Hypothyroidism` | Hypothyroidism | హైపోథైరాయిడ్ (థైరాయిడ్ తక్కువ) |
| `Hyperthyroidism` | Hyperthyroidism | హైపర్‌థైరాయిడ్ (థైరాయిడ్ ఎక్కువ) |
| `Pre diabetes` | Pre diabetes | ప్రీ-డయాబెటిస్ (షుగర్ పెరగడం మొదలు) |
| `Diabetes` | Diabetes | మధుమేహం (డయాబెటిస్) |
| `Not Applicable` | Not Applicable | పైవేవీ కావు |

### `medical` — single_select · required

**Clinical intent:** Chronic-condition gate for the free-text follow-up below.

| Key | English | Telugu |
| --- | --- | --- |
| `medical.title` | Are you currently under treatment for any chronic medical condition? | మీరు ఏదైనా దీర్ఘకాలిక వ్యాధికి చికిత్స తీసుకుంటున్నారా? |

| Answer code (stored, never translated) | English label | Telugu label |
| --- | --- | --- |
| `Yes, currently on medication` | Yes, currently on medication | అవును, ప్రస్తుతం మందులు వాడుతున్నాను |
| `No, no chronic conditions` | No, no chronic conditions | లేదు, ఎలాంటి దీర్ఘకాలిక వ్యాధి లేదు |

### `medical_detail` — text

**Clinical intent:** Free-text medication and condition capture for doctor review.

| Key | English | Telugu |
| --- | --- | --- |
| `medical_detail.title` | Please tell us which condition(s) you are being treated for and any medications you are currently taking: | ఏ వ్యాధికి చికిత్స జరుగుతోంది మరియు మీరు ఏ మందులు వాడుతున్నారో చెప్పండి: |
| `medical_detail.placeholder` | e.g. Hypothyroidism, Diabetes, BP — metformin, levothyroxine... | ఉదా — థైరాయిడ్, మధుమేహం, బీపీ; మందులు — మెట్‌ఫార్మిన్, లెవోథైరాక్సిన్… |

### `hormonal` — multi_select

**Clinical intent:** Female hormonal axis: PCOS, pregnancy, postpartum, menopause continuum.

| Key | English | Telugu |
| --- | --- | --- |
| `hormonal.title` | Any hormonal or reproductive health issues? | మీకు హార్మోన్లు లేదా స్త్రీ ఆరోగ్యానికి సంబంధించిన ఏదైనా సమస్య ఉందా? |
| `hormonal.exclusivityToast` | Selected the contradicting reproductive state — replacing the previous one. | ఈ పరిస్థితి మునుపటి ఎంపికతో సరిపోదు, అందుకే మునుపటిది తీసివేయబడింది. |

| Answer code (stored, never translated) | English label | Telugu label |
| --- | --- | --- |
| `PCOS / PCOD only` | PMOS / PCOS | పీసీఓఎస్ / పీసీఓడీ |
| `Endometriosis` | Endometriosis | ఎండోమెట్రియోసిస్ |
| `Heavy bleeding periods` | Heavy bleeding periods | పీరియడ్స్‌లో ఎక్కువ రక్తస్రావం |
| `Currently pregnant` | Currently pregnant | ప్రస్తుతం గర్భవతి |
| `Post-delivery or breastfeeding` | Post-delivery or breastfeeding | ప్రసవం తర్వాత లేదా పాలు ఇస్తున్నారు |
| `Miscarriage` | Miscarriage | గర్భస్రావం |
| `Peri-menopause` | Peri-menopause | రుతుక్రమం ఆగే ముందు దశ (పెరి-మెనోపాజ్) |
| `Post-menopause` | Post-menopause | రుతుక్రమం ఆగిపోయిన తర్వాత |
| `Hormone Replacement Therapy (HRT)` | Hormone Replacement Therapy (HRT) | హార్మోన్ రీప్లేస్‌మెంట్ థెరపీ (HRT) |
| `Post-hysterectomy` | Post-hysterectomy | గర్భాశయం తొలగించిన తర్వాత |
| `None of the above` | None of the above | పైవేవీ కావు |

---

## S5_NUTRITION_AND_DIET — Nutrition, Diet & Treatments

### Chapter card

| Key | English | Telugu |
| --- | --- | --- |
| `S5_NUTRITION_AND_DIET.title` | Nutrition, Diet & Treatments | పోషణ, ఆహారం మరియు ట్రీట్‌మెంట్ |
| `S5_NUTRITION_AND_DIET.body` | Subtle nutritional gaps can mimic genetic loss. We are looking for the difference. | పోషణ లోపం కూడా జుట్టు రాలడానికి కారణం కావచ్చు. |

### `gut` — multi_select · required

**Clinical intent:** Absorption capacity — GI GOLD trigger set is a strict subset of these.

| Key | English | Telugu |
| --- | --- | --- |
| `gut.title` | Any gut or digestive issues? | మీకు కడుపు లేదా జీర్ణక్రియకు సంబంధించిన ఏదైనా సమస్య ఉందా? |

| Answer code (stored, never translated) | English label | Telugu label |
| --- | --- | --- |
| `Bloating / gas` | Bloating / gas | కడుపు ఉబ్బరం / గ్యాస్ |
| `Constipation` | Constipation | మలబద్ధకం |
| `IBS / Crohn's` | IBS / Crohn's | ఐబీఎస్ / క్రోన్స్ |
| `Acid reflux␊(heartburn) /␊GERD␊(Chronic Heartburn)` | Acid reflux (heartburn) / GERD (Chronic Heartburn) | ఎసిడిటీ, ఛాతీలో మంట / GERD (నిరంతర మంట) |
| `Indigestion` | Indigestion | అజీర్ణం |
| `No gut issues` | No gut issues | కడుపుకు సంబంధించిన ఎలాంటి సమస్య లేదు |

### `deficiency` — multi_select · required

**Clinical intent:** Confirmed lab deficiencies (iron, D3, B12).

| Key | English | Telugu |
| --- | --- | --- |
| `deficiency.title` | Any confirmed nutritional deficiencies? | పరీక్షలో పోషక పదార్థాల లోపం ఏదైనా కనిపించిందా? |

| Answer code (stored, never translated) | English label | Telugu label |
| --- | --- | --- |
| `Iron / Anaemia` | Iron / Anaemia | ఐరన్ లోపం / రక్తహీనత (అనీమియా) |
| `Vitamin D3` | Vitamin D3 | విటమిన్ D3 |
| `Vitamin B12` | Vitamin B12 | విటమిన్ B12 |
| `None / Not tested` | None / Not tested | ఏదీ లేదు / పరీక్ష చేయించలేదు |

### `diet` — multi_select · required

**Clinical intent:** Dietary pattern and protein adequacy.

| Key | English | Telugu |
| --- | --- | --- |
| `diet.title` | What best describes your diet? | మీ ఆహారం ఎలా ఉంటుంది? |

| Answer code (stored, never translated) | English label | Telugu label |
| --- | --- | --- |
| `Normal diet` | Normal diet | సాధారణ ఆహారం |
| `Vegetarian` | Vegetarian | శాకాహారం |
| `Vegan` | Vegan | వీగన్ (ఏ జంతు ఉత్పత్తులూ లేనిది) |
| `Non-vegetarian` | Non-vegetarian | మాంసాహారం |
| `Pescatarian` | Pescatarian | శాకాహారం, కానీ చేపలు తింటారు |
| `High protein diet` | High protein diet | హై-ప్రోటీన్ ఆహారం |
| `Irregular / poor diet` | Irregular / poor diet | క్రమం తప్పిన లేదా బలహీనమైన ఆహారం |
| `Crash Diet / Keto / IF` | Crash / Keto / Intermittent fasting | క్రాష్ డైట్ / కీటో / ఇంటర్‌మిటెంట్ ఫాస్టింగ్ |
| `None of the above` | None of the above | పైవేవీ కావు |

### `treatment` — multi_select · required

**Clinical intent:** Heat and chemical damage load on the shaft.

| Key | English | Telugu |
| --- | --- | --- |
| `treatment.title` | Any heat or chemical treatments on your hair? | జుట్టుకు ఏదైనా హీట్ లేదా కెమికల్ ట్రీట్‌మెంట్ చేయించారా? |

| Answer code (stored, never translated) | English label | Telugu label |
| --- | --- | --- |
| `Heat styling (straightener etc.)` | Heat styling (straightener etc.) | హీట్ స్టైలింగ్ (స్ట్రెయిట్‌నర్ మొదలైనవి) |
| `Chemical treatment (colour / keratin)` | Chemical treatment (colour / keratin) | కెమికల్ ట్రీట్‌మెంట్ (కలర్ / కెరాటిన్) |
| `No heat or chemical treatments` | No heat or chemical treatments | ఎలాంటి హీట్ లేదా కెమికల్ ట్రీట్‌మెంట్ లేదు |

---

## S6_GRADE_AND_ADDITIONAL — The Final Picture

### Chapter card

| Key | English | Telugu |
| --- | --- | --- |
| `S6_GRADE_AND_ADDITIONAL.title` | The Final Picture | పూర్తి చిత్రం |
| `S6_GRADE_AND_ADDITIONAL.body` | A few final questions to complete your hair profile. | మీ జుట్టు ప్రొఫైల్‌ను పూర్తి చేయడానికి కొన్ని చివరి ప్రశ్నలు. |

### `grade` — image_select

**Clinical intent:** Visual severity grade — Norwood (male) or Ludwig (female).

| Key | English | Telugu |
| --- | --- | --- |
| `grade.title` | Which image best describes your hair loss right now? | వీటిలో ఏ చిత్రం మీ ప్రస్తుత పరిస్థితికి ఎక్కువగా సరిపోతుంది? |

| Answer code (stored, never translated) | English label | Telugu label |
| --- | --- | --- |
| `Grade 1 — Norwood I` | Norwood I — No visible recession | నార్వుడ్ I — హెయిర్‌లైన్‌లో ఎలాంటి మార్పు లేదు |
| `Grade 1 — Norwood II` | Norwood II — Slight temporal recession | నార్వుడ్ II — కణతల దగ్గర కొద్దిగా వెనక్కి జరగడం |
| `Grade 2 — Norwood IIa` | Norwood IIa — Anterior recession | నార్వుడ్ IIa — ముందరి హెయిర్‌లైన్ వెనక్కి జరగడం |
| `Grade 2 — Norwood III` | Norwood III — Frontotemporal recession | నార్వుడ్ III — నుదురు మరియు కణతలు, రెండు వైపులా వెనక్కి జరగడం |
| `Grade 2 — Norwood III vertex` | Norwood III vertex — Crown thinning begins | నార్వుడ్ III వర్టెక్స్ — తల పైభాగంలో (క్రౌన్) పలుచబడటం మొదలు |
| `Grade 2 — Norwood IIIa` | Norwood IIIa — Deeper anterior recession | నార్వుడ్ IIIa — ముందరి హెయిర్‌లైన్ ఇంకా వెనక్కి |
| `Grade 3 — Norwood IV` | Norwood IV — Hairline + vertex loss, bridge intact | నార్వుడ్ IV — హెయిర్‌లైన్ మరియు క్రౌన్ రెండూ ప్రభావితం, మధ్యలో పట్టీ మిగిలి ఉంది |
| `Grade 3 — Norwood IVa` | Norwood IVa — Anterior loss extends to mid-scalp | నార్వుడ్ IVa — ముందరి భాగం తల మధ్య వరకు ఖాళీ |
| `Grade 4 — Norwood V` | Norwood V — Hairline + vertex merging, bridge thinning | నార్వుడ్ V — ముందరి భాగం మరియు క్రౌన్ కలవడం మొదలు, మధ్య పట్టీ పలుచగా |
| `Grade 4 — Norwood Va` | Norwood Va — Advanced anterior merging | నార్వుడ్ Va — ముందరి భాగం చాలావరకు కలిసిపోయింది |
| `Grade 5 — Norwood VI` | Norwood VI — Bridge gone, large bald zone | నార్వుడ్ VI — మధ్య పట్టీ అంతమైంది, పెద్ద బట్టతల భాగం |
| `Grade 5 — Norwood VII` | Norwood VII — Only horseshoe rim remains | నార్వుడ్ VII — అంచుల్లో మాత్రమే జుట్టు మిగిలింది |
| `Grade 1 — Ludwig 1` | Ludwig Grade 1 — Minimal thinning | లుడ్విగ్ గ్రేడ్ 1 — చాలా స్వల్ప పలుచదనం |
| `Grade 2 — Ludwig 2` | Ludwig Grade 2 — Slight central thinning | లుడ్విగ్ గ్రేడ్ 2 — పాపిడి దగ్గర కొద్దిగా పలుచదనం |
| `Grade 3 — Ludwig III` | Ludwig III — Moderate thinning | లుడ్విగ్ III — మధ్యస్థ పలుచదనం |
| `Grade 3 — Ludwig I-1` | Ludwig I-1 — Increased thinning | లుడ్విగ్ I-1 — పెరిగిన పలుచదనం |
| `Grade 4 — Ludwig II-1` | Ludwig II-1 — Advanced thinning | లుడ్విగ్ II-1 — చాలా ఎక్కువ పలుచదనం |
| `Grade 5 — Ludwig III-1` | Ludwig III-1 — Severe thinning | లుడ్విగ్ III-1 — చాలా తీవ్రమైన పలుచదనం |
| `None of these` | None of these | వీటిలో ఏదీ కాదు |

### `extra` — textarea

**Clinical intent:** Open-ended notes surfaced verbatim to the reviewing doctor.

| Key | English | Telugu |
| --- | --- | --- |
| `extra.title` | Anything else Dr. FACT should know? (optional) | Dr. FACT కి మీరు ఇంకేమైనా చెప్పాలనుకుంటున్నారా? (ఐచ్ఛికం) |
| `extra.placeholder` | Any other symptoms, medical history, treatments tried, or concerns... | ఇతర ఏవైనా లక్షణాలు, వ్యాధులు, చేయించుకున్న చికిత్సలు లేదా ఏదైనా ఆందోళన… |

---

## Coverage

- Questions: 21 / 21
- Answer options: 116 / 116
- Chapter cards: 6 / 6

Enforced by `tests/localisation/assessment-locales.test.ts`, which fails
the build if any question, option or section loses its Telugu entry,
or if the pack retains a key the protocol no longer defines.

---

## TRANSLATION_REVIEW_REQUIRED

Items where the **English source** is unclear or wrong. Per the localisation
brief these were not silently rewritten — the Telugu renders the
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
- **Shipped:** `చుండ్రు / తెల్లని పొట్టు`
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

Items where the **Telugu wording itself** is a judgement call. The
clinical meaning is correct and the answer codes are untouched — these are
vocabulary choices a native clinical reviewer should confirm or adjust.

### 1. Assessment noun `అంచనా`

- Used throughout for "assessment". The English loan `అసెస్‌మెంట్` may read clearer to some patients. Pick one and keep it consistent.

### 2. `scalp` first-use of "scalp"

- Rendered as `తల చర్మం` throughout. Confirm whether a first-use gloss `స్కాల్ప్ (తల చర్మం)` reads better.

### 3. `grade` Norwood/Ludwig descriptors

- Scale names are transliterated (నార్వుడ్, లుడ్విగ్) and only the descriptor is Telugu. Confirm the anatomical descriptions read naturally.
