/**
 * Punjabi (Gurmukhi) chrome dictionary.
 *
 * A translation from the English master into natural, conversational Punjabi as
 * an Indian patient speaks it — not a transliteration of ./hi.ts and never
 * Shahmukhi. Written in Gurmukhi throughout.
 *
 * Voice rules (see docs/localisation/assessment-pa-review.md):
 *  - Respectful second person: always "ਤੁਸੀਂ"/"ਤੁਹਾਡਾ", never "ਤੂੰ"/"ਤੇਰਾ".
 *  - Simple, clear clinical Punjabi over literary or difficult vocabulary.
 *  - Familiar Indian-English clinical terms kept where a patient reads them more
 *    easily than a forced Punjabi coinage (ਹਾਰਮੋਨ, ਥੈਰੇਪੀ, ਹੇਅਰਲਾਈਨ).
 *  - "ਮੁਲਾਂਕਣ" is the assessment noun throughout (mirrors Hindi/Marathi).
 *  - Scalp is "ਸਿਰ ਦੀ ਚਮੜੀ".
 *  - Brand names (Dr. FACT, HairOS) never translated or transliterated.
 *  - Typographic apostrophe ’ (U+2019), never a straight quote, so the string
 *    needs no escaping inside single quotes.
 *
 * Typed as `AssessmentDictionary`, so a missing key is a build error rather
 * than a runtime fallback.
 */

import type { AssessmentDictionary } from '../types';

export const pa: AssessmentDictionary = {
  gate: {
    eyebrow: 'Dr. FACT ਵਾਲਾਂ ਦਾ ਮੁਲਾਂਕਣ',
    titleEnglish: 'Choose your language',
    titleNative: 'ਆਪਣੀ ਭਾਸ਼ਾ ਚੁਣੋ',
    body: 'ਜਿਸ ਭਾਸ਼ਾ ਵਿੱਚ ਤੁਹਾਨੂੰ ਸਭ ਤੋਂ ਵੱਧ ਸਹੂਲਤ ਹੋਵੇ, ਉਸੇ ਵਿੱਚ ਜਵਾਬ ਦਿਓ। ਤੁਸੀਂ ਕਿਸੇ ਵੀ ਸਮੇਂ ਭਾਸ਼ਾ ਬਦਲ ਸਕਦੇ ਹੋ — ਤੁਹਾਡੇ ਜਵਾਬ ਸੁਰੱਖਿਅਤ ਰਹਿਣਗੇ।',
    continueLabel: 'ਮੁਲਾਂਕਣ ਸ਼ੁਰੂ ਕਰੋ',
    metaDuration: 'ਲਗਭਗ 3 ਮਿੰਟ',
    metaPrivacy: 'ਨਿੱਜੀ ਅਤੇ ਸੁਰੱਖਿਅਤ',
    metaReview: 'ਡਾਕਟਰ ਵੱਲੋਂ ਜਾਂਚੀ ਗਈ',
    switchHint: 'ਤੁਸੀਂ ਇਸਨੂੰ ਬਾਅਦ ਵਿੱਚ ਸਕ੍ਰੀਨ ਦੇ ਉੱਪਰੋਂ ਬਦਲ ਸਕਦੇ ਹੋ।',
  },
  intake: {
    eyebrow: 'Dr. FACT ਵਿੱਚ ਤੁਹਾਡਾ ਸੁਆਗਤ ਹੈ',
    title: 'ਸ਼ੁਰੂ ਕਰਨ ਤੋਂ ਪਹਿਲਾਂ',
    body: 'ਬੱਸ ਦੋ ਜਾਣਕਾਰੀਆਂ, ਤਾਂ ਜੋ ਤੁਹਾਡਾ ਮੁਲਾਂਕਣ ਤੁਹਾਡੇ ਇਲਾਜ ਨਾਲ ਜੁੜਿਆ ਰਹੇ।',
    nameLabel: 'ਤੁਹਾਡਾ ਨਾਂ',
    namePlaceholder: 'ਜਿਵੇਂ ਕਿ ਪ੍ਰੀਆ',
    mobileLabel: 'ਮੋਬਾਈਲ ਨੰਬਰ',
    mobilePlaceholder: '98765 43210',
    mobileHint: 'ਇਸ ਨਾਲ ਤੁਹਾਡੀਆਂ ਸਾਰੀਆਂ ਮੁਲਾਕਾਤਾਂ ਆਪਸ ਵਿੱਚ ਜੁੜੀਆਂ ਰਹਿੰਦੀਆਂ ਹਨ।',
    privacyNote: 'ਨਿੱਜੀ ਅਤੇ ਸੁਰੱਖਿਅਤ। ਸਿਰਫ਼ ਤੁਹਾਡੇ ਕਲੀਨਿਕ ਨਾਲ ਸਾਂਝੀ ਕੀਤੀ ਜਾਂਦੀ ਹੈ।',
    whatsappConsentLabel:
      'ਮੈਂ ਦਿੱਤੇ ਗਏ ਮੋਬਾਈਲ ਨੰਬਰ ’ਤੇ WhatsApp ਰਾਹੀਂ ਆਪਣੀ Dr FACT ਮੁਲਾਂਕਣ ਰਿਪੋਰਟ ਅਤੇ ਸੰਬੰਧਿਤ ਦੇਖਭਾਲ ਦੀ ਜਾਣਕਾਰੀ ਪ੍ਰਾਪਤ ਕਰਨ ਲਈ ਸਹਿਮਤ ਹਾਂ।',
    continueLabel: 'ਅੱਗੇ ਵਧੋ',
    checking: 'ਇੱਕ ਪਲ…',
    nameRequired: 'ਕਿਰਪਾ ਕਰਕੇ ਆਪਣਾ ਨਾਂ ਲਿਖੋ।',
    nameInvalid: 'ਸਿਰਫ਼ ਅੱਖਰ ਵਰਤੋ।',
    phoneEmpty: 'ਮੋਬਾਈਲ ਨੰਬਰ ਲਿਖੋ।',
    phoneTooShort: 'ਇਹ ਨੰਬਰ ਬਹੁਤ ਛੋਟਾ ਹੈ — ਪੂਰੇ 10 ਅੰਕ ਲਿਖੋ।',
    phoneTooLong: 'ਇਸ ਨੰਬਰ ਵਿੱਚ ਬਹੁਤ ਜ਼ਿਆਦਾ ਅੰਕ ਹਨ।',
    phoneNotAMobile: '6, 7, 8 ਜਾਂ 9 ਨਾਲ ਸ਼ੁਰੂ ਹੋਣ ਵਾਲਾ ਮੋਬਾਈਲ ਨੰਬਰ ਲਿਖੋ।',
    phoneMalformed: 'ਸਿਰਫ਼ ਅੰਕ ਵਰਤੋ।',
    connectionErrorTitle: 'ਅਸੀਂ ਕਲੀਨਿਕ ਨਾਲ ਸੰਪਰਕ ਨਹੀਂ ਕਰ ਸਕੇ',
    connectionErrorBody: 'ਆਪਣਾ ਇੰਟਰਨੈੱਟ ਕਨੈਕਸ਼ਨ ਜਾਂਚੋ ਅਤੇ ਦੁਬਾਰਾ ਕੋਸ਼ਿਸ਼ ਕਰੋ।',
    unavailableTitle: 'ਅਸੀਂ ਹਾਲੇ ਤੁਹਾਡਾ ਮੁਲਾਂਕਣ ਸ਼ੁਰੂ ਨਹੀਂ ਕਰ ਸਕਦੇ',
    unavailableBody: 'ਇਸ ਕਲੀਨਿਕ ਦਾ ਸਿਸਟਮ ਅੱਪਡੇਟ ਹੋ ਰਿਹਾ ਹੈ। ਕਿਰਪਾ ਕਰਕੇ ਰਿਸੈਪਸ਼ਨ ਨੂੰ ਦੱਸੋ।',
    continueAnyway: 'ਇਸ ਪੜਾਅ ਨੂੰ ਛੱਡ ਕੇ ਅੱਗੇ ਵਧੋ',
    returningTitle: 'ਮੁੜ ਸੁਆਗਤ ਹੈ',
    returningBody: 'ਅੱਜ ਤੁਸੀਂ ਕਿਸ ਲਈ ਆਏ ਹੋ?',
    intentFollowUp: 'ਮੇਰੇ ਇਲਾਜ ਦਾ ਫਾਲੋ-ਅੱਪ',
    intentKitFulfilment: 'ਆਪਣੀਆਂ ਬਾਕੀ ਕਿੱਟਾਂ ਲੈਣ ਜਾਂ ਜਾਰੀ ਰੱਖਣ ਲਈ',
    intentConditionChanged: 'ਮੇਰੇ ਵਾਲਾਂ ਦੀ ਸਥਿਤੀ ਬਦਲ ਗਈ ਹੈ',
    intentNewConcern: 'ਵਾਲਾਂ ਬਾਰੇ ਮੇਰੀ ਨਵੀਂ ਸਮੱਸਿਆ ਹੈ',
    intentReassessment: 'ਮੇਰਾ ਮੁਲਾਂਕਣ ਦੁਬਾਰਾ ਕਰੋ',
    intentRequired: 'ਅੱਗੇ ਵਧਣ ਲਈ ਇੱਕ ਵਿਕਲਪ ਚੁਣੋ।',
  },
  common: {
    back: 'ਵਾਪਸ',
    skip: 'ਛੱਡੋ',
    retry: 'ਦੁਬਾਰਾ ਕੋਸ਼ਿਸ਼ ਕਰੋ',
    language: 'ਭਾਸ਼ਾ',
    languageSwitchLabel: 'ਭਾਸ਼ਾ ਬਦਲੋ',
  },
  questionnaire: {
    questionEyebrow: 'ਸਵਾਲ {number}',
    progressCounter: 'ਸਵਾਲ {position} / {total}',
    multiSelectHint: 'ਲਾਗੂ ਹੋਣ ਵਾਲੇ ਸਾਰੇ ਵਿਕਲਪ ਚੁਣੋ।',
    selectedCount: '{count} ਚੁਣੇ ਗਏ',
    enterHintPrefix: 'ਅੱਗੇ ਵਧਣ ਲਈ',
    enterHintSuffix: 'ਦਬਾਓ',
    beginChapter: 'ਸ਼ੁਰੂ ਕਰੋ',
    beginFinalChapter: 'ਆਖਰੀ ਪੜਾਅ ਸ਼ੁਰੂ ਕਰੋ',
    chapterAriaLabel: 'ਇਹ ਪੜਾਅ ਸ਼ੁਰੂ ਕਰੋ: {title}',
    progressAriaLabel: 'ਮੁਲਾਂਕਣ ਦੀ ਪ੍ਰਗਤੀ',
    loading: 'ਤੁਹਾਡਾ ਮੁਲਾਂਕਣ ਤਿਆਰ ਹੋ ਰਿਹਾ ਹੈ…',
    forwardContinue: 'ਅਗਲੇ ਸਵਾਲ ਵੱਲ ਜਾਓ',
    forwardComplete: 'ਮੁਲਾਂਕਣ ਪੂਰਾ ਕਰੋ',
    forwardSubmitting: 'ਤੁਹਾਡੇ ਜਵਾਬਾਂ ਦਾ ਵਿਸ਼ਲੇਸ਼ਣ ਹੋ ਰਿਹਾ ਹੈ',
  },
  input: {
    textPlaceholder: 'ਆਪਣਾ ਜਵਾਬ ਲਿਖੋ…',
    textareaPlaceholder: 'ਇੱਥੇ ਲਿਖਣਾ ਸ਼ੁਰੂ ਕਰੋ…',
    numberPlaceholder: 'ਜਿਵੇਂ ਕਿ 28',
  },
  validation: {
    required: 'ਕਿਰਪਾ ਕਰਕੇ ਅੱਗੇ ਵਧਣ ਤੋਂ ਪਹਿਲਾਂ ਇੱਕ ਵਿਕਲਪ ਚੁਣੋ।',
    outOfRange: 'ਕਿਰਪਾ ਕਰਕੇ {min} ਅਤੇ {max} ਦੇ ਵਿਚਕਾਰ ਇੱਕ ਮੁੱਲ ਭਰੋ।',
  },
  photo: {
    tapToAdd: 'ਫੋਟੋ ਜੋੜਨ ਲਈ ਟੈਪ ਕਰੋ',
    fileHint: 'JPEG, PNG ਜਾਂ WebP · ਵੱਧ ਤੋਂ ਵੱਧ 4 MB',
    uploading: 'ਅੱਪਲੋਡ ਹੋ ਰਿਹਾ ਹੈ',
    savedSecurely: 'ਸੁਰੱਖਿਅਤ ਢੰਗ ਨਾਲ ਸੇਵ ਹੋ ਗਿਆ',
    replace: 'ਬਦਲੋ',
    remove: 'ਹਟਾਓ',
    retryUpload: 'ਦੁਬਾਰਾ ਅੱਪਲੋਡ ਕਰੋ',
    previewAlt: '{name} ਦਾ ਪ੍ਰੀਵਿਊ',
    errorType: 'ਕਿਰਪਾ ਕਰਕੇ JPEG, PNG ਜਾਂ WebP ਫੋਟੋ ਚੁਣੋ।',
    errorSize: 'ਫੋਟੋ ਦਾ ਆਕਾਰ 4 MB ਤੋਂ ਘੱਟ ਹੋਣਾ ਚਾਹੀਦਾ ਹੈ।',
    errorGeneric: 'ਫੋਟੋ ਅੱਪਲੋਡ ਨਹੀਂ ਹੋ ਸਕੀ। ਕਿਰਪਾ ਕਰਕੇ ਦੁਬਾਰਾ ਕੋਸ਼ਿਸ਼ ਕਰੋ।',
    errorRemove: 'ਫੋਟੋ ਹਟਾਈ ਨਹੀਂ ਜਾ ਸਕੀ।',
    guidanceLighting: 'ਚੰਗੀ ਅਤੇ ਇੱਕਸਾਰ ਰੌਸ਼ਨੀ ਵਿੱਚ, ਕੈਮਰਾ ਸਥਿਰ ਰੱਖ ਕੇ ਫੋਟੋ ਲਓ।',
  },
  submission: {
    submitting: 'ਤੁਹਾਡਾ ਮੁਲਾਂਕਣ ਭੇਜਿਆ ਜਾ ਰਿਹਾ ਹੈ',
    doNotClose: 'ਕਿਰਪਾ ਕਰਕੇ ਇਹ ਵਿੰਡੋ ਬੰਦ ਨਾ ਕਰੋ।',
    completeTitle: 'ਮੁਲਾਂਕਣ ਪੂਰਾ ਹੋਇਆ',
    completeBody: 'ਧੰਨਵਾਦ। ਤੁਹਾਡੇ ਜਵਾਬ ਡਾਕਟਰੀ ਜਾਂਚ ਲਈ ਤਿਆਰ ਹਨ।',
    failedTitle: 'ਮੁਲਾਂਕਣ ਭੇਜਿਆ ਨਹੀਂ ਜਾ ਸਕਿਆ',
  },
  thankYou: {
    eyebrow: 'ਮੁਲਾਂਕਣ ਪ੍ਰਾਪਤ ਹੋਇਆ',
    title: 'ਧੰਨਵਾਦ। ਤੁਹਾਡਾ ਮੁਲਾਂਕਣ ਸਾਨੂੰ ਮਿਲ ਗਿਆ ਹੈ।',
    body: 'ਤੁਹਾਡੇ ਜਵਾਬ ਸੁਰੱਖਿਅਤ ਢੰਗ ਨਾਲ ਤੁਹਾਡੇ ਕਲੀਨਿਕ ਦੀ ਡਾਕਟਰੀ ਟੀਮ ਤੱਕ ਪਹੁੰਚ ਗਏ ਹਨ।',
    nextTitle: 'ਅੱਗੇ ਕੀ ਹੋਵੇਗਾ',
    nextReview: 'ਕਲੀਨਿਕ ਦੇ ਡਾਕਟਰ ਖੁਦ ਤੁਹਾਡੇ ਮੁਲਾਂਕਣ ਦੀ ਜਾਂਚ ਕਰਨਗੇ।',
    nextPlan: 'ਉਹ ਜਾਂਚ ਪੂਰੀ ਹੋਣ ਤੋਂ ਬਾਅਦ ਹੀ ਤੁਹਾਡੀ ਇਲਾਜ ਯੋਜਨਾ ਤਿਆਰ ਕੀਤੀ ਜਾਵੇਗੀ।',
    nextContact: 'ਅਗਲੇ ਪੜਾਅ ਲਈ ਕਲੀਨਿਕ ਤੁਹਾਡੇ ਨਾਲ ਸੰਪਰਕ ਕਰੇਗਾ।',
    closeNote: 'ਤੁਸੀਂ ਹੁਣ ਇਹ ਪੰਨਾ ਬੰਦ ਕਰ ਸਕਦੇ ਹੋ — ਤੁਹਾਨੂੰ ਹੋਰ ਕੁਝ ਕਰਨ ਦੀ ਲੋੜ ਨਹੀਂ।',
  },
  processing: {
    warmupEyebrow: 'ਤਿਆਰੀ',
    warmupHead: 'ਤੁਹਾਡਾ ਮੁਲਾਂਕਣ ਤਿਆਰ ਕੀਤਾ ਜਾ ਰਿਹਾ ਹੈ',
    warmupSub: 'ਸਭ ਕੁਝ ਕ੍ਰਮ ਵਿੱਚ ਲਗਾਇਆ ਜਾ ਰਿਹਾ ਹੈ।',
    warmupEta: 'ਇਹ ਹੁਣੇ ਸ਼ੁਰੂ ਹੋਵੇਗਾ।',
    step1Eyebrow: 'ਪੜਾਅ 1 / 5',
    step1Head: 'ਤੁਹਾਡੇ ਜਵਾਬ ਪੜ੍ਹੇ ਜਾ ਰਹੇ ਹਨ',
    step1Sub: 'ਤੁਹਾਡੇ ਜਵਾਬਾਂ ਨੂੰ ਡਾਕਟਰੀ ਸੰਕੇਤਾਂ ਵਿੱਚ ਬਦਲਿਆ ਜਾ ਰਿਹਾ ਹੈ।',
    step1Eta: 'ਇਸ ਵਿੱਚ ਆਮ ਤੌਰ ’ਤੇ ਇੱਕ ਮਿੰਟ ਤੋਂ ਘੱਟ ਸਮਾਂ ਲੱਗਦਾ ਹੈ।',
    step2Eyebrow: 'ਪੜਾਅ 2 / 5',
    step2Head: 'ਤੁਹਾਡੇ ਵਾਲਾਂ ਦੀ ਸਥਿਤੀ ਸਮਝੀ ਜਾ ਰਹੀ ਹੈ',
    step2Sub: 'ਤਣਾਅ, ਹਾਰਮੋਨ, ਸਿਰ ਦੀ ਚਮੜੀ ਅਤੇ ਪੋਸ਼ਣ — ਸਭ ਨੂੰ ਇਕੱਠੇ ਜੋੜਿਆ ਜਾ ਰਿਹਾ ਹੈ।',
    step2Eta: 'ਬੱਸ ਕੁਝ ਹੋਰ ਪਲ।',
    step3Eyebrow: 'ਪੜਾਅ 3 / 5',
    step3Head: 'ਤੁਹਾਡਾ ਇਲਾਜ ਖਾਕਾ ਤਿਆਰ ਹੋ ਰਿਹਾ ਹੈ',
    step3Sub: 'ਤੁਹਾਡੀ ਸਥਿਤੀ ਅਨੁਸਾਰ ਸਹੀ ਥੈਰੇਪੀ ਚੁਣੀ ਜਾ ਰਹੀ ਹੈ।',
    step3Eta: 'ਲਗਭਗ ਪੂਰਾ ਹੋ ਗਿਆ ਹੈ।',
    step4Eyebrow: 'ਪੜਾਅ 4 / 5',
    step4Head: 'ਡਾਕਟਰ ਲਈ ਤੁਹਾਡਾ ਵੇਰਵਾ ਤਿਆਰ ਹੋ ਰਿਹਾ ਹੈ',
    step4Sub: 'ਤੁਹਾਡੀ ਸਥਿਤੀ ਦਾ ਪੂਰਾ ਵੇਰਵਾ ਲਿਖਿਆ ਜਾ ਰਿਹਾ ਹੈ।',
    step4Eta: 'ਬਿਲਕੁਲ ਥੋੜ੍ਹਾ ਸਮਾਂ।',
    step5Eyebrow: 'ਪੜਾਅ 5 / 5',
    step5Head: 'ਤੁਹਾਡਾ ਨਿੱਜੀ ਵੀਡੀਓ ਤਿਆਰ ਹੋ ਰਿਹਾ ਹੈ',
    step5Sub: 'ਤੁਹਾਡੇ ਵਾਲਾਂ ਦੀ ਕਹਾਣੀ ਵੀਡੀਓ ਵਿੱਚ ਪੇਸ਼ ਕੀਤੀ ਜਾ ਰਹੀ ਹੈ।',
    step5Eta: '30–90 ਸਕਿੰਟ।',
    doneEyebrow: 'ਤਿਆਰ',
    doneHead: 'ਤੁਹਾਡੀ ਰਿਪੋਰਟ ਤਿਆਰ ਹੈ',
    doneSub: 'ਤੁਹਾਡਾ ਰਿਕਵਰੀ ਪਲੈਨ ਖੋਲ੍ਹਿਆ ਜਾ ਰਿਹਾ ਹੈ।',
    errorTitle: 'ਕੋਈ ਸਮੱਸਿਆ ਆ ਗਈ',
    errorBody: 'ਪ੍ਰੋਸੈਸਿੰਗ ਪੂਰੀ ਨਹੀਂ ਹੋ ਸਕੀ।',
  },
  bridgeStages: {
    identity: 'ਤੁਹਾਡੀ ਪਛਾਣ',
    biological: 'ਜੈਵਿਕ ਕਾਰਨ',
    lifestyle: 'ਜੀਵਨ ਸ਼ੈਲੀ ਦੀਆਂ ਆਦਤਾਂ',
    stress: 'ਤਣਾਅ ਅਤੇ ਮਾਨਸਿਕ ਸਿਹਤ',
    hormonal: 'ਹਾਰਮੋਨ ਸੰਤੁਲਨ',
    nutritional: 'ਪੋਸ਼ਣ ਦੀ ਸਥਿਤੀ',
    scalp: 'ਸਿਰ ਦੀ ਚਮੜੀ ਦੀ ਸਿਹਤ',
    environmental: 'ਵਾਤਾਵਰਣ ਸੰਬੰਧੀ ਕਾਰਨ',
  },
};
