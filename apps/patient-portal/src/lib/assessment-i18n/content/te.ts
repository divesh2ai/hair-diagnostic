/**
 * Telugu content pack for the hair assessment protocol.
 *
 * ─────────────────────────────────────────────────────────────────────────────
 * READ THIS BEFORE EDITING
 *
 * Every key in `options` is a canonical ANSWER CODE — the protocol's
 * `SchemaOption.value`, which the runtime stores in `answers` and every
 * clinical engine downstream reads. Some of these codes contain literal `\n`
 * (the original HTML questionnaire baked line breaks into the value). The keys
 * must match those strings byte-for-byte, newlines included, or the Telugu
 * label silently falls back to English.
 *
 * NEVER translate a key. Only ever translate the value.
 *
 * `tests/localisation/assessment-locales.test.ts` asserts that every question
 * and every option in the live protocol has a key here, and that no key here is
 * orphaned — so a protocol edit that renames an option fails the suite instead
 * of quietly degrading Telugu to English.
 *
 * Clinically loaded wording (pregnancy, miscarriage, PCOS, thyroid, diabetes,
 * GLP-1, menopause, anaemia, alopecia, psoriasis …) preserves the exact English
 * clinical intent and is flagged for native clinical review in
 * docs/localisation/assessment-te-review.md — the label is presentation only
 * and never changes the answer code the engine reads.
 * ─────────────────────────────────────────────────────────────────────────────
 */

import type { AssessmentContentPack } from '../types';

export const teContent: AssessmentContentPack = {
  sections: {
    S1_PATIENT_IDENTITY: {
      title: 'మీ గురించి',
      body: 'మీ గురించి కొంత సమాచారం మీ అంచనాను మరింత కచ్చితంగా చేయడానికి మాకు సహాయపడుతుంది.',
    },
    S2_HAIR_LOSS_ASSESSMENT: {
      title: 'జుట్టు చరిత్ర',
      body: 'ఈ ప్రశ్నలు మీ జుట్టు ఏ విధంగా, ఎంత వేగంగా రాలుతోందో అర్థం చేసుకోవడానికి సహాయపడతాయి.',
    },
    S3_SCALP_CONDITION: {
      title: 'లక్షణాలు',
      body: 'తల చర్మం చాలాసార్లు జుట్టు రాలడానికి గుర్తించని కారణం అవుతుంది. ముందు కొన్ని చిన్న ప్రశ్నలు ఉన్నాయి.',
    },
    S4_MEDICAL_HISTORY: {
      title: 'జీవనశైలి',
      body: 'నిద్ర, ఒత్తిడి మరియు రోజువారీ అలవాట్లు జుట్టు పెరుగుదలపై ప్రభావం చూపుతాయి.',
    },
    S5_NUTRITION_AND_DIET: {
      title: 'పోషణ, ఆహారం మరియు ట్రీట్‌మెంట్',
      body: 'పోషణ లోపం కూడా జుట్టు రాలడానికి కారణం కావచ్చు.',
    },
    S6_GRADE_AND_ADDITIONAL: {
      title: 'పూర్తి చిత్రం',
      body: 'మీ జుట్టు ప్రొఫైల్‌ను పూర్తి చేయడానికి కొన్ని చివరి ప్రశ్నలు.',
    },
  },

  questions: {
    // ── S1 · Patient identity ────────────────────────────────────────────────
    name: {
      title: 'మీ పూర్తి పేరు ఏమిటి?',
      placeholder: 'మీ పూర్తి పేరు',
    },
    age: {
      title: 'మీ వయసు ఎంత?',
      placeholder: 'వయసు (సంవత్సరాలలో)',
    },
    goal: {
      title: 'జుట్టు గురించి మీ సమస్యను ఎంచుకోండి.',
      exclusivityToast:
        'ఇప్పుడు కొత్త జుట్టు పెంచడంపై మాత్రమే దృష్టి ఉంటుంది — కొనసాగుతున్న జుట్టు రాలడం విశ్లేషణ తీసివేయబడింది.',
      options: {
        'Reduce hair fall and improve growth':
          'జుట్టు రాలడం తగ్గాలి, జుట్టు నాణ్యత మరియు పెరుగుదల మెరుగవ్వాలి',
        'Hair fall is stopped but needs to regrow lost hair':
          'జుట్టు రాలడం ఆగిపోయింది, కానీ జుట్టు పెరుగుదల మరియు నాణ్యత మెరుగుపరచాలి',
        'Early greying of hair': 'చిన్న వయసులోనే జుట్టు తెల్లబడటం',
      },
    },
    sex: {
      title: 'మీ లింగం ఏమిటి?',
      options: {
        Male: 'పురుషుడు',
        Female: 'స్త్రీ',
        Other: 'ఇతర',
      },
    },

    // ── S2 · Hair loss assessment ────────────────────────────────────────────
    duration: {
      title: 'మీ జుట్టు ఎంతకాలంగా రాలుతోంది?',
      options: {
        '1–3 months': '1–3 నెలలు',
        '3–6 months': '3–6 నెలలు',
        '6–12 months': '6–12 నెలలు',
        'More than 1 year': '1 సంవత్సరం కంటే ఎక్కువ',
      },
    },
    count: {
      title: 'రోజుకు ఎన్ని వెంట్రుకలు రాలుతాయి?',
      options: {
        '~20–50 strands\n(Normal range)': 'సుమారు 20–50 వెంట్రుకలు (సాధారణం)',
        '~50–100 strands\n(Noticeable)': 'సుమారు 50–100 వెంట్రుకలు (స్పష్టంగా కనిపిస్తుంది)',
        '100+ strands\n(Heavy loss)': '100 కంటే ఎక్కువ వెంట్రుకలు (చాలా ఎక్కువ)',
        'Just thinning,\nno visible fall': 'జుట్టు పలుచబడుతోంది, రాలడం కనిపించడం లేదు',
      },
    },
    hairtype: {
      title: 'జుట్టు ఏ విధంగా రాలుతోంది?',
      options: {
        'Full-length hairs\nwith white bulb': 'పూర్తి పొడవు వెంట్రుకలు, మొదట్లో తెల్లని బల్బుతో',
        'Hair on pillow /\nfloor / shower': 'దిండు, నేల లేదా స్నానం చేసేటప్పుడు జుట్టు రాలడం',
        'Widening parting\nor thinning': 'పాపిడి వెడల్పు అవడం లేదా జుట్టు పలుచబడటం',
        'Circular bald\npatches/\nCoin-sized\nbald spots': 'గుండ్రని బట్టతల మచ్చలు / నాణెం పరిమాణంలో బట్టతల మచ్చలు',
        'None of the above': 'పైవేవీ కావు',
      },
    },

    // ── S3 · Scalp condition ─────────────────────────────────────────────────
    scalp: {
      title: 'ప్రస్తుతం మీ తల చర్మం ఎలా ఉంది?',
      options: {
        'Dandruff / white flakes': 'చుండ్రు / తెల్లని పొట్టు',
        'Dandruff + Itching + White flakes': 'చుండ్రు + దురద + తెల్లని పొట్టు',
        'Oily scalp': 'తల చర్మం జిడ్డుగా',
        'Dry scalp': 'తల చర్మం పొడిగా',
        'Redness or irritation': 'ఎరుపు లేదా చికాకు',
        'Boils or pimples': 'కురుపులు లేదా మొటిమలు',
        'Burning sensation': 'మంట అనిపించడం',
        'Normal scalp': 'సాధారణం — ఎలాంటి ఇబ్బంది లేదు',
        'Psoriasis / Inflammation': 'సోరియాసిస్ / వాపు',
      },
    },

    // ── S4 · Medical history & causes ────────────────────────────────────────
    cause: {
      title: 'మీ అభిప్రాయంలో జుట్టు రాలడానికి కారణం ఏమై ఉంటుంది?',
      options: {
        'Stress / Anxiety / Depression': 'ఒత్తిడి / ఆందోళన / కుంగుబాటు',
        'Genetics / Family history': 'వంశపారంపర్యం / కుటుంబంలో ఈ సమస్య ఉండటం',
        'Nutritional deficiencies': 'పోషక పదార్థాల లోపం',
        'Medication / Recent Illness / Surgery': 'ఏదైనా మందు / ఇటీవలి అనారోగ్యం / శస్త్రచికిత్స',
        'Post partum — still feeding': 'ప్రసవం తర్వాత — ఇంకా పాలు ఇస్తున్నారు',
        'Post partum — not feeding': 'ప్రసవం తర్వాత — పాలు ఇవ్వడం లేదు',
        'Hair pulling habit (Trichotillomania)': 'జుట్టు లాగే అలవాటు (ట్రైకోటిల్లోమేనియా)',
        'Hard water': 'గట్టి నీరు (హార్డ్ వాటర్)',
        'Post GLP-1 receptor agonist (hair loss within 6 months)':
          'GLP-1 బరువు తగ్గించే మందు తర్వాత — 6 నెలల్లోపు జుట్టు రాలడం',
        'Post GLP-1 receptor agonist (hair loss after 6 months)':
          'GLP-1 బరువు తగ్గించే మందు తర్వాత — 6 నెలల తర్వాత జుట్టు రాలడం',
        'Post crash diet': 'వేగంగా బరువు తగ్గడం / క్రాష్ డైట్',
        'Not sure': 'ఖచ్చితంగా తెలియదు',
        'None of the above': 'పైవేవీ కావు',
      },
    },
    immunity: {
      title: 'మీకు రోగనిరోధక శక్తి లేదా చర్మానికి సంబంధించిన ఏదైనా సమస్య ఉందా?',
      options: {
        'Frequent infections / cold / fever': 'తరచూ ఇన్‌ఫెక్షన్లు / జలుబు / జ్వరం',
        Allergies: 'అలెర్జీలు',
        Asthma: 'ఆస్తమా (ఉబ్బసం)',
        'Skin rashes or eczema': 'చర్మంపై దద్దుర్లు లేదా ఎగ్జిమా',
        'Recurrent Acne / Acne prone skin': 'తరచూ మొటిమలు / మొటిమల చర్మం',
        'Alopecia Areata (circular patches)': 'అలోపేసియా ఏరియాటా (గుండ్రని బట్టతల మచ్చలు)',
        'Mouth ulcers': 'నోటి పుండ్లు',
        'None of the above': 'పైవేవీ కావు',
      },
    },
    lifestyle: {
      title: 'మీ జీవనశైలి ఎలా ఉంటుంది?',
      options: {
        'Smoking / Vaping': 'ధూమపానం / వేపింగ్',
        'Alcohol (8–10×/month)': 'మద్యం (నెలకు 8–10 సార్లు)',
        'Bodybuilding / Heavy gym': 'బాడీబిల్డింగ్ / భారీ జిమ్',
        'Obesity / Sedentary / Struggle to lose weight / Slowly gaining weight':
          'ఊబకాయం / బరువు తగ్గడంలో ఇబ్బంది',
        'Erratic / Outside eating (3–4×/week)':
          'భోజన సమయాలు క్రమం తప్పడం / బయటి ఆహారం (వారానికి 3–4 సార్లు)',
        'Night shift work': 'రాత్రి షిఫ్ట్ పని',
        'Frequent flying': 'తరచూ విమాన ప్రయాణం',
        'None of the above': 'పైవేవీ కావు',
      },
    },
    thyroid: {
      title: 'వీటిలో ఏదైనా సమస్య మీకు ఉందా?',
      exclusivityToast: 'ఈ ఎంపిక మునుపటి ఎంపికకు విరుద్ధం, అందుకే మునుపటిది తీసివేయబడింది.',
      options: {
        Hypothyroidism: 'హైపోథైరాయిడ్ (థైరాయిడ్ తక్కువ)',
        Hyperthyroidism: 'హైపర్‌థైరాయిడ్ (థైరాయిడ్ ఎక్కువ)',
        'Pre diabetes': 'ప్రీ-డయాబెటిస్ (షుగర్ పెరగడం మొదలు)',
        Diabetes: 'మధుమేహం (డయాబెటిస్)',
        'Not Applicable': 'పైవేవీ కావు',
      },
    },
    medical: {
      title: 'మీరు ఏదైనా దీర్ఘకాలిక వ్యాధికి చికిత్స తీసుకుంటున్నారా?',
      options: {
        'Yes, currently on medication': 'అవును, ప్రస్తుతం మందులు వాడుతున్నాను',
        'No, no chronic conditions': 'లేదు, ఎలాంటి దీర్ఘకాలిక వ్యాధి లేదు',
      },
    },
    medical_detail: {
      title: 'ఏ వ్యాధికి చికిత్స జరుగుతోంది మరియు మీరు ఏ మందులు వాడుతున్నారో చెప్పండి:',
      placeholder: 'ఉదా — థైరాయిడ్, మధుమేహం, బీపీ; మందులు — మెట్‌ఫార్మిన్, లెవోథైరాక్సిన్…',
    },
    hormonal: {
      title: 'మీకు హార్మోన్లు లేదా స్త్రీ ఆరోగ్యానికి సంబంధించిన ఏదైనా సమస్య ఉందా?',
      exclusivityToast: 'ఈ పరిస్థితి మునుపటి ఎంపికతో సరిపోదు, అందుకే మునుపటిది తీసివేయబడింది.',
      options: {
        'PCOS / PCOD only': 'పీసీఓఎస్ / పీసీఓడీ',
        Endometriosis: 'ఎండోమెట్రియోసిస్',
        'Heavy bleeding periods': 'పీరియడ్స్‌లో ఎక్కువ రక్తస్రావం',
        'Currently pregnant': 'ప్రస్తుతం గర్భవతి',
        'Post-delivery or breastfeeding': 'ప్రసవం తర్వాత లేదా పాలు ఇస్తున్నారు',
        Miscarriage: 'గర్భస్రావం',
        'Peri-menopause': 'రుతుక్రమం ఆగే ముందు దశ (పెరి-మెనోపాజ్)',
        'Post-menopause': 'రుతుక్రమం ఆగిపోయిన తర్వాత',
        'Hormone Replacement Therapy (HRT)': 'హార్మోన్ రీప్లేస్‌మెంట్ థెరపీ (HRT)',
        'Post-hysterectomy': 'గర్భాశయం తొలగించిన తర్వాత',
        'None of the above': 'పైవేవీ కావు',
      },
    },

    // ── S5 · Nutrition, diet & treatments ────────────────────────────────────
    gut: {
      title: 'మీకు కడుపు లేదా జీర్ణక్రియకు సంబంధించిన ఏదైనా సమస్య ఉందా?',
      options: {
        'Bloating / gas': 'కడుపు ఉబ్బరం / గ్యాస్',
        Constipation: 'మలబద్ధకం',
        "IBS / Crohn's": 'ఐబీఎస్ / క్రోన్స్',
        'Acid reflux\n(heartburn) /\nGERD\n(Chronic Heartburn)':
          'ఎసిడిటీ, ఛాతీలో మంట / GERD (నిరంతర మంట)',
        Indigestion: 'అజీర్ణం',
        'No gut issues': 'కడుపుకు సంబంధించిన ఎలాంటి సమస్య లేదు',
      },
    },
    deficiency: {
      title: 'పరీక్షలో పోషక పదార్థాల లోపం ఏదైనా కనిపించిందా?',
      options: {
        'Iron / Anaemia': 'ఐరన్ లోపం / రక్తహీనత (అనీమియా)',
        'Vitamin D3': 'విటమిన్ D3',
        'Vitamin B12': 'విటమిన్ B12',
        'None / Not tested': 'ఏదీ లేదు / పరీక్ష చేయించలేదు',
      },
    },
    diet: {
      title: 'మీ ఆహారం ఎలా ఉంటుంది?',
      options: {
        'Normal diet': 'సాధారణ ఆహారం',
        Vegetarian: 'శాకాహారం',
        Vegan: 'వీగన్ (ఏ జంతు ఉత్పత్తులూ లేనిది)',
        'Non-vegetarian': 'మాంసాహారం',
        Pescatarian: 'శాకాహారం, కానీ చేపలు తింటారు',
        'High protein diet': 'హై-ప్రోటీన్ ఆహారం',
        'Irregular / poor diet': 'క్రమం తప్పిన లేదా బలహీనమైన ఆహారం',
        'Crash Diet / Keto / IF': 'క్రాష్ డైట్ / కీటో / ఇంటర్‌మిటెంట్ ఫాస్టింగ్',
        'None of the above': 'పైవేవీ కావు',
      },
    },
    treatment: {
      title: 'జుట్టుకు ఏదైనా హీట్ లేదా కెమికల్ ట్రీట్‌మెంట్ చేయించారా?',
      options: {
        'Heat styling (straightener etc.)': 'హీట్ స్టైలింగ్ (స్ట్రెయిట్‌నర్ మొదలైనవి)',
        'Chemical treatment (colour / keratin)': 'కెమికల్ ట్రీట్‌మెంట్ (కలర్ / కెరాటిన్)',
        'No heat or chemical treatments': 'ఎలాంటి హీట్ లేదా కెమికల్ ట్రీట్‌మెంట్ లేదు',
      },
    },

    // ── S6 · Grade & additional notes ────────────────────────────────────────
    // Norwood / Ludwig are clinical scale names — kept as proper nouns in
    // Telugu transliteration, with the descriptor translated.
    grade: {
      title: 'వీటిలో ఏ చిత్రం మీ ప్రస్తుత పరిస్థితికి ఎక్కువగా సరిపోతుంది?',
      options: {
        'Grade 1 — Norwood I': 'నార్వుడ్ I — హెయిర్‌లైన్‌లో ఎలాంటి మార్పు లేదు',
        'Grade 1 — Norwood II': 'నార్వుడ్ II — కణతల దగ్గర కొద్దిగా వెనక్కి జరగడం',
        'Grade 2 — Norwood IIa': 'నార్వుడ్ IIa — ముందరి హెయిర్‌లైన్ వెనక్కి జరగడం',
        'Grade 2 — Norwood III': 'నార్వుడ్ III — నుదురు మరియు కణతలు, రెండు వైపులా వెనక్కి జరగడం',
        'Grade 2 — Norwood III vertex':
          'నార్వుడ్ III వర్టెక్స్ — తల పైభాగంలో (క్రౌన్) పలుచబడటం మొదలు',
        'Grade 2 — Norwood IIIa': 'నార్వుడ్ IIIa — ముందరి హెయిర్‌లైన్ ఇంకా వెనక్కి',
        'Grade 3 — Norwood IV':
          'నార్వుడ్ IV — హెయిర్‌లైన్ మరియు క్రౌన్ రెండూ ప్రభావితం, మధ్యలో పట్టీ మిగిలి ఉంది',
        'Grade 3 — Norwood IVa': 'నార్వుడ్ IVa — ముందరి భాగం తల మధ్య వరకు ఖాళీ',
        'Grade 4 — Norwood V':
          'నార్వుడ్ V — ముందరి భాగం మరియు క్రౌన్ కలవడం మొదలు, మధ్య పట్టీ పలుచగా',
        'Grade 4 — Norwood Va': 'నార్వుడ్ Va — ముందరి భాగం చాలావరకు కలిసిపోయింది',
        'Grade 5 — Norwood VI': 'నార్వుడ్ VI — మధ్య పట్టీ అంతమైంది, పెద్ద బట్టతల భాగం',
        'Grade 5 — Norwood VII': 'నార్వుడ్ VII — అంచుల్లో మాత్రమే జుట్టు మిగిలింది',
        'Grade 1 — Ludwig 1': 'లుడ్విగ్ గ్రేడ్ 1 — చాలా స్వల్ప పలుచదనం',
        'Grade 2 — Ludwig 2': 'లుడ్విగ్ గ్రేడ్ 2 — పాపిడి దగ్గర కొద్దిగా పలుచదనం',
        'Grade 3 — Ludwig III': 'లుడ్విగ్ III — మధ్యస్థ పలుచదనం',
        'Grade 3 — Ludwig I-1': 'లుడ్విగ్ I-1 — పెరిగిన పలుచదనం',
        'Grade 4 — Ludwig II-1': 'లుడ్విగ్ II-1 — చాలా ఎక్కువ పలుచదనం',
        'Grade 5 — Ludwig III-1': 'లుడ్విగ్ III-1 — చాలా తీవ్రమైన పలుచదనం',
        'None of these': 'వీటిలో ఏదీ కాదు',
      },
    },
    extra: {
      title: 'Dr. FACT కి మీరు ఇంకేమైనా చెప్పాలనుకుంటున్నారా? (ఐచ్ఛికం)',
      placeholder: 'ఇతర ఏవైనా లక్షణాలు, వ్యాధులు, చేయించుకున్న చికిత్సలు లేదా ఏదైనా ఆందోళన…',
    },
  },
};
