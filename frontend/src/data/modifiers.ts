// One page per billing modifier, rendered by src/pages/ModifierPage.tsx at
// /modifiers/<slug> and listed on the /modifiers hub.
//
// Accuracy rules for editors:
// - CPT modifier descriptors are short paraphrases, not the AMA's official text.
// - HCPCS Level II descriptors (KX, XU) follow the CMS HCPCS file.
// - Payer rules differ; say "Medicare" only for rules CMS publishes, and tell
//   readers to check commercial payer policies.
// - No statistics, client results or payer-specific promises.

export interface Modifier {
  slug: string
  /** Display code, e.g. "24" or "KX" */
  code: string
  /** CPT (AMA) or HCPCS Level II (CMS) */
  codeSet: 'CPT' | 'HCPCS Level II'
  /** Short name used in cards and tables */
  name: string
  /** Short descriptor (paraphrase for CPT modifiers) */
  descriptor: string
  /** One-sentence answer shown first (quotable by search and AI answers) */
  definition: string
  seoTitle: string
  seoDescription: string
  glance: { label: string; value: string }[]
  intro: string[]
  whenToUse: string[]
  whenNotToUse: string[]
  example: string
  documentation: string[]
  /** Denial code pages (slugs under /denial-codes) linked to this modifier */
  denials: { slug: string; why: string }[]
  faqs: { question: string; answer: string }[]
  related: string[]
}

export const MODIFIER_HUB_PATH = '/modifiers'

/** Existing in-depth blog guides on modifiers, listed on the hub. */
export const modifierBlogGuides: { code: string; label: string; path: string }[] = [
  { code: '25', label: 'Modifier 25: significant, separately identifiable E/M', path: '/blog/modifier-25-in-medical-billing' },
  { code: '26 / TC', label: 'Modifier 26 and TC: professional vs. technical component', path: '/blog/modifier-26-and-tc-professional-vs-technical-component' },
  { code: '59 / X{EPSU}', label: 'Modifier 59 vs. X modifiers (XE, XS, XP, XU)', path: '/blog/modifier-59-vs-x-modifiers' },
]

const CMS_CH12 = { label: 'CMS: Medicare Claims Processing Manual, Chapter 12 (Physicians/Nonphysician Practitioners)', url: 'https://www.cms.gov/regulations-and-guidance/guidance/manuals/downloads/clm104c12.pdf' }
const CMS_NCCI = { label: 'CMS: National Correct Coding Initiative (NCCI) edits', url: 'https://www.cms.gov/medicare/coding-billing/national-correct-coding-initiative-ncci-edits' }
const CMS_IOM = { label: 'CMS: Internet-Only Manuals (Claims Processing and Benefit Policy)', url: 'https://www.cms.gov/regulations-and-guidance/guidance/manuals/internet-only-manuals-ioms-items/cms018912' }
const AMA_CPT = { label: 'AMA: CPT code set (Appendix A lists CPT modifiers)', url: 'https://www.ama-assn.org/practice-management/cpt' }

export const modifierSources: Record<string, { label: string; url: string }[]> = {
  'modifier-24': [AMA_CPT, CMS_CH12],
  'modifier-51': [AMA_CPT, CMS_CH12, CMS_NCCI],
  'modifier-95': [AMA_CPT, CMS_CH12],
  'modifier-kx': [CMS_IOM],
  'modifier-xu': [CMS_NCCI],
  'modifier-22': [AMA_CPT, CMS_CH12],
  'modifier-50': [AMA_CPT, CMS_CH12],
  'modifier-57': [AMA_CPT, CMS_CH12],
  'modifier-76': [AMA_CPT, CMS_NCCI],
  'modifier-79': [AMA_CPT, CMS_CH12],
}

export const modifiers: Modifier[] = [
  {
    slug: 'modifier-24',
    code: '24',
    codeSet: 'CPT',
    name: 'Unrelated E/M during a postoperative period',
    descriptor: 'Unrelated evaluation and management service by the same physician or other qualified health care professional during a postoperative period.',
    definition:
      'Modifier 24 is added to an E/M code when the same physician or other qualified health care professional sees a patient during the global period of an earlier surgery for a problem that is not related to that surgery, so the visit is paid separately instead of being bundled into the surgical package.',
    seoTitle: 'Modifier 24: Unrelated E/M Visit in the Global Period',
    seoDescription: 'Modifier 24 explained: when to add it to an E/M during a 10- or 90-day global period, when not to, documentation, an example and the denials it prevents.',
    glance: [
      { label: 'Code set', value: 'CPT modifier' },
      { label: 'Added to', value: 'E/M codes (and some eye exam codes)' },
      { label: 'Used during', value: '10- and 90-day global periods' },
      { label: 'Payment effect', value: 'Visit paid separately, not bundled' },
    ],
    intro: [
      'Most surgeries have a global period: 0, 10 or 90 days in which routine follow-up visits by the surgeon are included in the surgical payment. When the same provider sees the patient in that window for something unrelated, the visit would be denied as part of the global package unless modifier 24 shows it is separate.',
      'The diagnosis on the E/M line is what proves the visit is unrelated. If the diagnosis is the same as, or a complication of, the surgery, payers expect the visit to stay in the global package.',
    ],
    whenToUse: [
      'The patient is inside the 10- or 90-day global period of a procedure by the same provider (or same group and specialty).',
      'The visit is for a new or different problem, documented with a diagnosis that is not related to the surgery.',
      'The visit treats an underlying condition, not the normal recovery from surgery.',
    ],
    whenNotToUse: [
      'Routine post-op follow-up, wound checks, suture removal or pain control for the surgery: these are part of the global package.',
      'Complications of the surgery that do not need a return to the operating room (Medicare includes these in the global package).',
      'The decision for a major surgery the day before or day of surgery: use modifier 57.',
      'A same-day E/M with a minor procedure: use modifier 25.',
    ],
    example:
      'A surgeon repairs a patient\'s inguinal hernia (90-day global). Four weeks later the same surgeon evaluates the patient for a new breast lump. The office visit is billed with modifier 24 and the breast lump diagnosis, so it is paid outside the hernia global package.',
    documentation: [
      'A clear statement that the visit is for a problem unrelated to the recent surgery',
      'A diagnosis code for that unrelated problem, listed first on the E/M line',
      'History, exam and medical decision making that support the E/M level',
    ],
    denials: [
      { slug: 'co-97', why: 'Visit bundled into the global surgical package because modifier 24 was missing or the diagnosis looked related' },
      { slug: 'co-4', why: 'Modifier missing or not valid for the code billed' },
      { slug: 'co-11', why: 'Diagnosis on the E/M line does not support an unrelated visit' },
    ],
    faqs: [
      { question: 'What is modifier 24 used for?', answer: 'Modifier 24 tells the payer that an E/M visit during a surgery\'s postoperative (global) period was for a problem unrelated to that surgery, so the visit should be paid separately.' },
      { question: 'Does modifier 24 apply to 0-day global procedures?', answer: 'No. Procedures with a 0-day global period have no postoperative days, so a visit on a later day is not in a global period. Modifier 24 is used during 10- and 90-day global periods.' },
      { question: 'What is the difference between modifier 24 and modifier 25?', answer: 'Modifier 24 is for an unrelated E/M on a later day during the global period. Modifier 25 is for a significant, separately identifiable E/M on the same day as a procedure.' },
      { question: 'What is the difference between modifier 24 and modifier 79?', answer: 'Modifier 24 goes on an E/M visit. Modifier 79 goes on an unrelated procedure performed during the postoperative period, and it starts a new global period.' },
      { question: 'Can a different provider in the same group use modifier 24?', answer: 'Medicare treats physicians in the same group and same specialty as one provider for the global package. A provider in a different specialty does not need modifier 24.' },
    ],
    related: ['modifier-79', 'modifier-57'],
  },
  {
    slug: 'modifier-51',
    code: '51',
    codeSet: 'CPT',
    name: 'Multiple procedures',
    descriptor: 'Multiple procedures performed by the same provider at the same session.',
    definition:
      'Modifier 51 is added to the second and later procedures when the same provider performs more than one procedure at the same session, so the payer applies its multiple procedure payment rules: the highest-valued procedure is paid in full and the others at a reduced rate.',
    seoTitle: 'Modifier 51: Multiple Procedures, Payment Reduction & Rules',
    seoDescription: 'Modifier 51 explained: how multiple procedure reductions work, which line gets it, when it is not used (add-on and 51-exempt codes) and payer differences.',
    glance: [
      { label: 'Code set', value: 'CPT modifier' },
      { label: 'Added to', value: 'Second and later procedures, same session' },
      { label: 'Not used on', value: 'Add-on codes and 51-exempt codes' },
      { label: 'Payment effect', value: 'Reduced payment on the secondary procedures' },
    ],
    intro: [
      'When one provider does several procedures in one session, part of the work (preparation, anesthesia, recovery) overlaps. Payers pay the main procedure in full and reduce the others. For Medicare surgical procedures, the standard rule is 100% for the highest-valued procedure and 50% for the next ones, based on the multiple procedure indicator in the physician fee schedule.',
      'List the highest-valued procedure first without modifier 51, then the additional procedures with 51. Some payers, including many Medicare contractors, rank procedures and apply the reduction themselves, so check whether the payer wants modifier 51 on the claim.',
    ],
    whenToUse: [
      'The same provider performs two or more procedures at the same session.',
      'The additional procedures are not add-on codes and are not marked modifier 51 exempt in CPT.',
      'The payer requires modifier 51 to show the secondary procedures.',
    ],
    whenNotToUse: [
      'Add-on codes (marked with + in CPT): they are already priced as additional work.',
      'Codes listed as modifier 51 exempt in CPT Appendix E.',
      'E/M codes, or procedures done at separate sessions or by different providers.',
      'Bilateral procedures billed with modifier 50 (follow the payer\'s bilateral rule instead).',
    ],
    example:
      'A dermatologist excises two malignant lesions in one session. The larger excision is listed first with no modifier and paid in full; the second excision is listed with modifier 51 and paid at the payer\'s reduced rate.',
    documentation: [
      'An operative or procedure note that describes each procedure separately',
      'Sites, sizes and techniques for each procedure',
      'The order of procedures on the claim, highest value first',
    ],
    denials: [
      { slug: 'co-59', why: 'Payment reduced under multiple or concurrent procedure rules' },
      { slug: 'co-97', why: 'A procedure bundled into another under NCCI edits, so modifier 51 does not apply' },
      { slug: 'co-4', why: 'Modifier 51 added to an add-on or 51-exempt code' },
    ],
    faqs: [
      { question: 'What does modifier 51 mean?', answer: 'Modifier 51 means multiple procedures were performed by the same provider at the same session. It tells the payer to apply its multiple procedure payment rules to the additional procedures.' },
      { question: 'How much is paid with modifier 51?', answer: 'For Medicare surgical procedures, the highest-valued procedure is usually paid at 100% and additional procedures at 50%. Commercial payers set their own percentages in their policies and contracts.' },
      { question: 'Does Medicare require modifier 51?', answer: 'Medicare systems rank procedures and apply the multiple procedure reduction automatically, and some contractors do not require modifier 51. Follow your contractor\'s instructions; many commercial payers still expect it.' },
      { question: 'Is modifier 51 used with add-on codes?', answer: 'No. Add-on codes are already valued as additional work and are exempt from modifier 51.' },
      { question: 'What is the difference between modifier 51 and modifier 59?', answer: 'Modifier 51 shows multiple procedures in one session so the payment can be reduced. Modifier 59 (or an X modifier) shows a procedure was distinct from another so an NCCI edit can be bypassed.' },
    ],
    related: ['modifier-50', 'modifier-xu', 'modifier-76'],
  },
  {
    slug: 'modifier-95',
    code: '95',
    codeSet: 'CPT',
    name: 'Synchronous telemedicine (audio and video)',
    descriptor: 'Synchronous telemedicine service rendered via a real-time interactive audio and video telecommunications system.',
    definition:
      'Modifier 95 is added to a CPT code to show the service was delivered as synchronous telemedicine, meaning a real-time audio and video connection between the provider and the patient; payers use it, together with the place of service code, to recognize and pay telehealth visits.',
    seoTitle: 'Modifier 95: Telehealth Billing Rules and POS 02 vs 10',
    seoDescription: 'Modifier 95 explained: when to use it for real-time audio-video telehealth, how it works with POS 02 and 10, audio-only (modifier 93) and payer rules.',
    glance: [
      { label: 'Code set', value: 'CPT modifier' },
      { label: 'Added to', value: 'Codes eligible for telemedicine (CPT Appendix P and payer lists)' },
      { label: 'Requires', value: 'Real-time audio and video' },
      { label: 'Works with', value: 'POS 02 or 10 (by payer rule)' },
    ],
    intro: [
      'Modifier 95 tells the payer that a service which is normally face to face was done through a live video visit. CPT lists the codes that can be reported with it in Appendix P, and payers publish their own lists of covered telehealth services.',
      'Telehealth rules differ by payer. Medicare uses place of service 02 (telehealth not in the patient\'s home) or 10 (telehealth in the patient\'s home) together with modifier 95 for audio-video visits (see our [place of service codes guide](/cpt-codes/place-of-service-codes)); many commercial and Medicaid plans require modifier 95 on every telehealth line. Audio-only visits are reported differently, often with modifier 93 when the payer allows them.',
    ],
    whenToUse: [
      'The visit used real-time, interactive audio and video.',
      'The code is on CPT Appendix P or the payer\'s list of telehealth services.',
      'The payer\'s telehealth policy requires modifier 95 (alone or with POS 02 or 10).',
    ],
    whenNotToUse: [
      'Audio-only visits (use the payer\'s audio-only rule, often modifier 93 or specific codes).',
      'Asynchronous services such as e-visits through a portal, which have their own codes.',
      'In-person visits, or payers that tell you to use only POS 02 or 10 without modifier 95.',
    ],
    example:
      'A psychiatrist sees an established patient by video while the patient is at home. For a commercial plan that requires it, the visit is billed with the E/M or psychotherapy code, modifier 95 and POS 10.',
    documentation: [
      'That the visit was done by real-time audio and video, and the platform used',
      'Where the patient and provider were located during the visit',
      'Patient consent to telehealth where the payer or state requires it',
      'The same clinical documentation as an in-person visit',
    ],
    denials: [
      { slug: 'co-5', why: 'Place of service on the claim does not match the payer\'s telehealth rule' },
      { slug: 'co-4', why: 'Modifier 95 missing, or used on a code the payer does not allow for telehealth' },
      { slug: 'co-96', why: 'Service not covered by the plan when delivered by telehealth' },
    ],
    faqs: [
      { question: 'What is modifier 95 used for?', answer: 'Modifier 95 shows a service was delivered as synchronous telemedicine through real-time audio and video. Payers use it to identify and pay telehealth visits.' },
      { question: 'Do I use modifier 95 with POS 02 or POS 10?', answer: 'It depends on the payer. Current CMS telehealth guidance pairs POS 02 or POS 10 with modifier 95 for audio-video visits (or 93 for audio-only). Many commercial and Medicaid plans have their own rules, and some want the in-person place of service with modifier 95. See our place of service codes guide and check each payer\'s telehealth policy.' },
      { question: 'Can modifier 95 be used for audio-only visits?', answer: 'No. Modifier 95 requires audio and video. Audio-only visits are reported under the payer\'s audio-only rules, often with modifier 93 when allowed.' },
      { question: 'What is the difference between modifier 95 and modifier GT?', answer: 'GT is an older HCPCS modifier for interactive audio and video telehealth. Most payers have replaced it with modifier 95 or POS codes; a few still ask for GT, mainly for some institutional claims.' },
      { question: 'Which codes can be billed with modifier 95?', answer: 'CPT Appendix P lists codes that can be reported with modifier 95. Each payer also publishes its own list of covered telehealth services.' },
    ],
    related: ['modifier-kx', 'modifier-24'],
  },
  {
    slug: 'modifier-kx',
    code: 'KX',
    codeSet: 'HCPCS Level II',
    name: 'Requirements of the medical policy have been met',
    descriptor: 'Requirements specified in the medical policy have been met.',
    definition:
      'Modifier KX is a HCPCS Level II modifier that tells the payer the requirements of a specific medical policy have been met and documented; Medicare uses it most often for outpatient therapy above the yearly threshold amount and for some durable medical equipment (DME) items.',
    seoTitle: 'Modifier KX: Therapy Threshold, DME Rules & When to Use It',
    seoDescription: 'Modifier KX explained: what "requirements met" means, Medicare therapy threshold and DME uses, documentation needed and why claims deny without it.',
    glance: [
      { label: 'Code set', value: 'HCPCS Level II modifier' },
      { label: 'Common uses', value: 'Therapy above the Medicare threshold; DME policies' },
      { label: 'Meaning', value: 'Policy requirements met and documented' },
      { label: 'Without it', value: 'Claims above the threshold deny' },
    ],
    intro: [
      'KX is an attestation: by adding it, the provider states that the medical policy requirements for the service are met and that the records prove it. It does not replace documentation; payers can review records and deny the claim if they do not support the modifier.',
      'In Medicare outpatient therapy (physical, occupational and speech therapy), the KX modifier is required once a patient\'s yearly therapy costs pass the threshold amount set by CMS, to show the extra therapy is medically necessary. Many DME medical policies also require KX when coverage criteria are met.',
    ],
    whenToUse: [
      'Medicare outpatient therapy services once the patient\'s yearly costs pass the CMS threshold amount, and the therapy is still medically necessary.',
      'DME and other items whose medical policy tells you to add KX when coverage criteria are met.',
      'Any payer policy that names KX as the way to show its requirements were met.',
    ],
    whenNotToUse: [
      'When the documentation does not support the policy requirements.',
      'Routinely on every therapy claim before the threshold is reached, unless the payer asks for it.',
      'With payers whose policies do not use KX.',
    ],
    example:
      'A Medicare patient\'s physical therapy costs pass the yearly threshold in October. The therapist documents that skilled therapy is still needed to meet the goals in the plan of care, and the practice adds KX (with GP) to each therapy line for the rest of the year.',
    documentation: [
      'The plan of care, progress notes and goals that show therapy is still medically necessary',
      'For DME, the records required by the item\'s medical policy (orders, clinical findings, test results)',
      'Tracking of the patient\'s yearly therapy amount, including other providers when known',
    ],
    denials: [
      { slug: 'co-4', why: 'KX missing when the policy or therapy threshold requires it' },
      { slug: 'co-119', why: 'Benefit maximum reached without KX showing medical necessity' },
      { slug: 'co-50', why: 'Records do not support the policy requirements attested by KX' },
    ],
    faqs: [
      { question: 'What does modifier KX mean?', answer: 'Modifier KX means the requirements specified in the medical policy have been met. It tells the payer the documentation supports coverage under that policy.' },
      { question: 'When is KX required for therapy?', answer: 'For Medicare outpatient therapy, KX is required once a patient\'s yearly therapy costs pass the threshold amount CMS sets each year, and the therapy is still medically necessary. Claims above the threshold without KX are denied.' },
      { question: 'Does KX guarantee payment?', answer: 'No. KX is an attestation. The payer can still review the records and deny the claim if they do not support the policy requirements.' },
      { question: 'Is KX used with GP?', answer: 'Yes. Medicare physical therapy lines carry GP to show the plan of care, and KX is added when the threshold is passed.' },
      { question: 'Is KX only for Medicare?', answer: 'Medicare uses it most, but some Medicaid and commercial plans also use KX in their medical policies. Follow each payer\'s policy.' },
    ],
    related: ['modifier-95', 'modifier-22'],
  },
  {
    slug: 'modifier-xu',
    code: 'XU',
    codeSet: 'HCPCS Level II',
    name: 'Unusual non-overlapping service',
    descriptor: 'Unusual non-overlapping service: the use of a service that is distinct because it does not overlap the usual components of the main service.',
    definition:
      'Modifier XU is one of the four X modifiers (XE, XS, XP, XU) that describe a distinct procedural service; it shows that a service billed with another normally bundled service did not overlap the usual parts of the main service, so an NCCI edit can be bypassed when the record supports it.',
    seoTitle: 'Modifier XU: Unusual Non-Overlapping Service vs. 59',
    seoDescription: 'Modifier XU explained: when to use it instead of 59 or XE, XS, XP, how it bypasses NCCI edits, documentation needed and common denials.',
    glance: [
      { label: 'Code set', value: 'HCPCS Level II modifier' },
      { label: 'Family', value: 'X modifiers (XE, XS, XP, XU), subsets of modifier 59' },
      { label: 'Used to', value: 'Bypass NCCI edits for distinct services' },
      { label: 'Only when', value: 'The edit\'s modifier indicator is 1' },
    ],
    intro: [
      'CMS created the X modifiers to give more detail than modifier 59. XE means a separate encounter, XS a separate structure or organ, XP a separate practitioner, and XU an unusual non-overlapping service: the service is distinct because it does not overlap the usual components of the main service.',
      'XU is the least specific X modifier, so use XE, XS or XP when one of them fits. Like 59, it only works on code pairs whose NCCI modifier indicator is 1, and only when the record shows the services were truly distinct.',
    ],
    whenToUse: [
      'Two codes form an NCCI pair with a modifier indicator of 1.',
      'The secondary service did not overlap the usual work of the main service.',
      'No more specific X modifier (XE, XS, XP) describes the situation.',
      'The payer accepts X modifiers (Medicare does; check commercial payers).',
    ],
    whenNotToUse: [
      'NCCI pairs with a modifier indicator of 0, which can never be bypassed.',
      'When XE, XS or XP describes the situation better.',
      'Together with modifier 59 on the same line.',
      'To get paid for services that were really part of the main procedure.',
    ],
    example:
      'A therapist provides therapeutic activities (97530) and manual therapy (97140) in the same visit, in separate time blocks. Because NCCI pairs these codes, the second code is billed with XU (or 59 for payers that do not accept X modifiers), and the notes show the separate minutes for each.',
    documentation: [
      'A note that shows how the second service was separate from the main one',
      'Separate times, sites or purposes for each service as applicable',
      'The NCCI edit and modifier indicator checked before billing',
    ],
    denials: [
      { slug: 'co-97', why: 'Service bundled under an NCCI edit because no distinct-service modifier was used' },
      { slug: 'co-231', why: 'Mutually exclusive pair billed without a valid bypass' },
      { slug: 'co-4', why: 'X modifier not accepted by the payer, or used on a pair that cannot be bypassed' },
    ],
    faqs: [
      { question: 'What does modifier XU mean?', answer: 'XU means unusual non-overlapping service: the service is distinct because it does not overlap the usual components of the main service. It is one of the X modifiers that replace modifier 59 in specific situations.' },
      { question: 'Should I use XU or 59?', answer: 'Medicare prefers the more specific X modifiers when one fits. Use XE, XS or XP first, XU when none of them fits, and 59 for payers that do not accept X modifiers.' },
      { question: 'Can XU bypass every NCCI edit?', answer: 'No. Only code pairs with an NCCI modifier indicator of 1 can be bypassed. Pairs with indicator 0 cannot be billed together with any modifier.' },
      { question: 'Can XU and 59 be used together?', answer: 'No. Use one distinct-service modifier per line: either 59 or one X modifier.' },
      { question: 'Do commercial payers accept XU?', answer: 'Many do, but not all. Check each payer\'s modifier policy and use 59 when X modifiers are not accepted.' },
    ],
    related: ['modifier-51', 'modifier-76'],
  },
  {
    slug: 'modifier-22',
    code: '22',
    codeSet: 'CPT',
    name: 'Increased procedural services',
    descriptor: 'Increased procedural services: work substantially greater than typically required for the procedure.',
    definition:
      'Modifier 22 is added to a procedure code when the work was substantially greater than usual, for example because of extra time, technical difficulty, severity of the patient\'s condition or extra blood loss, and it asks the payer to consider higher payment based on documentation that proves the extra work.',
    seoTitle: 'Modifier 22: Increased Procedural Services and Documentation',
    seoDescription: 'Modifier 22 explained: what counts as substantially increased work, the documentation payers want, how payment is reviewed and when not to use it.',
    glance: [
      { label: 'Code set', value: 'CPT modifier' },
      { label: 'Added to', value: 'Surgical and other procedure codes' },
      { label: 'Not for', value: 'E/M codes' },
      { label: 'Payment effect', value: 'Possible increase after manual review' },
    ],
    intro: [
      'Modifier 22 is for cases where the procedure took much more work than the typical case the code describes. It is not for a slightly longer case: payers expect the extra work to be substantial and clearly documented.',
      'Most payers review modifier 22 claims manually. Medicare contractors may increase payment when the operative report and a short explanation show the extra work; without them, the claim is usually paid at the normal rate or denied.',
    ],
    whenToUse: [
      'The procedure needed substantially more time, effort or technical skill than usual.',
      'The reason is documented: for example dense adhesions, morbid obesity, extra blood loss or unusual anatomy.',
      'No other code describes the extra work.',
    ],
    whenNotToUse: [
      'E/M services (use the right E/M level or prolonged services codes instead).',
      'When another CPT code, add-on code or modifier describes the extra work.',
      'Minor or routine extra time, or for the provider\'s own learning curve.',
    ],
    example:
      'A laparoscopic cholecystectomy takes far longer than usual because of dense adhesions from earlier surgeries. The surgeon bills the procedure with modifier 22 and sends the operative report with a short statement comparing the time and difficulty to a typical case.',
    documentation: [
      'An operative report describing the extra work and its cause',
      'Time compared with a typical case, if time was the factor',
      'A short cover letter or note summarizing why the case was unusual',
    ],
    denials: [
      { slug: 'co-16', why: 'Claim sent without the operative report or explanation the payer needs' },
      { slug: 'co-150', why: 'Documentation does not support the increased level of service' },
      { slug: 'co-4', why: 'Modifier 22 used on a code where it is not allowed, such as an E/M' },
    ],
    faqs: [
      { question: 'What is modifier 22?', answer: 'Modifier 22 means increased procedural services. It shows the work for a procedure was substantially greater than typically required, and asks the payer to review the claim for higher payment.' },
      { question: 'How much more does modifier 22 pay?', answer: 'There is no fixed percentage. Payers review the documentation and decide. Some commercial contracts set an amount; Medicare contractors decide case by case.' },
      { question: 'What documentation is needed for modifier 22?', answer: 'An operative report that describes the extra work and its cause, and a short statement explaining how the case differed from a typical one, including time when relevant.' },
      { question: 'Can modifier 22 be used on E/M codes?', answer: 'No. Modifier 22 is for procedures. Longer E/M visits are reported with a higher E/M level or prolonged service codes.' },
      { question: 'What is the difference between modifier 22 and modifier 52?', answer: 'Modifier 22 is for substantially more work than usual. Modifier 52 is for a reduced service, when part of a procedure was not done.' },
    ],
    related: ['modifier-51', 'modifier-50'],
  },
  {
    slug: 'modifier-50',
    code: '50',
    codeSet: 'CPT',
    name: 'Bilateral procedure',
    descriptor: 'Bilateral procedure performed on both sides of the body at the same session.',
    definition:
      'Modifier 50 is added to a procedure code when the same procedure is performed on both sides of the body (right and left) at the same session, so the payer pays the bilateral rate; for Medicare that is usually 150% of the single-side amount when the fee schedule allows bilateral payment.',
    seoTitle: 'Modifier 50: Bilateral Procedure Billing, Units & RT/LT',
    seoDescription: 'Modifier 50 explained: how to bill bilateral procedures, one line vs RT and LT, Medicare 150% payment and bilateral indicators, and common errors.',
    glance: [
      { label: 'Code set', value: 'CPT modifier' },
      { label: 'Added to', value: 'Procedures done on both sides at one session' },
      { label: 'Medicare format', value: 'One line, modifier 50, 1 unit' },
      { label: 'Payment effect', value: 'Usually 150% for Medicare (bilateral indicator 1)' },
    ],
    intro: [
      'Modifier 50 is for procedures that can be done on one side but were done on both sides in the same session. The Medicare physician fee schedule gives each code a bilateral indicator that decides whether modifier 50 is allowed and how it is paid: indicator 1 means 150% payment for a bilateral procedure.',
      'Claim format differs by payer. Medicare wants one line with modifier 50 and 1 unit. Some commercial payers want two lines with RT and LT, or one line with 2 units. Codes whose description already says "bilateral" must not get modifier 50.',
    ],
    whenToUse: [
      'The same procedure was done on the right and left sides in one session.',
      'The code\'s bilateral indicator (or payer policy) allows modifier 50.',
      'The code description does not already include both sides.',
    ],
    whenNotToUse: [
      'Codes already described as bilateral, or codes for midline or single organs.',
      'Procedures on both sides at different sessions.',
      'Different procedures on each side (use RT and LT, and multiple procedure rules).',
      'Payers that require RT/LT on two lines instead.',
    ],
    example:
      'A patient gets bilateral knee joint injections at one visit. For Medicare the practice bills the injection code once with modifier 50 and 1 unit, and Medicare pays 150% of the single-side amount.',
    documentation: [
      'A note that both sides were treated and what was done on each side',
      'The payer\'s preferred claim format (one line vs RT/LT)',
      'The bilateral indicator for the code checked before billing',
    ],
    denials: [
      { slug: 'co-4', why: 'Modifier 50 used on a code that does not allow it, or the wrong RT/LT format' },
      { slug: 'co-151', why: 'Units billed do not match the payer\'s bilateral rule' },
      { slug: 'co-18', why: 'Two lines for the same procedure read as a duplicate' },
    ],
    faqs: [
      { question: 'What does modifier 50 mean?', answer: 'Modifier 50 means a bilateral procedure: the same procedure was performed on both sides of the body at the same session.' },
      { question: 'How do I bill modifier 50 for Medicare?', answer: 'Bill the procedure on one line with modifier 50 and 1 unit. Medicare pays 150% of the single-side amount when the code\'s bilateral indicator is 1.' },
      { question: 'Should I use modifier 50 or RT and LT?', answer: 'It depends on the payer. Medicare wants modifier 50 on one line. Some commercial payers want two lines with RT and LT. Check each payer\'s bilateral policy.' },
      { question: 'What is a bilateral indicator?', answer: 'It is a value in the Medicare physician fee schedule for each code that shows whether bilateral payment rules apply and how the procedure is paid when done on both sides.' },
      { question: 'Can modifier 50 be used with modifier 51?', answer: 'When a bilateral procedure is done with other procedures, multiple procedure rules can also apply. Follow the payer\'s rules for listing and ranking the procedures.' },
    ],
    related: ['modifier-51', 'modifier-76'],
  },
  {
    slug: 'modifier-57',
    code: '57',
    codeSet: 'CPT',
    name: 'Decision for surgery',
    descriptor: 'Decision for surgery: an E/M service that resulted in the initial decision to perform the surgery.',
    definition:
      'Modifier 57 is added to an E/M code when that visit, on the day before or the day of a major surgery (90-day global), is where the provider made the initial decision to operate, so the visit is paid separately instead of being included in the surgical package.',
    seoTitle: 'Modifier 57: Decision for Surgery vs Modifier 25 (Examples)',
    seoDescription: 'Modifier 57 explained: when the E/M that led to a major surgery is paid separately, the day-before and same-day rule, 57 vs 25, and documentation.',
    glance: [
      { label: 'Code set', value: 'CPT modifier' },
      { label: 'Added to', value: 'E/M codes' },
      { label: 'Timing', value: 'Day before or day of a major (90-day global) surgery' },
      { label: 'Payment effect', value: 'E/M paid separately from the global package' },
    ],
    intro: [
      'The global package for a major surgery normally includes E/M visits the day before and the day of the surgery. The exception is the visit where the decision to operate is first made: modifier 57 shows that visit was not routine preoperative care.',
      'For minor procedures (0- or 10-day global), Medicare does not use modifier 57. A separately identifiable E/M on the same day as a minor procedure uses modifier 25 instead.',
    ],
    whenToUse: [
      'The E/M was on the day before or the day of a major surgery with a 90-day global period.',
      'The visit is where the decision to perform the surgery was first made.',
      'The record documents that decision.',
    ],
    whenNotToUse: [
      'Routine preoperative visits after the decision was already made.',
      'Minor procedures with 0- or 10-day global periods (use modifier 25 when appropriate).',
      'Visits more than one day before the surgery (they are not in the global package).',
    ],
    example:
      'A patient comes to the emergency department with abdominal pain. The general surgeon evaluates the patient, diagnoses appendicitis and decides to operate the same night. The surgeon\'s E/M is billed with modifier 57 and the appendectomy is billed separately.',
    documentation: [
      'The evaluation and the medical decision to proceed with surgery',
      'Date and time of the visit and of the surgery',
      'The diagnosis that led to the surgical decision',
    ],
    denials: [
      { slug: 'co-97', why: 'E/M bundled into the surgical package because modifier 57 was missing' },
      { slug: 'co-4', why: 'Modifier 57 used with a minor procedure instead of modifier 25' },
    ],
    faqs: [
      { question: 'What is modifier 57 used for?', answer: 'Modifier 57 shows that an E/M visit on the day before or the day of a major surgery resulted in the initial decision to perform that surgery, so it is paid separately.' },
      { question: 'What is the difference between modifier 57 and modifier 25?', answer: 'Modifier 57 is for the decision for a major surgery (90-day global). Modifier 25 is for a significant, separately identifiable E/M on the same day as a minor procedure or other service.' },
      { question: 'Can modifier 57 be used for minor procedures?', answer: 'Medicare does not use modifier 57 with minor procedures (0- or 10-day global). Some commercial payers do, so check the payer policy.' },
      { question: 'Does modifier 57 apply to visits two days before surgery?', answer: 'No modifier is needed. Medicare\'s global package for major surgery starts the day before the surgery, so earlier visits are paid normally.' },
      { question: 'Can a consultant use modifier 57?', answer: 'The modifier is used by the provider who performs the surgery. A different provider who only evaluates the patient does not need it.' },
    ],
    related: ['modifier-24', 'modifier-79'],
  },
  {
    slug: 'modifier-76',
    code: '76',
    codeSet: 'CPT',
    name: 'Repeat procedure by the same provider',
    descriptor: 'Repeat procedure or service by the same physician or other qualified health care professional.',
    definition:
      'Modifier 76 is added when the same physician or other qualified health care professional repeats the same procedure or service later on the same day, so the second service is not denied as a duplicate; modifier 77 is used when a different provider repeats it.',
    seoTitle: 'Modifier 76: Repeat Procedure by Same Provider vs 77 & 91',
    seoDescription: 'Modifier 76 explained: when a repeat procedure by the same provider is billable, 76 vs 77 vs 91, documentation needed and how it prevents duplicates.',
    glance: [
      { label: 'Code set', value: 'CPT modifier' },
      { label: 'Added to', value: 'The repeated procedure (second line)' },
      { label: 'Same provider', value: 'Yes (different provider uses 77)' },
      { label: 'Prevents', value: 'Duplicate claim denials' },
    ],
    intro: [
      'Payers deny a second identical line on the same date as a duplicate unless the claim explains it. Modifier 76 shows that the same provider truly performed the procedure again, for example a second chest X-ray after a tube placement or a repeat ECG after a change in symptoms.',
      'For clinical laboratory tests repeated to get new results, use modifier 91 instead. Modifier 76 is for procedures and services such as imaging, ECGs and some surgical procedures.',
    ],
    whenToUse: [
      'The same provider repeated the same procedure or service on the same day.',
      'There was a clinical reason for the repeat, documented in the record.',
      'The service is not a lab test (lab repeats use modifier 91).',
    ],
    whenNotToUse: [
      'A different provider repeated the service (use modifier 77).',
      'Repeat lab tests (use modifier 91).',
      'Services billed in units, where the second service is just another unit.',
      'Repeats needed only because the first test failed or was done wrong.',
    ],
    example:
      'A patient has a chest X-ray in the morning. After a central line is placed, the same radiologist reads a second chest X-ray to confirm placement. The second X-ray is billed with modifier 76, and the note explains the clinical reason.',
    documentation: [
      'Times of the first and repeat services',
      'The clinical reason for repeating the service',
      'Separate reports or interpretations for each service',
    ],
    denials: [
      { slug: 'co-18', why: 'Second line denied as an exact duplicate because modifier 76 was missing' },
      { slug: 'co-151', why: 'Number of services above the payer\'s daily limit without support' },
      { slug: 'co-4', why: 'Modifier 76 used where 77 or 91 was needed' },
    ],
    faqs: [
      { question: 'What does modifier 76 mean?', answer: 'Modifier 76 means a repeat procedure or service by the same physician or other qualified health care professional on the same day.' },
      { question: 'What is the difference between modifier 76 and 77?', answer: 'Modifier 76 is used when the same provider repeats the service. Modifier 77 is used when a different provider repeats it.' },
      { question: 'What is the difference between modifier 76 and 91?', answer: 'Modifier 91 is for repeat clinical laboratory tests done to get a new result. Modifier 76 is for repeated procedures and services such as imaging or ECGs.' },
      { question: 'Can modifier 76 be used on E/M visits?', answer: 'No. Modifier 76 is for procedures and services, not E/M visits.' },
      { question: 'Why was my repeat procedure denied as a duplicate?', answer: 'Without modifier 76 (or 77), two identical lines on the same date look like a duplicate. Add the modifier, document the reason for the repeat, and send a corrected claim.' },
    ],
    related: ['modifier-51', 'modifier-xu'],
  },
  {
    slug: 'modifier-79',
    code: '79',
    codeSet: 'CPT',
    name: 'Unrelated procedure during the postoperative period',
    descriptor: 'Unrelated procedure or service by the same physician or other qualified health care professional during the postoperative period.',
    definition:
      'Modifier 79 is added to a procedure performed by the same provider during the global period of an earlier surgery when the new procedure is unrelated to the first one, so it is paid in full and starts its own new global period.',
    seoTitle: 'Modifier 79: Unrelated Procedure in Global Period vs 58 & 78',
    seoDescription: 'Modifier 79 explained: billing an unrelated procedure during a global period, how it starts a new global period, 79 vs 58 vs 78, and documentation.',
    glance: [
      { label: 'Code set', value: 'CPT modifier' },
      { label: 'Added to', value: 'Procedure codes during a global period' },
      { label: 'Payment effect', value: 'Paid in full; new global period starts' },
      { label: 'Related modifiers', value: '58 (staged or related), 78 (return to OR)' },
    ],
    intro: [
      'If a patient needs a new procedure during the global period of an earlier surgery, the payer needs to know how the two are connected. Modifier 79 says they are not connected: the new procedure treats a different problem.',
      'Two other modifiers cover related procedures: 58 for a staged or planned related procedure, and 78 for an unplanned return to the operating room for a related problem such as a complication. Picking the right one decides whether a new global period starts and how the procedure is paid.',
    ],
    whenToUse: [
      'The same provider performs a procedure during the global period of an earlier procedure.',
      'The new procedure is for a problem unrelated to the first one.',
      'The diagnosis on the claim shows the unrelated problem.',
    ],
    whenNotToUse: [
      'A planned or staged procedure related to the first one (use 58).',
      'An unplanned return to the operating room for a complication of the first procedure (use 78).',
      'E/M visits during the global period (use 24 for unrelated visits).',
    ],
    example:
      'Three weeks after cataract surgery on the right eye (90-day global), the same ophthalmologist removes a lesion from the patient\'s eyelid for an unrelated diagnosis. The lesion removal is billed with modifier 79 and its own diagnosis.',
    documentation: [
      'A procedure note for the new procedure with its own diagnosis',
      'A statement that it is unrelated to the earlier surgery',
      'Dates of both procedures',
    ],
    denials: [
      { slug: 'co-97', why: 'Procedure bundled into the earlier global package because modifier 79 was missing' },
      { slug: 'co-4', why: 'Wrong global modifier used (79 instead of 58 or 78)' },
      { slug: 'co-11', why: 'Diagnosis does not show the procedure is unrelated' },
    ],
    faqs: [
      { question: 'What is modifier 79?', answer: 'Modifier 79 means an unrelated procedure or service by the same provider during the postoperative period of an earlier procedure. It is paid separately and starts a new global period.' },
      { question: 'What is the difference between modifier 79 and 58?', answer: 'Modifier 58 is for a staged or related procedure that was planned or is more extensive than the first. Modifier 79 is for a procedure unrelated to the first.' },
      { question: 'What is the difference between modifier 79 and 78?', answer: 'Modifier 78 is for an unplanned return to the operating room for a problem related to the first procedure, such as a complication. Modifier 79 is for an unrelated procedure.' },
      { question: 'Does modifier 79 start a new global period?', answer: 'Yes. The new procedure has its own global period.' },
      { question: 'What is the difference between modifier 79 and 24?', answer: 'Modifier 24 is for an unrelated E/M visit during a global period. Modifier 79 is for an unrelated procedure.' },
    ],
    related: ['modifier-24', 'modifier-57'],
  },
]
