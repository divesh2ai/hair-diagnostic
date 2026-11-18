/**
 * Telugu chrome dictionary.
 *
 * A translation from the English master into clear, modern, patient-friendly
 * Telugu — the way a doctor or a trained clinic assistant would explain
 * something to a patient. Not literary Telugu, not government-document register,
 * and not a word-for-word rendering of English.
 *
 * Voice rules (see docs/localisation/assessment-te-review.md):
 *  - Respectful second person: "మీరు"/"మీ".
 *  - Familiar English-derived medical terms kept where Telugu patients read them
 *    more easily (హార్మోన్, థెరపీ, హెయిర్‌లైన్, ప్రాసెసింగ్).
 *  - "అంచనా" is the assessment noun throughout (mirrors Hindi/Marathi usage);
 *    flagged for clinical review against the loan form "అసెస్‌మెంట్".
 *  - Scalp is "తల చర్మం".
 *  - Brand names (Dr. FACT, HairOS) never translated or transliterated.
 *
 * Typed as `AssessmentDictionary`, so a missing key is a build error rather
 * than a runtime fallback.
 */

import type { AssessmentDictionary } from '../types';

export const te: AssessmentDictionary = {
  gate: {
    eyebrow: 'Dr. FACT జుట్టు అంచనా',
    titleEnglish: 'Choose your language',
    titleNative: 'మీ భాషను ఎంచుకోండి',
    body: 'మీకు ఏ భాషలో సౌకర్యంగా ఉంటే ఆ భాషలోనే సమాధానం ఇవ్వండి. మీరు ఎప్పుడైనా భాషను మార్చుకోవచ్చు — మీ సమాధానాలు భద్రంగా ఉంటాయి.',
    continueLabel: 'అంచనా ప్రారంభించండి',
    metaDuration: 'సుమారు 3 నిమిషాలు',
    metaPrivacy: 'ప్రైవేట్ & సురక్షితం',
    metaReview: 'డాక్టర్ సమీక్షిస్తారు',
    switchHint: 'దీన్ని మీరు తర్వాత స్క్రీన్ పైభాగం నుండి మార్చుకోవచ్చు.',
  },
  intake: {
    eyebrow: 'Dr. FACT కి స్వాగతం',
    title: 'ప్రారంభించే ముందు',
    body: 'కేవలం రెండు వివరాలు, తద్వారా మీ అంచనా మీ చికిత్సతో అనుసంధానమై ఉంటుంది.',
    nameLabel: 'మీ పేరు',
    namePlaceholder: 'ఉదా. ప్రియ',
    mobileLabel: 'మొబైల్ నంబర్',
    mobilePlaceholder: '98765 43210',
    mobileHint: 'దీనితో మీ ప్రతి సందర్శన ఒకదానితో ఒకటి అనుసంధానమై ఉంటుంది.',
    privacyNote: 'ప్రైవేట్ మరియు సురక్షితం. మీ క్లినిక్‌తో మాత్రమే షేర్ చేయబడుతుంది.',
    whatsappConsentLabel:
      'ఇచ్చిన మొబైల్ నంబర్‌కు WhatsApp ద్వారా నా Dr FACT అంచనా నివేదిక మరియు సంబంధిత సంరక్షణ సమాచారాన్ని స్వీకరించడానికి నేను అంగీకరిస్తున్నాను.',
    continueLabel: 'కొనసాగించండి',
    checking: 'ఒక్క క్షణం…',
    nameRequired: 'దయచేసి మీ పేరు రాయండి.',
    nameInvalid: 'అక్షరాలు మాత్రమే ఉపయోగించండి.',
    phoneEmpty: 'మొబైల్ నంబర్ రాయండి.',
    phoneTooShort: 'ఆ నంబర్ చాలా చిన్నది — మొత్తం 10 అంకెలు రాయండి.',
    phoneTooLong: 'ఆ నంబర్‌లో చాలా ఎక్కువ అంకెలు ఉన్నాయి.',
    phoneNotAMobile: '6, 7, 8 లేదా 9 తో ప్రారంభమయ్యే మొబైల్ నంబర్ రాయండి.',
    phoneMalformed: 'అంకెలు మాత్రమే ఉపయోగించండి.',
    connectionErrorTitle: 'మేము క్లినిక్‌ను చేరుకోలేకపోయాము',
    connectionErrorBody: 'మీ ఇంటర్నెట్ కనెక్షన్ తనిఖీ చేసి మళ్లీ ప్రయత్నించండి.',
    unavailableTitle: 'మేము ఇంకా మీ అంచనాను ప్రారంభించలేము',
    unavailableBody: 'ఈ క్లినిక్ సిస్టమ్ అప్‌డేట్ అవుతోంది. దయచేసి రిసెప్షన్‌కు తెలియజేయండి.',
    continueAnyway: 'ఈ దశను దాటవేసి కొనసాగించండి',
    returningTitle: 'మళ్లీ స్వాగతం',
    returningBody: 'ఈ రోజు మీరు ఎందుకు వచ్చారు?',
    intentFollowUp: 'నా చికిత్సకు ఫాలో-అప్',
    intentKitFulfilment: 'నా మిగిలిన కిట్‌లను తీసుకోవడానికి లేదా కొనసాగించడానికి',
    intentConditionChanged: 'నా జుట్టు పరిస్థితి మారింది',
    intentNewConcern: 'నాకు జుట్టు గురించి కొత్త సమస్య ఉంది',
    intentReassessment: 'నా అంచనాను మళ్లీ చేయండి',
    intentRequired: 'కొనసాగించడానికి ఒక ఎంపికను ఎంచుకోండి.',
  },
  common: {
    back: 'వెనుకకు',
    skip: 'దాటవేయండి',
    retry: 'మళ్లీ ప్రయత్నించండి',
    language: 'భాష',
    languageSwitchLabel: 'భాషను మార్చండి',
  },
  questionnaire: {
    questionEyebrow: 'ప్రశ్న {number}',
    progressCounter: 'ప్రశ్న {position} / {total}',
    multiSelectHint: 'వర్తించే అన్ని ఎంపికలను ఎంచుకోండి.',
    selectedCount: '{count} ఎంచుకున్నారు',
    enterHintPrefix: 'కొనసాగించడానికి',
    enterHintSuffix: 'నొక్కండి',
    beginChapter: 'ప్రారంభించండి',
    beginFinalChapter: 'చివరి దశను ప్రారంభించండి',
    chapterAriaLabel: 'ఈ దశను ప్రారంభించండి: {title}',
    progressAriaLabel: 'అంచనా పురోగతి',
    loading: 'మీ అంచనా సిద్ధమవుతోంది…',
    forwardContinue: 'తదుపరి ప్రశ్నకు వెళ్లండి',
    forwardComplete: 'అంచనాను పూర్తి చేయండి',
    forwardSubmitting: 'మీ సమాధానాలు విశ్లేషించబడుతున్నాయి',
  },
  input: {
    textPlaceholder: 'మీ సమాధానం రాయండి…',
    textareaPlaceholder: 'ఇక్కడ రాయడం ప్రారంభించండి…',
    numberPlaceholder: 'ఉదా. 28',
  },
  validation: {
    required: 'దయచేసి ముందుకు వెళ్లే ముందు ఒక ఎంపికను ఎంచుకోండి.',
    outOfRange: 'దయచేసి {min} మరియు {max} మధ్య విలువను నమోదు చేయండి.',
  },
  photo: {
    tapToAdd: 'ఫోటో జోడించడానికి ట్యాప్ చేయండి',
    fileHint: 'JPEG, PNG లేదా WebP · గరిష్టంగా 4 MB',
    uploading: 'అప్‌లోడ్ అవుతోంది',
    savedSecurely: 'సురక్షితంగా సేవ్ చేయబడింది',
    replace: 'మార్చండి',
    remove: 'తొలగించండి',
    retryUpload: 'మళ్లీ అప్‌లోడ్ చేయండి',
    previewAlt: '{name} ప్రివ్యూ',
    errorType: 'దయచేసి JPEG, PNG లేదా WebP ఫోటోను ఎంచుకోండి.',
    errorSize: 'ఫోటో పరిమాణం 4 MB కంటే తక్కువ ఉండాలి.',
    errorGeneric: 'ఫోటో అప్‌లోడ్ కాలేదు. దయచేసి మళ్లీ ప్రయత్నించండి.',
    errorRemove: 'ఫోటోను తొలగించలేకపోయాము.',
    guidanceLighting: 'మంచి, సమానమైన వెలుతురులో, కెమెరాను స్థిరంగా పట్టుకుని ఫోటో తీయండి.',
  },
  submission: {
    submitting: 'మీ అంచనా పంపబడుతోంది',
    doNotClose: 'దయచేసి ఈ విండోను మూసివేయవద్దు.',
    completeTitle: 'అంచనా పూర్తయింది',
    completeBody: 'ధన్యవాదాలు. మీ సమాధానాలు డాక్టర్ సమీక్ష కోసం సిద్ధంగా ఉన్నాయి.',
    failedTitle: 'అంచనా పంపబడలేదు',
  },
  thankYou: {
    eyebrow: 'అంచనా అందింది',
    title: 'ధన్యవాదాలు. మీ అంచనా మాకు అందింది.',
    body: 'మీ సమాధానాలు సురక్షితంగా మీ క్లినిక్ వైద్య బృందానికి చేరాయి.',
    nextTitle: 'తర్వాత ఏమి జరుగుతుంది',
    nextReview: 'క్లినిక్‌లోని డాక్టర్ స్వయంగా మీ అంచనాను పరిశీలిస్తారు.',
    nextPlan: 'ఆ పరిశీలన పూర్తయిన తర్వాత మాత్రమే మీ చికిత్స ప్రణాళిక సిద్ధం చేయబడుతుంది.',
    nextContact: 'తదుపరి దశ కోసం క్లినిక్ మిమ్మల్ని సంప్రదిస్తుంది.',
    closeNote: 'మీరు ఇప్పుడు ఈ పేజీని మూసివేయవచ్చు — మీరు చేయవలసింది ఇంకేమీ లేదు.',
  },
  processing: {
    warmupEyebrow: 'సిద్ధమవుతోంది',
    warmupHead: 'మీ అంచనా సిద్ధం చేయబడుతోంది',
    warmupSub: 'అన్నీ సరిగ్గా అమర్చబడుతున్నాయి.',
    warmupEta: 'ఇది ఇప్పుడే ప్రారంభమవుతుంది.',
    step1Eyebrow: 'దశ 1 / 5',
    step1Head: 'మీ సమాధానాలు చదవబడుతున్నాయి',
    step1Sub: 'మీ సమాధానాలను వైద్య సంకేతాలుగా మార్చుతున్నాము.',
    step1Eta: 'దీనికి సాధారణంగా ఒక నిమిషం కంటే తక్కువ సమయం పడుతుంది.',
    step2Eyebrow: 'దశ 2 / 5',
    step2Head: 'మీ జుట్టు పరిస్థితిని అర్థం చేసుకుంటున్నాము',
    step2Sub: 'ఒత్తిడి, హార్మోన్లు, తల చర్మం మరియు పోషణ — అన్నింటినీ కలిపి చూస్తున్నాము.',
    step2Eta: 'మరికొన్ని క్షణాలు.',
    step3Eyebrow: 'దశ 3 / 5',
    step3Head: 'మీ చికిత్స ప్రణాళిక సిద్ధమవుతోంది',
    step3Sub: 'మీ పరిస్థితికి తగిన థెరపీని ఎంచుకుంటున్నాము.',
    step3Eta: 'దాదాపు పూర్తయింది.',
    step4Eyebrow: 'దశ 4 / 5',
    step4Head: 'డాక్టర్ కోసం మీ వివరాలు సిద్ధమవుతున్నాయి',
    step4Sub: 'మీ పరిస్థితి గురించి పూర్తి వివరణ రాయబడుతోంది.',
    step4Eta: 'కొద్ది సేపట్లో.',
    step5Eyebrow: 'దశ 5 / 5',
    step5Head: 'మీ వ్యక్తిగత వీడియో సిద్ధమవుతోంది',
    step5Sub: 'మీ జుట్టు కథను వీడియోలో చూపిస్తున్నాము.',
    step5Eta: '30–90 సెకన్లు.',
    doneEyebrow: 'సిద్ధం',
    doneHead: 'మీ నివేదిక సిద్ధంగా ఉంది',
    doneSub: 'మీ రికవరీ ప్లాన్ తెరవబడుతోంది.',
    errorTitle: 'ఏదో సమస్య వచ్చింది',
    errorBody: 'ప్రాసెసింగ్ పూర్తి కాలేదు.',
  },
  bridgeStages: {
    identity: 'మీ గుర్తింపు',
    biological: 'జీవ సంబంధ కారణాలు',
    lifestyle: 'జీవనశైలి అలవాట్లు',
    stress: 'ఒత్తిడి & మానసిక ఆరోగ్యం',
    hormonal: 'హార్మోన్ సంతులనం',
    nutritional: 'పోషణ స్థితి',
    scalp: 'తల చర్మ ఆరోగ్యం',
    environmental: 'పర్యావరణ కారణాలు',
  },
};
