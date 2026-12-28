// In-depth CPT and HCPCS code guides, rendered by src/pages/CptCodePage.tsx at
// /cpt-codes/<slug> and listed on the /cpt-codes hub.
//
// Accuracy rules for editors:
// - CPT descriptors are paraphrased, never the AMA's official wording.
// - Medicare rules follow CMS sources (CY 2026 and CY 2027 physician fee
//   schedule final rules, MLN and coverage articles), checked 28 Dec 2026.
// - Commercial and Medicaid payer rules vary: say so instead of guessing.
// - No dollar amounts (they change every year and by locality), statistics,
//   client results or payer-specific promises.
//
// Depth over volume: add a code here only with real billing rules, a worked
// example and sources, not as a template copy.

export interface CptSection {
  id: string
  heading: string
  /** Paragraphs; internal links can be written as [text](/path) */
  paragraphs?: string[]
  bullets?: string[]
  table?: { caption: string; head: string[]; rows: string[][] }
}

export interface CptGuide {
  slug: string
  /** Display code(s), e.g. "G2211" or "99213 vs 99214 vs 99215" */
  code: string
  /** Short name for cards */
  name: string
  h1: string
  /** One-sentence answer shown first (quotable by search and AI answers) */
  definition: string
  seoTitle: string
  seoDescription: string
  /** Shown as a highlighted note under the answer, e.g. a 2027 change */
  alert?: { title: string; text: string }
  glance: { label: string; value: string }[]
  sections: CptSection[]
  example: { title: string; text: string }
  denials: { slug: string; why: string }[]
  /** Other internal pages: label + path */
  links: { label: string; path: string }[]
  faqs: { question: string; answer: string }[]
}

export const CPT_HUB_PATH = '/cpt-codes'

const CMS_PFS27 = { label: 'CMS: Calendar Year 2027 Medicare Physician Fee Schedule final rule (fact sheet)', url: 'https://www.cms.gov/newsroom/fact-sheets/calendar-year-cy-2027-medicare-physician-fee-schedule-final-rule' }
const AMA_PFS27 = { label: 'AMA: 2027 Medicare Physician Payment Schedule final rule summary', url: 'https://www.ama-assn.org/system/files/ama-2027-mpfs-final-rule-summary.pdf' }
const AAFP_B1 = { label: 'AAFP: Transitioning from G2211 to B1 and B2 modifiers', url: 'https://www.aafp.org/fpm/blogs/getting-paid/transitioning-from-g2211-to-b1-and-b2-modifiers-a-2027-medicare-payment-change-that-could-affect-your-paycheck' }
const AAFP_G2211 = { label: 'AAFP: G2211 add-on code, what it is and when to use it', url: 'https://www.aafp.org/practice-operations/billing-and-coding/evaluation-management/g2211-what-it-is-and-how-to-use-it' }
const CMS_PFS26 = { label: 'CMS MLN MM14315: CY 2026 Medicare Physician Fee Schedule final rule summary', url: 'https://www.cms.gov/files/document/mm14315-medicare-physician-fee-schedule-final-rule-summary-cy-2026.pdf' }
const CMS_A57520 = { label: 'CMS: Billing and Coding article A57520, Psychiatric Diagnostic Evaluation and Psychotherapy Services', url: 'https://www.cms.gov/medicare-coverage-database/view/article.aspx?articleId=57520&ver=43' }
const CMS_NCCI_MCD = { label: 'CMS: Medicaid NCCI Policy Manual, Chapter XI (Medicine)', url: 'https://www.cms.gov/files/document/medicaid-ncci-policy-manual-2024-chapter-11.pdf' }
const CMS_AWV = { label: 'CMS: Annual Wellness Visit', url: 'https://www.cms.gov/medicare/coverage/preventive-services/medicare-wellness-visits/annual-wellness-visit' }
const CMS_SDOH = { label: 'CMS MLN MM13486: Annual Wellness Visit, Social Determinants of Health Risk Assessment', url: 'https://www.cms.gov/files/document/mm13486-annual-wellness-visit-social-determinants-health-risk-assessment.pdf' }
const AAFP_AWV = { label: 'AAFP: How to implement and code Medicare\'s Annual Wellness Visit', url: 'https://www.aafp.org/practice-operations/billing-and-coding/annual-wellness-visits' }
const AMA_EM = { label: 'AMA: CPT Evaluation and Management (E/M) guidelines', url: 'https://www.ama-assn.org/practice-management/cpt/cpt-evaluation-and-management' }
const CMS_MPPR25 = { label: 'CMS transmittal R14071OTN: payment for E/M with modifier 25 on the same day as a 0-day global procedure', url: 'https://www.cms.gov/files/document/r14071otn.pdf' }

const CMS_POS = { label: 'CMS: Place of Service code set', url: 'https://www.cms.gov/medicare/coding-billing/place-of-service-codes/code-sets' }
const CMS_TELE = { label: 'CMS MLN901705: Telehealth and remote patient monitoring', url: 'https://www.cms.gov/files/document/mln901705-telehealth-remote-monitoring.pdf' }
const HHS_TELE = { label: 'HHS: Billing and coding Medicare fee-for-service telehealth claims', url: 'https://telehealth.hhs.gov/providers/billing-and-reimbursement/billing-and-coding-medicare-fee-for-service-claims' }
const CMS_CH26 = { label: 'CMS: Medicare Claims Processing Manual, Chapter 26 (completing the CMS-1500)', url: 'https://www.cms.gov/regulations-and-guidance/guidance/manuals/downloads/clm104c26.pdf' }

export const cptCodeSources: Record<string, { label: string; url: string }[]> = {
  g2211: [CMS_PFS27, AMA_PFS27, AAFP_B1, AAFP_G2211, CMS_PFS26],
  '90791': [CMS_A57520, CMS_NCCI_MCD],
  'g0438-g0439-annual-wellness-visit': [CMS_AWV, CMS_SDOH, AAFP_AWV, CMS_PFS27],
  '99213-vs-99214-vs-99215': [AMA_EM, CMS_PFS27, CMS_MPPR25, AMA_PFS27],
  'place-of-service-codes': [CMS_POS, CMS_CH26, CMS_TELE, HHS_TELE],
}

export const cptGuides: CptGuide[] = [
  {
    slug: 'g2211',
    code: 'G2211',
    name: 'Complexity add-on for longitudinal care (replaced by B1/B2 in 2027)',
    h1: 'G2211 Add-On Code: Billing Rules and the 2027 Switch to Modifiers B1 and B2',
    definition:
      'G2211 is a Medicare HCPCS add-on code billed with an office or outpatient E/M visit (99202–99215) when the practitioner is the continuing focal point for a patient\'s care or treats a single serious or complex condition over time; for dates of service on or after January 1, 2027, Medicare retires G2211 and pays the same care through modifier B1 (or B2 for eligible ACO clinicians) on the E/M code itself.',
    seoTitle: 'G2211 in 2027: Replaced by Modifiers B1 and B2',
    seoDescription: 'G2211 add-on code explained: who can bill it, the modifier 25 rule, and the January 1, 2027 switch to modifiers B1 (16%) and B2 (32%).',
    alert: {
      title: 'Change on January 1, 2027',
      text: 'The CY 2027 Medicare Physician Fee Schedule final rule retires G2211. Bill G2211 for dates of service through December 31, 2026. From January 1, 2027, append modifier B1 (paid as a 16% add-on to the E/M) or, for clinicians in a Shared Savings Program ACO or LEAD Model ACO, modifier B2 (32%). The circumstances for use do not change.',
    },
    glance: [
      { label: 'Code type', value: 'HCPCS Level II add-on (Medicare)' },
      { label: 'Billed with', value: 'Office/outpatient E/M 99202–99215; home or residence visits from 2026' },
      { label: 'Not paid with', value: 'E/M billed with modifier 25, except with AWV, vaccines or Part B preventive services' },
      { label: 'From 1 Jan 2027', value: 'Replaced by modifier B1 (16%) or B2 (32%, ACO clinicians)' },
    ],
    sections: [
      {
        id: 'what',
        heading: 'What G2211 pays for',
        paragraphs: [
          'Medicare created G2211 in 2024 to pay for the extra work of longitudinal care that the base E/M codes do not capture: being the practitioner a patient relies on for ongoing care, or managing one serious or complex condition over time. It is not about how complicated a single visit was. A routine visit can qualify when the relationship is ongoing, and a complicated visit does not qualify when the relationship is one-off.',
          'Typical users are primary care, internal medicine and family medicine practices, and specialists who manage a condition long term, such as an endocrinologist treating diabetes, a rheumatologist treating rheumatoid arthritis or an oncologist during treatment. A specialist who sees a patient once for a time-limited problem should not bill it.',
        ],
      },
      {
        id: 'rules',
        heading: 'G2211 billing rules (dates of service through December 31, 2026)',
        bullets: [
          'Report one unit of G2211 on the same claim as the office/outpatient E/M visit (99202–99215). For CY 2026 Medicare also pays it with home or residence E/M visits (99341–99350).',
          'Document the longitudinal relationship: that you are the continuing focal point for all needed services, or that you provide ongoing care for a single serious or complex condition.',
          'G2211 is not paid when the E/M is billed with modifier 25, except when the same-day service is an Annual Wellness Visit, a vaccine administration or another Medicare Part B preventive service.',
          'Normal Part B cost sharing applies to G2211, so tell patients it may appear on their statement.',
          'Many commercial and Medicaid plans do not recognize G2211. Check each payer before you add it to your charge rules.',
        ],
      },
      {
        id: 'b1-b2',
        heading: 'What changes in 2027: modifiers B1 and B2',
        paragraphs: [
          'In the CY 2027 physician fee schedule final rule, CMS deletes G2211 and its flat payment and replaces it with two modifiers that pay a percentage of the base E/M. According to CMS and the AMA, modifier B1 is reported under the same circumstances as G2211 is today; only the claim format and the payment method change.',
        ],
        table: {
          caption: 'G2211 vs. modifiers B1 and B2',
          head: ['', 'G2211 (through 2026)', 'Modifier B1 (2027)', 'Modifier B2 (2027)'],
          rows: [
            ['How it is billed', 'Separate add-on line', 'Modifier on the E/M line', 'Modifier on the E/M line'],
            ['Payment', 'Flat add-on amount', '16% added to the E/M payment', '32% added to the E/M payment'],
            ['Who uses it', 'Any eligible practitioner', 'Most eligible practitioners', 'Clinicians in a Shared Savings Program ACO or LEAD Model ACO'],
            ['When to use it', 'Longitudinal care relationship', 'Same as G2211', 'Same as G2211'],
            ['With modifier 25', 'Not paid, except AWV, vaccines, Part B preventive', 'Same restriction', 'Same restriction'],
          ],
        },
      },
      {
        id: 'transition',
        heading: 'How to handle the transition',
        bullets: [
          'Use the date of service, not the date you send the claim: a December 2026 visit billed in January still uses G2211.',
          'Update your EHR and practice management charge rules so G2211 stops on December 31, 2026 and B1 or B2 starts on January 1, 2027.',
          'Confirm with your ACO whether its clinicians qualify for B2; everyone else uses B1.',
          'Watch early 2027 remittances: a G2211 line on a 2027 date of service, or B1/B2 on an E/M with modifier 25 and no preventive service, will be denied.',
          'Ask commercial and Medicare Advantage plans whether they will follow Medicare and accept B1/B2.',
        ],
      },
    ],
    example: {
      title: 'Example: the same visit in 2026 and 2027',
      text: 'A family physician sees an established Medicare patient for ongoing management of hypertension and diabetes and is the patient\'s main source of care. On December 18, 2026 the claim shows 99214 and G2211. For the same kind of visit on January 14, 2027 the claim shows 99214-B1 on one line. If the practice\'s clinicians are in a Shared Savings Program ACO, the line is 99214-B2.',
    },
    denials: [
      { slug: 'co-4', why: 'B1/B2 used on a code or with a modifier combination the payer does not allow' },
      { slug: 'co-97', why: 'Add-on treated as included in another service, for example with modifier 25 and no preventive service' },
      { slug: 'co-96', why: 'Payer does not cover G2211 or the new modifiers' },
      { slug: 'co-16', why: 'Claim lacks the information needed to price the add-on' },
    ],
    links: [
      { label: '99213 vs 99214 vs 99215: choosing the E/M level', path: '/cpt-codes/99213-vs-99214-vs-99215' },
      { label: 'Annual Wellness Visit (G0438/G0439)', path: '/cpt-codes/g0438-g0439-annual-wellness-visit' },
      { label: 'Modifier 25 in medical billing', path: '/blog/modifier-25-in-medical-billing' },
      { label: 'CPT 2027 code changes', path: '/blog/annual-cpt-code-updates-how-practices-should-prepare' },
      { label: 'Internal medicine billing', path: '/specialties/internal-medicine' },
    ],
    faqs: [
      { question: 'What is G2211?', answer: 'G2211 is a Medicare add-on code reported with an office or outpatient E/M visit to pay for the extra work of longitudinal care: being the continuing focal point for a patient\'s care, or providing ongoing care for a single serious or complex condition.' },
      { question: 'Is G2211 going away in 2027?', answer: 'Yes. The CY 2027 Medicare Physician Fee Schedule final rule retires G2211 for dates of service on or after January 1, 2027. The same care is billed by appending modifier B1, or B2 for eligible ACO clinicians, to the E/M code.' },
      { question: 'What is the difference between modifier B1 and B2?', answer: 'Both replace G2211 and are used under the same circumstances. B1 adds 16% to the E/M payment and is used by most practitioners. B2 adds 32% and is limited to clinicians participating in a Medicare Shared Savings Program ACO or a LEAD Model ACO.' },
      { question: 'Can G2211 be billed with modifier 25?', answer: 'Generally no. Medicare does not pay G2211 when the E/M is billed with modifier 25, except when the same-day service is an Annual Wellness Visit, a vaccine administration or another Part B preventive service. CMS keeps the same rule for B1 and B2 in 2027.' },
      { question: 'Can specialists bill G2211?', answer: 'Yes, when they provide ongoing care for a single serious or complex condition, such as a rheumatologist managing rheumatoid arthritis. A one-time or time-limited consultation does not qualify.' },
      { question: 'Do commercial insurers pay G2211?', answer: 'Some do and many do not. G2211 is a Medicare code, and commercial and Medicaid plans set their own policies. Check each payer before billing it or the 2027 modifiers.' },
    ],
  },
  {
    slug: '90791',
    code: '90791',
    name: 'Psychiatric diagnostic evaluation',
    h1: 'CPT 90791: Psychiatric Diagnostic Evaluation Billing Guide',
    definition:
      'CPT 90791 is the code for a psychiatric diagnostic evaluation without medical services: an integrated biopsychosocial assessment, including history, mental status and recommendations, used by psychiatrists, psychologists, licensed counselors, social workers and other qualified clinicians to start or re-evaluate behavioral health care; 90792 is the same evaluation with medical services by a clinician who can prescribe.',
    seoTitle: 'CPT 90791: Psychiatric Diagnostic Evaluation Rules',
    seoDescription: 'CPT 90791 billing guide: who can bill it, 90791 vs 90792, same-day rules with psychotherapy and E/M, units, frequency limits, add-on 90785 and denials.',
    glance: [
      { label: 'Code set', value: 'CPT (psychiatry section)' },
      { label: 'Time-based?', value: 'No: one unit per day' },
      { label: 'Not same day with', value: 'Psychotherapy codes or E/M by the same clinician' },
      { label: 'Add-on allowed', value: '90785 interactive complexity' },
    ],
    sections: [
      {
        id: 'what',
        heading: 'What 90791 includes',
        paragraphs: [
          'A 90791 evaluation is the intake assessment that sets the diagnosis and treatment plan. It usually covers the reason for referral, history of the present problem, psychiatric, medical, family and social history, a mental status examination, a diagnosis and recommendations. Information from family members or other sources can be part of it.',
          'The diagnosis set at the evaluation drives every later claim, so code it to the highest specificity. See our ICD-10 guides for [depression](/blog/what-is-the-icd-10-code-for-depression), [anxiety](/blog/what-is-the-icd-10-code-for-anxiety) and [ADHD](/blog/what-is-the-icd-10-code-for-adhd).',
        ],
      },
      {
        id: 'vs-90792',
        heading: '90791 vs 90792',
        table: {
          caption: 'Choosing between 90791 and 90792',
          head: ['', '90791', '90792'],
          rows: [
            ['Medical services', 'Not included', 'Included (physical exam elements, medication review, prescribing, ordering labs)'],
            ['Who usually bills it', 'Psychologists, LCSWs, licensed counselors, marriage and family therapists, psychiatrists, NPs, PAs', 'Psychiatrists and other clinicians licensed to provide medical services, such as psychiatric NPs and PAs'],
            ['Same-day psychotherapy or E/M', 'Not reported together by the same clinician', 'Not reported together by the same clinician'],
          ],
        },
      },
      {
        id: 'rules',
        heading: '90791 billing rules',
        bullets: [
          'Report one unit per day, however long the evaluation takes. 90791 is not a time-based code.',
          'Do not report 90791 with psychotherapy codes (90832–90838, 90846, 90847, 90853) or crisis codes (90839, 90840) for the same patient on the same day by the same clinician. NCCI treats the evaluation as including the continuing assessment done in psychotherapy.',
          'Do not report 90791 or 90792 with an E/M code (such as 99202–99215) on the same day by the same clinician.',
          'An evaluation spread over more than one day can be billed on each day when the record shows why an extended evaluation was medically necessary.',
          'Add 90785 for interactive complexity when communication factors, such as a third party who interferes or a caregiver with conflicting views, make the evaluation harder. Interpreter or translation services alone do not qualify.',
          'Payers set their own frequency limits; many allow one evaluation per patient per clinician unless there is a new episode of care or a significant change in condition. Check each payer, and request authorization when the plan requires it.',
          'A video evaluation follows the payer\'s telehealth rules: see [modifier 95](/modifiers/modifier-95) for the modifier and place of service.',
        ],
      },
      {
        id: 'documentation',
        heading: 'Documentation checklist',
        bullets: [
          'Reason for referral and presenting problem',
          'Psychiatric, medical, substance use, family and social history',
          'Mental status examination',
          'Risk assessment (for example suicide or violence risk) when relevant',
          'Diagnosis with ICD-10-CM codes and the clinical reasoning',
          'Treatment recommendations and plan, including referrals',
          'For 90792, the medical services performed, such as medication review or orders',
        ],
      },
    ],
    example: {
      title: 'Example: intake, then therapy',
      text: 'A licensed professional counselor sees a new patient on Monday for a full intake assessment and bills 90791 with the diagnosis F33.1. The first therapy session is on Thursday and is billed 90834. If the counselor had done a short assessment and 45 minutes of therapy on the same Monday, only one of the two codes could be billed for that day.',
    },
    denials: [
      { slug: 'co-97', why: '90791 and a psychotherapy or E/M code billed on the same day by the same clinician' },
      { slug: 'co-119', why: 'Payer frequency limit for diagnostic evaluations reached' },
      { slug: 'co-b7', why: 'Clinician not credentialed with the payer for this service or date' },
      { slug: 'co-197', why: 'Plan requires prior authorization for the evaluation' },
      { slug: 'co-11', why: 'Diagnosis does not support the evaluation under the payer\'s policy' },
    ],
    links: [
      { label: 'Mental health and behavioral health billing', path: '/specialties/mental-health-counseling' },
      { label: 'Psychiatry billing services', path: '/specialties/psychiatry' },
      { label: 'Modifier 95 for telehealth', path: '/modifiers/modifier-95' },
      { label: 'What is authorization in medical billing', path: '/blog/what-is-authorization-in-medical-billing' },
    ],
    faqs: [
      { question: 'What is CPT code 90791?', answer: 'CPT 90791 is a psychiatric diagnostic evaluation without medical services. It is the intake assessment that covers history, mental status, diagnosis and treatment recommendations.' },
      { question: 'Who can bill 90791?', answer: 'Qualified behavioral health clinicians within their state scope of practice, including psychiatrists, psychologists, licensed clinical social workers, licensed counselors, marriage and family therapists, nurse practitioners and physician assistants. Payer credentialing rules also apply.' },
      { question: 'Can 90791 and 90837 be billed on the same day?', answer: 'Not by the same clinician for the same patient. NCCI edits bundle psychotherapy codes such as 90837 into the diagnostic evaluation on the same date. Bill the evaluation and start therapy on a later date, or bill only one code for that day.' },
      { question: 'How often can 90791 be billed?', answer: 'There is no single national limit. Many payers allow one evaluation per clinician per episode of care, with another when the condition changes significantly or the patient starts with a new clinician. Check each payer\'s policy.' },
      { question: 'Is 90791 time-based?', answer: 'No. Report one unit for the day whether the evaluation takes 45 minutes or two hours. If it is spread over separate days for a documented reason, each day can be reported.' },
      { question: 'What is the difference between 90791 and 90792?', answer: '90792 includes medical services, such as medication review, a focused physical exam or prescribing, and is used by clinicians licensed to provide them. 90791 does not include medical services.' },
    ],
  },
  {
    slug: 'g0438-g0439-annual-wellness-visit',
    code: 'G0438 / G0439',
    name: 'Medicare Annual Wellness Visit (AWV)',
    h1: 'Annual Wellness Visit CPT Codes G0438 and G0439: Billing Guide',
    definition:
      'The Medicare Annual Wellness Visit is billed with HCPCS G0438 for the first AWV (once per lifetime) and G0439 for each later AWV (once a year, after at least 11 full months have passed since the month of the last one); it is a prevention planning visit built around a health risk assessment, not a physical exam, and Medicare waives the coinsurance and deductible.',
    seoTitle: 'AWV Codes G0438 & G0439: Medicare Billing Guide',
    seoDescription: 'Annual Wellness Visit codes G0438 and G0439: eligibility, the 11-month rule, required elements, G0136 SDOH, billing with an E/M and 2027 notes.',
    glance: [
      { label: 'Initial AWV', value: 'G0438, once per lifetime' },
      { label: 'Subsequent AWV', value: 'G0439, yearly (11 full months after the last)' },
      { label: 'Patient cost', value: 'No coinsurance or deductible (assignment accepted)' },
      { label: 'Not the same as', value: 'IPPE "Welcome to Medicare" visit (G0402)' },
    ],
    sections: [
      {
        id: 'eligibility',
        heading: 'Who is eligible',
        bullets: [
          'The patient has had Medicare Part B for more than 12 months.',
          'The patient has not had an Initial Preventive Physical Examination (IPPE, G0402) or an AWV in the past 12 months.',
          'G0438 is billed once in the patient\'s lifetime. Every later AWV is G0439.',
          'For G0439, at least 11 full months must have passed after the month of the last AWV. A visit on March 3, 2026 means the next AWV can be billed from March 1, 2027.',
          'Check eligibility before scheduling: another practice may already have billed an AWV this year, which leads to a frequency denial.',
        ],
      },
      {
        id: 'elements',
        heading: 'Required elements',
        paragraphs: ['CMS lists these elements for the first AWV. Later AWVs update them rather than repeat them all from scratch.'],
        table: {
          caption: 'AWV elements (G0438 initial; G0439 updates)',
          head: ['Element', 'What to document'],
          rows: [
            ['Health risk assessment', 'Completed by the patient, with or without help, before or during the visit'],
            ['Medical and family history', 'Medical events, surgeries, medications and supplements, family history'],
            ['Current providers and suppliers', 'List of the patient\'s other providers and suppliers'],
            ['Measurements', 'Height, weight, BMI (or waist circumference), blood pressure and other routine measurements'],
            ['Cognitive function', 'Detection of any cognitive impairment by direct observation and concerns raised'],
            ['Depression risk', 'Review of potential risk factors for depression'],
            ['Functional ability and safety', 'Review of function and safety, such as fall risk and home safety'],
            ['Screening schedule', 'Written schedule for the next 5–10 years based on recommendations and the patient\'s risk'],
            ['Risk factors and conditions', 'List with the interventions recommended or under way'],
            ['Personalized health advice', 'Advice and referrals, such as fall prevention, nutrition, physical activity, tobacco cessation'],
            ['Opioid and substance use', 'Review of current opioid prescriptions and screening for substance use disorder'],
            ['Advance care planning', 'Optional, at the patient\'s choice'],
            ['SDOH risk assessment', 'Optional element, billed with G0136 when a standardized tool is used'],
          ],
        },
      },
      {
        id: 'billing',
        heading: 'Billing rules and add-ons',
        bullets: [
          'The AWV can be performed by a physician, PA, NP or clinical nurse specialist, or by a medical professional such as a health educator or registered dietitian, or a team, under the direct supervision of a physician.',
          'Advance care planning (99497, and 99498 for each additional 30 minutes) done at the AWV is billed with modifier 33, and Medicare waives the patient\'s cost sharing for it.',
          'If the patient raises a significant, separate problem, bill the problem-oriented E/M (for example 99213) with modifier 25. Normal cost sharing applies to the E/M, so tell the patient.',
          'An AWV is not a head-to-toe physical. Medicare does not cover routine physicals, so do not bill a preventive medicine code (99381–99397) to Medicare and expect payment.',
          'Medicare Advantage plans cover the AWV too but can have their own forms, frequency counting and incentives; check the plan\'s rules.',
        ],
      },
      {
        id: '2027',
        heading: 'What to know for 2027',
        paragraphs: [
          'Our review of the CY 2027 physician fee schedule final rule found no change to the AWV codes or their required elements. Two 2027 changes still touch AWV days. First, the G2211 add-on is replaced by [modifier B1 or B2](/cpt-codes/g2211), and Medicare keeps the exception that lets it be paid on an E/M with modifier 25 when the same-day service is an AWV. Second, the new 2027 payment reduction for an E/M with modifier 25 applies when the visit is on the same day as a 0-day global procedure, not to an AWV.',
        ],
      },
    ],
    example: {
      title: 'Example: AWV with a same-day problem',
      text: 'A patient comes in for her yearly AWV (G0439). During the visit she reports new knee pain, and the physician evaluates it and orders an X-ray. The claim shows G0439 and 99213-25 with the knee pain diagnosis. She talks through her advance directive for 20 minutes, so 99497-33 is added. She owes cost sharing only for the 99213.',
    },
    denials: [
      { slug: 'co-119', why: 'AWV frequency met: billed within 11 full months of the last AWV, possibly by another practice' },
      { slug: 'co-151', why: 'Service count exceeds what the payer allows for the period' },
      { slug: 'co-97', why: 'Same-day E/M bundled because modifier 25 or a separate problem was not documented' },
      { slug: 'co-96', why: 'Routine physical or preventive medicine code billed to Medicare' },
      { slug: 'co-204', why: 'Service not covered under the patient\'s plan benefits' },
    ],
    links: [
      { label: 'G2211 and modifiers B1/B2', path: '/cpt-codes/g2211' },
      { label: '99213 vs 99214 vs 99215', path: '/cpt-codes/99213-vs-99214-vs-99215' },
      { label: 'Modifier 25 in medical billing', path: '/blog/modifier-25-in-medical-billing' },
      { label: 'Internal medicine billing', path: '/specialties/internal-medicine' },
      { label: 'Revenue cycle management services', path: '/revenue-cycle-management-services' },
    ],
    faqs: [
      { question: 'What is the difference between G0438 and G0439?', answer: 'G0438 is the first Annual Wellness Visit and can be billed once in a patient\'s lifetime. G0439 is every AWV after that, billed once a year.' },
      { question: 'How often can G0439 be billed?', answer: 'Once a year, when at least 11 full months have passed after the month of the patient\'s last AWV.' },
      { question: 'Is the Annual Wellness Visit a physical exam?', answer: 'No. The AWV is a prevention planning visit based on a health risk assessment. It includes routine measurements such as weight and blood pressure, but not a full physical exam.' },
      { question: 'Can I bill an E/M with an Annual Wellness Visit?', answer: 'Yes, when you address a significant, separately identifiable problem. Bill the E/M with modifier 25 and document the problem separately. The patient owes normal cost sharing for the E/M.' },
      { question: 'Does the patient pay for the AWV?', answer: 'No. Medicare waives the coinsurance and deductible for the AWV when the provider accepts assignment. Advance care planning billed with modifier 33 at the AWV is also free to the patient.' },
      { question: 'What is G0136?', answer: 'G0136 is the code for a standardized social determinants of health risk assessment. It is an optional element of the AWV and can be billed with it.' },
    ],
  },
  {
    slug: '99213-vs-99214-vs-99215',
    code: '99213 vs 99214 vs 99215',
    name: 'Office visit E/M levels for established patients',
    h1: '99213 vs 99214 vs 99215: How to Choose the E/M Level',
    definition:
      'Codes 99213, 99214 and 99215 are office or outpatient visits for established patients, chosen either by medical decision making (low, moderate or high) or by the practitioner\'s total time on the date of the visit (at least 20, 30 or 40 minutes); history and exam are documented as medically appropriate but no longer set the level.',
    seoTitle: '99213 vs 99214 vs 99215: MDM Table & Time Rules',
    seoDescription: 'How to choose 99213, 99214 or 99215: the MDM table, time thresholds, new patient codes, prolonged services and 2027 Medicare changes (B1/B2, modifier 25).',
    glance: [
      { label: '99213', value: 'Low MDM or 20+ minutes' },
      { label: '99214', value: 'Moderate MDM or 30+ minutes' },
      { label: '99215', value: 'High MDM or 40+ minutes' },
      { label: 'MDM rule', value: '2 of 3 elements: problems, data, risk' },
    ],
    sections: [
      {
        id: 'time',
        heading: 'E/M levels by time',
        paragraphs: [
          'Time counts the practitioner\'s total time on the date of the encounter, face to face and not: preparing, reviewing records and tests, examining, counseling, ordering, documenting and coordinating care. It does not include time spent by clinical staff, time on a different day, or time spent on separately reported services.',
        ],
        table: {
          caption: 'Office/outpatient E/M minimum times',
          head: ['Established patient', 'Time (met or exceeded)', 'New patient', 'Time (met or exceeded)'],
          rows: [
            ['99212', '10 minutes', '99202', '15 minutes'],
            ['99213', '20 minutes', '99203', '30 minutes'],
            ['99214', '30 minutes', '99204', '45 minutes'],
            ['99215', '40 minutes', '99205', '60 minutes'],
          ],
        },
      },
      {
        id: 'mdm',
        heading: 'E/M levels by medical decision making (MDM table)',
        paragraphs: ['MDM has three elements. Two of the three must meet or exceed the level you bill.'],
        table: {
          caption: 'MDM levels for 99213, 99214 and 99215 (summary)',
          head: ['Element', '99213: Low', '99214: Moderate', '99215: High'],
          rows: [
            ['Problems addressed', '2+ self-limited or minor problems; or 1 stable chronic illness; or 1 acute, uncomplicated illness or injury', '1+ chronic illness with exacerbation, progression or treatment side effects; or 2+ stable chronic illnesses; or 1 undiagnosed new problem with uncertain prognosis; or 1 acute illness with systemic symptoms; or 1 acute complicated injury', '1+ chronic illness with severe exacerbation or progression; or 1 acute or chronic illness or injury that poses a threat to life or bodily function'],
            ['Data reviewed and analyzed', '1 of 2 categories: any 2 of reviewing external notes, reviewing each unique test result, ordering each unique test; or assessment requiring an independent historian', '1 of 3 categories: any 3 of the items in the first category (independent historian counts as one); or independent interpretation of a test; or discussion of management with an external physician or other qualified professional', '2 of the 3 categories listed for moderate'],
            ['Risk of patient management', 'Low risk, for example over-the-counter drugs or minor procedures without risk factors', 'Moderate risk, for example prescription drug management, decision about minor surgery with risk factors or elective major surgery without risk factors, or diagnosis or treatment significantly limited by social determinants of health', 'High risk, for example drug therapy requiring intensive monitoring for toxicity, decision about elective major surgery with risk factors or emergency major surgery, decision about hospitalization, or decision not to resuscitate or to de-escalate care because of poor prognosis'],
          ],
        },
      },
      {
        id: 'prolonged',
        heading: 'When the visit runs longer than 99215',
        bullets: [
          'CPT uses add-on 99417 for each full 15 minutes beyond the time for 99205 or 99215, when the level is chosen by time.',
          'Medicare does not pay 99417. It uses HCPCS G2212 and counts the extra time from a later starting point, so check the Medicare rule before adding prolonged time.',
          'Prolonged services can only be added to the highest level (99205 or 99215) chosen by time.',
        ],
      },
      {
        id: '2027',
        heading: 'Medicare changes for 2027',
        bullets: [
          'G2211 is retired. For longitudinal care, append [modifier B1 or B2](/cpt-codes/g2211) to 99202–99215 instead of billing a separate add-on line.',
          'When an office/outpatient E/M is billed with modifier 25 on the same day as a procedure with a 0-day global period, by the same physician or a physician of the same specialty in the same group, Medicare pays the higher-valued service at 100% and the other at 80%. Procedures with 10- or 90-day global periods are not included.',
          'The level selection rules (MDM or time) do not change. A test you bill separately, such as an EKG you interpret and report, still cannot also be counted as data for the visit.',
          'The AMA is asking Congress to delay the modifier 25 reduction; until a delay is enacted, plan for it from January 1, 2027.',
        ],
      },
      {
        id: 'mistakes',
        heading: 'Common E/M level mistakes',
        bullets: [
          'Choosing the level by note length or by how many body systems were examined. Since 2021 neither sets the level.',
          'Counting time spent on another day, or time by nurses and medical assistants.',
          'Counting a test as data when you also bill its interpretation.',
          'Calling every chronic condition "addressed" when it is only listed in the note. A problem counts when it is evaluated or treated at the visit.',
          'Cloned notes that look the same visit after visit, which payers flag in audits.',
          'Billing 99215 for most visits without high-complexity problems or high risk documented.',
        ],
      },
    ],
    example: {
      title: 'Example: 99213 or 99214?',
      text: 'An established patient with type 2 diabetes and hypertension, both stable, comes for follow-up. The physician reviews A1c and lipid results, adjusts the metformin dose and refills the blood pressure medicine. Problems: two stable chronic illnesses (moderate). Risk: prescription drug management (moderate). Data: two test results reviewed (low). Two of three elements are moderate, so the visit supports 99214, even though the physician spent 22 minutes in total. By time alone it would be 99213; bill the higher level that the documentation supports.',
    },
    denials: [
      { slug: 'co-150', why: 'Documentation does not support the level billed (downcoding or audit)' },
      { slug: 'co-97', why: 'Same-day E/M bundled into a procedure without modifier 25 or a separate problem' },
      { slug: 'co-4', why: 'Modifier 25, B1 or B2 missing or used incorrectly' },
      { slug: 'co-11', why: 'Diagnosis does not support the visit' },
    ],
    links: [
      { label: 'G2211 and modifiers B1/B2', path: '/cpt-codes/g2211' },
      { label: 'Modifier 25 in medical billing', path: '/blog/modifier-25-in-medical-billing' },
      { label: 'Modifier 57: decision for surgery', path: '/modifiers/modifier-57' },
      { label: 'Medical coding services', path: '/medical-coding-services' },
      { label: 'Internal medicine billing', path: '/specialties/internal-medicine' },
    ],
    faqs: [
      { question: 'What is the difference between 99213 and 99214?', answer: '99213 is an established patient visit with low medical decision making or at least 20 minutes of total time on the date. 99214 needs moderate medical decision making or at least 30 minutes.' },
      { question: 'What qualifies a visit for 99214?', answer: 'Two of three MDM elements at the moderate level, for example two stable chronic illnesses plus prescription drug management, or a total time of at least 30 minutes on the date of the visit.' },
      { question: 'What makes a visit a 99215?', answer: 'High medical decision making, such as a chronic illness with severe exacerbation or a problem that threatens life or bodily function plus high-risk management, or at least 40 minutes of total time on the date of the visit.' },
      { question: 'Can I choose the E/M level by time or MDM?', answer: 'Yes. For office and outpatient visits you can use whichever one supports the higher level, as long as the documentation supports it.' },
      { question: 'Does the exam still count toward the E/M level?', answer: 'No. Since 2021, history and exam are documented as medically appropriate, but they do not determine the level for office and outpatient visits.' },
      { question: 'What changes for E/M visits in 2027?', answer: 'For Medicare, G2211 is replaced by modifiers B1 and B2 on the E/M code, and an E/M billed with modifier 25 on the same day as a 0-day global procedure is paid at a reduced rate when it is the lower-valued service. The MDM and time rules stay the same.' },
    ],
  },
  {
    slug: 'place-of-service-codes',
    code: 'POS 11, 22, 02, 10',
    name: 'Place of service (POS) codes',
    h1: 'Place of Service Codes: POS 11, POS 22, POS 02 vs 10 and the Full Common List',
    definition:
      'A place of service (POS) code is the two-digit code in box 24B of the CMS-1500 (or the 837P claim) that tells the payer where a service was performed, such as 11 for an office, 22 for an on-campus hospital outpatient department or 10 for telehealth in the patient\'s home; it decides whether Medicare pays the physician the higher non-facility rate or the lower facility rate, so the wrong POS means a wrong payment.',
    seoTitle: 'Place of Service Codes: POS 11, 22, 02 vs 10 List',
    seoDescription: 'Place of service codes explained: POS 11 vs 22 vs 19, telehealth POS 02 vs 10, facility vs non-facility rates, the common POS list and the denials a wrong POS causes.',
    glance: [
      { label: 'Where it goes', value: 'Box 24B of the CMS-1500 / 837P, one per line' },
      { label: 'Maintained by', value: 'CMS (used by all payers)' },
      { label: 'Affects', value: 'Facility vs non-facility payment rate' },
      { label: 'Telehealth', value: 'POS 02 (not at home) or POS 10 (at home)' },
    ],
    sections: [
      {
        id: 'why',
        heading: 'Why the place of service code matters',
        paragraphs: [
          'The Medicare physician fee schedule has two prices for many services. The non-facility rate applies when the practice bears the cost of staff, space and supplies, such as in its own office (POS 11). The facility rate is lower and applies when a hospital, surgery center or nursing facility bears those costs and bills for them separately, such as an on-campus hospital outpatient department (POS 22).',
          'Because of that difference, payers and auditors watch POS closely. Billing POS 11 for a visit in a hospital-owned clinic overstates the payment, and an incorrect POS is a common audit finding. Use the code for where the patient actually received the service, not where the practice is based or where the claim is prepared.',
        ],
      },
      {
        id: 'list',
        heading: 'Common place of service codes',
        paragraphs: ['These are the POS codes medical practices use most. The full list is on the CMS Place of Service code set page.'],
        table: {
          caption: 'Common POS codes and the Medicare physician rate',
          head: ['POS', 'Place', 'Physician rate (Medicare)'],
          rows: [
            ['02', 'Telehealth provided other than in the patient\'s home', 'Facility'],
            ['03', 'School', 'Non-facility'],
            ['10', 'Telehealth provided in the patient\'s home', 'Non-facility'],
            ['11', 'Office', 'Non-facility'],
            ['12', 'Home (patient\'s private residence)', 'Non-facility'],
            ['13', 'Assisted living facility', 'Non-facility'],
            ['17', 'Walk-in retail health clinic', 'Non-facility'],
            ['19', 'Off-campus outpatient hospital', 'Facility'],
            ['20', 'Urgent care facility', 'Non-facility'],
            ['21', 'Inpatient hospital', 'Facility'],
            ['22', 'On-campus outpatient hospital', 'Facility'],
            ['23', 'Emergency room, hospital', 'Facility'],
            ['24', 'Ambulatory surgical center', 'Facility'],
            ['31', 'Skilled nursing facility', 'Facility'],
            ['32', 'Nursing facility', 'Non-facility'],
            ['34', 'Hospice', 'Facility'],
            ['49', 'Independent clinic', 'Non-facility'],
            ['50', 'Federally qualified health center', 'Non-facility'],
            ['51', 'Inpatient psychiatric facility', 'Facility'],
            ['53', 'Community mental health center', 'Facility'],
            ['72', 'Rural health clinic', 'Non-facility'],
            ['81', 'Independent laboratory', 'Non-facility'],
            ['99', 'Other place of service not listed', 'Non-facility'],
          ],
        },
      },
      {
        id: 'pos-11-22-19',
        heading: 'POS 11 vs POS 22 vs POS 19',
        bullets: [
          'POS 11 (office): a location the practice runs itself, other than a hospital or other facility, where it routinely sees patients. Physician services are paid at the non-facility rate and there is no separate facility fee.',
          'POS 22 (on-campus outpatient hospital): a department on the hospital\'s main campus, generally within 250 yards of the main buildings, that treats patients who are not admitted. The physician bills POS 22 at the facility rate and the hospital bills its own facility fee on the UB-04.',
          'POS 19 (off-campus outpatient hospital): a hospital outpatient department that is not on the main campus, such as a hospital-owned clinic across town. Same split billing as POS 22, at the facility rate.',
          'A practice bought by a hospital and turned into a provider-based department must switch from POS 11 to POS 19 or 22 from the date it becomes provider-based. Ask the hospital for the department\'s status in writing.',
          'Observation is outpatient care: a physician\'s visit to a patient in observation is POS 22 (or 19), not POS 21, even when the patient is in a hospital bed.',
        ],
      },
      {
        id: 'telehealth',
        heading: 'Telehealth: POS 02 vs POS 10',
        paragraphs: [
          'For telehealth, the POS describes where the patient is, not where the practitioner is. Medicare pays POS 02 at the facility rate and POS 10 at the non-facility rate. CMS tells practitioners to pair POS 02 or 10 with the right telehealth modifier: [modifier 95](/modifiers/modifier-95) for audio and video, or modifier 93 for audio only when audio-only is allowed. Congress has extended Medicare\'s flexibility to treat patients at home by telehealth; check the current end date before you rely on it.',
          'Commercial and Medicaid plans differ. Some want POS 02 or 10, some want the in-person POS with modifier 95, and some pay telehealth at the same rate as in person. Check each plan\'s telehealth policy.',
        ],
        table: {
          caption: 'Choosing a telehealth POS',
          head: ['Patient location', 'POS', 'Medicare rate', 'Modifier'],
          rows: [
            ['At home (or another place they live)', '10', 'Non-facility', '95 (video) or 93 (audio only)'],
            ['Not at home, for example a clinic or facility', '02', 'Facility', '95 (video) or 93 (audio only)'],
          ],
        },
      },
      {
        id: 'rules',
        heading: 'Rules for choosing the right POS',
        bullets: [
          'Report the setting where the patient received the service. For an in-person service, that is also where the practitioner was.',
          'Use one POS per claim line. Lines on the same claim can have different POS codes when services happened in different settings.',
          'When a patient is a registered hospital inpatient, services by outside practitioners are POS 21, even if the service is done in a different department of the hospital.',
          'When a patient in a Part A skilled nursing stay is seen, use POS 31; consolidated billing rules decide which services the facility bills.',
          'Home visits are POS 12; visits in an assisted living facility are POS 13 and in a group home POS 14, not POS 12.',
          'The facility address in box 32 of the CMS-1500 should match the POS: a POS 11 claim with a hospital address in box 32 is a red flag.',
        ],
      },
    ],
    example: {
      title: 'Example: same visit, three settings',
      text: 'A cardiologist sees an established patient for 99214. In the practice\'s own office the claim shows POS 11 and Medicare pays the non-facility rate. In a hospital-owned clinic on the main campus the claim shows POS 22, Medicare pays the lower facility rate, and the hospital bills its own clinic visit charge. By video with the patient at home, the claim shows POS 10 with modifier 95, paid at the non-facility rate.',
    },
    denials: [
      { slug: 'co-5', why: 'The procedure code is not allowed, or is inconsistent, with the place of service billed' },
      { slug: 'co-58', why: 'Service considered rendered in an inappropriate or invalid place of service' },
      { slug: 'co-4', why: 'Telehealth modifier missing or wrong for POS 02 or 10' },
      { slug: 'co-96', why: 'Plan does not cover the service in that setting, for example by telehealth' },
    ],
    links: [
      { label: 'Modifier 95 for telehealth', path: '/modifiers/modifier-95' },
      { label: 'CMS-1500 claim form box by box', path: '/blog/cms-1500-claim-form-box-by-box-guide' },
      { label: 'Rendering vs referring provider', path: '/blog/rendering-vs-referring-provider' },
      { label: '99213 vs 99214 vs 99215', path: '/cpt-codes/99213-vs-99214-vs-99215' },
      { label: 'Urgent care billing', path: '/specialties/urgent-care' },
    ],
    faqs: [
      { question: 'What is place of service code 11?', answer: 'POS 11 means office: a location the practice runs, other than a hospital or other facility, where it routinely examines and treats patients. Medicare pays physician services billed with POS 11 at the non-facility rate.' },
      { question: 'What is place of service 22?', answer: 'POS 22 is an on-campus outpatient hospital department: part of the hospital\'s main campus that treats patients who are not admitted. The physician bills at the facility rate and the hospital bills its own facility fee.' },
      { question: 'What is the difference between POS 19 and POS 22?', answer: 'Both are hospital outpatient departments. POS 22 is on the hospital\'s main campus and POS 19 is off campus. Both are paid at the facility rate for physician services.' },
      { question: 'What is the difference between POS 02 and POS 10?', answer: 'Both are telehealth. POS 10 is used when the patient is at home and is paid at the non-facility rate by Medicare. POS 02 is used when the patient is somewhere other than home and is paid at the facility rate.' },
      { question: 'Is observation POS 21 or 22?', answer: 'Observation is an outpatient status, so a physician visit to a patient in observation is billed with POS 22 (or 19 for an off-campus department), not POS 21.' },
      { question: 'Where does the POS code go on the claim?', answer: 'In box 24B of the CMS-1500, or the matching field of the 837P electronic claim, on each service line.' },
    ],
  },
]
