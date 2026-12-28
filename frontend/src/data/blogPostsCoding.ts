// Coding-modifier articles from the content backlog (12-hour monitor runs).
// Rules described are the published CPT descriptor and CMS/NCCI policy; payer-specific
// payment reductions vary and are described generally, with no invented figures.
import type { BlogPost } from './blogPosts'

const AMA_CPT = { label: 'AMA: CPT (Current Procedural Terminology)', url: 'https://www.ama-assn.org/practice-management/cpt' }
const CMS_NCCI = { label: 'CMS: National Correct Coding Initiative (NCCI) edits', url: 'https://www.cms.gov/medicare/coding-billing/national-correct-coding-initiative-ncci-edits' }
const CMS_CLM12 = { label: 'CMS: Medicare Claims Processing Manual, Chapter 12 (Physicians/Nonphysician Practitioners)', url: 'https://www.cms.gov/regulations-and-guidance/guidance/manuals/downloads/clm104c12.pdf' }
const CMS_X_MODS = { label: 'CMS Transmittal 1422 (CR 8863): Specific modifiers for distinct procedural services (X{EPSU})', url: 'https://www.cms.gov/Regulations-and-Guidance/Guidance/Transmittals/downloads/R1422OTN.pdf' }
const CFR_424_44 = { label: 'eCFR: 42 CFR 424.44, Time limits for filing claims (Medicare)', url: 'https://www.ecfr.gov/current/title-42/chapter-IV/subchapter-B/part-424/subpart-C/section-424.44' }
const CFR_447_45 = { label: 'eCFR: 42 CFR 447.45, Timely claims payment (Medicaid)', url: 'https://www.ecfr.gov/current/title-42/chapter-IV/subchapter-C/part-447/subpart-A/section-447.45' }
const CMS_CLM01 = { label: 'CMS: Medicare Claims Processing Manual, Chapter 1 (General Billing Requirements)', url: 'https://www.cms.gov/regulations-and-guidance/guidance/manuals/downloads/clm104c01.pdf' }
const NUCC_1500 = { label: 'NUCC: 1500 Health Insurance Claim Form reference instruction manual', url: 'https://www.nucc.org/index.php/1500-claim-form-mainmenu-35' }
const CMS_CLM26 = { label: 'CMS: Medicare Claims Processing Manual, Chapter 26 (Completing and Processing Form CMS-1500)', url: 'https://www.cms.gov/regulations-and-guidance/guidance/manuals/downloads/clm104c26.pdf' }
const X12_835 = { label: 'X12: 835 Health Care Claim Payment/Advice', url: 'https://x12.org/products/transaction-sets' }
const X12_RARC = { label: 'X12: Remittance Advice Remark Codes (RARC)', url: 'https://x12.org/codes/remittance-advice-remark-codes' }
const CMS_MREP = { label: 'CMS: Medicare Remit Easy Print (MREP)', url: 'https://www.cms.gov/data-research/cms-information-technology/access-cms-data-application/medicare-remit-easy-print' }
const X12_CARC = { label: 'X12: Claim Adjustment Reason Codes (CARC)', url: 'https://x12.org/codes/claim-adjustment-reason-codes' }

export const codingPosts: BlogPost[] = [
  {
    slug: 'modifier-25-in-medical-billing',
    category: 'Coding',
    datePublished: '2026-11-28',
    dateModified: '2026-12-28',
    title: 'Modifier 25 in Medical Billing: When It Applies and Why It Gets Denied',
    seoTitle: 'Modifier 25 in Medical Billing: When to Use It, Denials',
    seoDescription:
      'Modifier 25 explained: when an E/M visit is separately billable on the same day as a procedure, documentation rules, and how to fix CO-4 and CO-97 denials.',
    excerpt:
      'When an E/M visit on the same day as a procedure can be billed with modifier 25, what the note must show, and how to fix the denials it causes.',
    intro: [
      'Short answer: modifier 25 is added to an evaluation and management (E/M) code to show that the provider performed a significant, separately identifiable E/M service on the same day as a procedure or other service. It tells the payer the visit went beyond the usual work that is already included in the procedure, so both can be paid.',
      'Modifier 25 is one of the most used and most audited modifiers. Used correctly, it gets a practice paid for real work. Used on every visit with a procedure, it leads to denials, payment recoupments and audit risk. This guide explains when it applies, what the documentation must show, and how to fix the denials it causes.',
    ],
    sections: [
      {
        heading: 'What modifier 25 means',
        paragraphs: [
          'The CPT descriptor is: "Significant, separately identifiable evaluation and management service by the same physician or other qualified health care professional on the same day of the procedure or other service." Three parts of that sentence matter on every claim:',
        ],
        bullets: [
          'Significant: the E/M is more than the brief assessment that comes with any procedure, such as checking the site and confirming consent.',
          'Separately identifiable: the record shows E/M work that stands on its own, distinct from the procedure note.',
          'Same provider, same day: modifier 25 applies when the same physician or qualified health care professional (or the same group and specialty, under Medicare rules) performs the E/M and the procedure on the same date.',
        ],
      },
      {
        heading: 'Why payers bundle the E/M into the procedure',
        paragraphs: [
          'Every procedure includes some evaluation work. Under Medicare global surgery rules, minor procedures (0 or 10 global days) and endoscopies include the routine evaluation done right before the procedure, including the decision to perform it. Payer claim edits, such as the NCCI procedure-to-procedure edits CMS publishes, therefore bundle an E/M billed on the same day as many procedures. Without modifier 25, the E/M is denied as included in the procedure.',
          'Modifier 25 is the signal that the E/M was not part of that included work. It does not guarantee payment: the documentation still has to support a separate service if the claim is reviewed.',
        ],
      },
      {
        heading: 'When to use modifier 25',
        bullets: [
          'A patient is seen for one problem and the provider also performs a minor procedure for another, for example, a visit to manage diabetes and hypertension during which a suspicious skin lesion is biopsied.',
          'A patient comes in with a new complaint and the provider performs a full evaluation (history, exam, medical decision making) beyond what is needed to decide on the procedure, then performs a minor procedure the same day.',
          'A preventive visit and a problem-oriented visit happen at the same encounter: bill the preventive code and add modifier 25 to the problem-oriented E/M (99202 to 99215) when the problem needed significant extra work.',
          'An E/M is performed on the same day as another service that payer edits bundle with E/M, such as some injections or immunization administration, and the E/M was significant and separate from that service.',
        ],
      },
      {
        heading: 'When not to use modifier 25',
        bullets: [
          'On a procedure code. Modifier 25 belongs only on E/M codes. Putting it on a procedure code is a common cause of CO-4 denials.',
          'When the visit was only to decide on, or perform, a scheduled minor procedure. A patient who returns for a planned injection has no separate E/M.',
          'When the decision for major surgery (90 global days) is made the day before or the day of surgery. That E/M uses modifier 57 (decision for surgery), not 25.',
          'For a separate, non-E/M procedure that is bundled with another procedure. That situation calls for modifier 59 or an X modifier (XE, XS, XP, XU), never modifier 25.',
          'Automatically on every E/M billed with a procedure. Payers watch modifier 25 rates by provider, and a rate far above peers is a common audit trigger.',
        ],
      },
      {
        heading: 'Modifier 25 payment changes for Medicare in 2027',
        paragraphs: [
          'Starting January 1, 2027, Medicare reduces payment when an office or outpatient E/M visit (99202 to 99215) is billed with modifier 25 on the same day as a procedure with a 0-day global period, performed by the same physician or a physician of the same specialty in the same group. The higher-valued service is paid at 100% and the other at 80%. Procedures with 10- or 90-day global periods, and E/M visits outside the office/outpatient code family, are not included.',
          'The longitudinal care add-on also changes: [G2211 is replaced by modifiers B1 and B2](/cpt-codes/g2211), which are still not paid on an E/M with modifier 25 unless the same-day service is an Annual Wellness Visit, a vaccine administration or another Part B preventive service. The rules for when modifier 25 applies do not change. See [choosing 99213, 99214 or 99215](/cpt-codes/99213-vs-99214-vs-99215) for the E/M level itself.',
        ],
      },
      {
        heading: 'Does the diagnosis have to be different?',
        paragraphs: [
          'No. CPT states that the E/M service may be prompted by the same symptom or condition for which the procedure was provided, so different diagnosis codes are not required. What is required is E/M work that goes beyond the procedure\'s included pre- and post-procedure care.',
          'In practice, a separate diagnosis on the E/M line makes the separate service easier to see and to defend, and some commercial payers apply their own, stricter policies. Check the payer\'s modifier policy, and do not add a diagnosis that was not addressed just to support the modifier.',
        ],
      },
      {
        heading: 'What the documentation must show',
        bullets: [
          'A clear reason for the E/M: the complaint, problem or condition evaluated beyond the procedure.',
          'The E/M work itself: the relevant history and exam and, under current E/M guidelines, the medical decision making or total time that supports the level billed.',
          'A procedure note that is separate from, or clearly distinguishable within, the visit note.',
          'Time spent on the procedure must not be counted toward a time-based E/M level.',
          'A level of E/M that is supported by the separate work only, not by the work of the procedure.',
        ],
      },
      {
        heading: 'Denials related to modifier 25',
        paragraphs: [
          'Modifier 25 problems show up on the remittance under a handful of claim adjustment reason codes:',
        ],
        bullets: [
          'CO-97: the E/M is included in the payment for the procedure. Usually means modifier 25 was missing, or the payer did not accept it for that code pair.',
          'CO-4: the procedure code is inconsistent with the modifier used, or a required modifier is missing. Often modifier 25 was placed on the procedure instead of the E/M.',
          'CO-16 with a remark code: information needed to process the claim, such as a required modifier, is missing or invalid.',
          'CO-50 or a medical record review denial: the payer reviewed the note and did not find a separately identifiable service.',
        ],
      },
      {
        heading: 'How to fix a modifier 25 denial',
        bullets: [
          'Read the CARC and RARC on the remittance to see whether the payer bundled the E/M, rejected the modifier placement or questioned the documentation.',
          'Review the note: is there E/M work beyond the procedure\'s included evaluation? If not, the denial is correct and the E/M should be written off, not rebilled.',
          'If the modifier was missing or on the wrong line, send a corrected claim (frequency code 7) with modifier 25 on the E/M line only.',
          'If the modifier was correct and the payer still bundled the E/M, appeal with the visit note, the procedure note and a short summary of the separate problem addressed.',
          'Fix the cause: update charge capture rules, train providers on what makes an E/M separate, and review modifier 25 use by provider every quarter.',
        ],
      },
      {
        heading: 'Example',
        paragraphs: [
          'Illustrative example, not a specific client case: an established patient comes in for follow-up of hypertension and type 2 diabetes. The provider reviews home readings and lab results, adjusts medication and orders new labs. During the exam the patient asks about a growing lesion on the arm, and the provider performs a shave removal the same day. The claim lists 99214-25 (supported by the chronic-condition management, with the lesion work excluded) and the removal code. If the patient had come in only for the lesion removal, there would be no separate E/M to bill.',
        ],
      },
    ],
    faqs: [
      { question: 'What is modifier 25 in medical billing?', answer: 'Modifier 25 is a CPT modifier added to an E/M code to show that a significant, separately identifiable E/M service was performed by the same provider on the same day as a procedure or other service, so the visit can be paid in addition to the procedure.' },
      { question: 'Does modifier 25 go on the E/M code or the procedure code?', answer: 'Modifier 25 goes on the E/M code only, never on the procedure code. Placing it on the procedure is a common cause of CO-4 denials.' },
      { question: 'Do I need a different diagnosis to use modifier 25?', answer: 'No. CPT allows the E/M to be prompted by the same symptom or condition as the procedure. The note must still show E/M work beyond the procedure\'s included evaluation, and some payers apply stricter policies.' },
      { question: 'What is the difference between modifier 25 and modifier 57?', answer: 'Modifier 25 is used when a separate E/M is performed on the same day as a minor procedure or other service. Modifier 57 is used on an E/M that resulted in the decision to perform major surgery (90 global days) on the day of or the day before the surgery.' },
      { question: 'What is the difference between modifier 25 and modifier 59?', answer: 'Modifier 25 applies only to E/M codes. Modifier 59 and the X modifiers (XE, XS, XP, XU) apply to procedures and other non-E/M services to show they were distinct from another procedure on the same day. Modifier 59 should never be used on an E/M code.' },
      { question: 'Can modifier 25 be used with a preventive visit?', answer: 'Yes. When a problem-oriented E/M is significant and separately identifiable from a preventive visit at the same encounter, bill both and add modifier 25 to the problem-oriented E/M code.' },
    ],
    closing: [
      'Modifier 25 is a documentation question more than a coding question. When the note shows a separate, significant service, the modifier gets that work paid. When it does not, the modifier only adds denial and audit risk.',
      'Alpha Medi Assist coders review modifier use before claims go out and work CO-97 and CO-4 denials back to the cause, so the same error does not repeat.',
    ],
    related: [
      { label: 'G2211 and the 2027 modifiers B1 and B2', path: '/cpt-codes/g2211' },
      { label: '99213 vs 99214 vs 99215: choosing the E/M level', path: '/cpt-codes/99213-vs-99214-vs-99215' },
      { label: 'All medical billing modifier guides', path: '/modifiers' },
      { label: 'Modifier 57: decision for surgery', path: '/modifiers/modifier-57' },
      { label: 'Modifier 24: unrelated E/M in the global period', path: '/modifiers/modifier-24' },
      { label: 'Modifier 26 vs TC: professional and technical components', path: '/blog/modifier-26-and-tc-professional-vs-technical-component' },
      { label: 'Modifier 59 vs. XE, XS, XP and XU', path: '/blog/modifier-59-vs-x-modifiers' },
      { label: 'CO-97: payment included in another service', path: '/denial-codes/co-97' },
      { label: 'CO-4: procedure code inconsistent with modifier', path: '/denial-codes/co-4' },
      { label: 'CO-16: claim lacks information', path: '/denial-codes/co-16' },
      { label: 'Medical coding services', path: '/medical-coding-services' },
      { label: 'Denial management services', path: '/denial-management-services' },
      { label: 'Denial codes: meanings and fixes', path: '/denial-codes' },
    ],
    references: [AMA_CPT, CMS_CLM12, CMS_NCCI, X12_CARC],
  },
  {
    slug: 'modifier-59-vs-x-modifiers',
    category: 'Coding',
    datePublished: '2026-11-28',
    title: 'Modifier 59 vs. XE, XS, XP and XU: When to Use Each and How to Avoid Denials',
    seoTitle: 'Modifier 59 vs. XE, XS, XP, XU: When to Use Each',
    seoDescription:
      'Modifier 59 and the X modifiers (XE, XS, XP, XU) explained: what each means, when NCCI edits allow them, examples, and how to fix CO-97 and CO-4 denials.',
    excerpt:
      'What modifier 59 and the four X modifiers mean, when an NCCI edit can be bypassed, which one to pick, and how to fix the denials they cause.',
    intro: [
      'Short answer: modifier 59 (distinct procedural service) tells the payer that two procedures that are normally bundled were truly separate on this date of service. The X modifiers, XE, XS, XP and XU, are more specific versions of modifier 59 that CMS introduced on January 1, 2015. Each one says why the service was separate: a separate encounter, a separate structure, a separate practitioner, or an unusual non-overlapping service.',
      'Modifier 59 is one of the most frequently used, and most frequently misused, modifiers in medical billing. Used correctly, it gets real, separate work paid. Used to push a bundled code through, it leads to denials, recoupments and audits. This guide explains each modifier, how they work with NCCI edits, and how to choose between them.',
    ],
    sections: [
      {
        heading: 'What modifier 59 means',
        paragraphs: [
          'Modifier 59 identifies a procedure or service, other than an E/M service, that is not normally reported together with another service on the same day but is appropriate under the circumstances. The CPT definition lists the situations that make a service distinct:',
        ],
        bullets: [
          'A different session or patient encounter.',
          'A different procedure or surgery.',
          'A different site or organ system.',
          'A separate incision or excision.',
          'A separate lesion.',
          'A separate injury (or area of injury in extensive injuries) not ordinarily encountered or performed on the same day by the same individual.',
        ],
      },
      {
        heading: 'The four X modifiers',
        paragraphs: [
          'CMS created the X{EPSU} modifiers because modifier 59 was too broad. Each one describes one specific reason a service was distinct:',
        ],
        bullets: [
          'XE (separate encounter): the service was distinct because it occurred during a separate encounter on the same date.',
          'XS (separate structure): the service was distinct because it was performed on a separate organ or structure.',
          'XP (separate practitioner): the service was distinct because it was performed by a different practitioner.',
          'XU (unusual non-overlapping service): the service was distinct because it does not overlap the usual components of the main service.',
        ],
      },
      {
        heading: 'Modifier 59 or an X modifier: which one to use',
        bullets: [
          'Use the X modifier that describes the situation when the payer accepts X modifiers. CMS describes the X modifiers as more selective versions of 59 and states that 59 should not be used when a more descriptive modifier is available.',
          'Use an X modifier instead of 59, not together with it. Reporting 59 and an X modifier on the same line is redundant.',
          'Medicare accepts either 59 or the matching X modifier on most NCCI edits. Some Medicare contractors and commercial payers require an X modifier for specific code pairs, and some commercial payers do not recognize X modifiers at all. Check each payer\'s modifier policy.',
          'Use a more specific modifier when one exists: anatomic modifiers (RT, LT, F1 to FA, TA to T9, E1 to E4, LC, LD, RC and others) for different sides, digits or vessels, and modifier 91 for repeat clinical lab tests. These are preferred over 59 and the X modifiers.',
        ],
      },
      {
        heading: 'How modifier 59 works with NCCI edits',
        paragraphs: [
          'NCCI procedure-to-procedure (PTP) edits list pairs of codes that should not normally be billed together for the same patient on the same day by the same provider. Each pair has a column 1 code (usually the more comprehensive service) and a column 2 code. When both are billed, the column 2 code is denied unless an allowed modifier shows the services were separate. The modifier goes on the column 2 code.',
          'Every PTP edit has a modifier indicator:',
        ],
        bullets: [
          'Indicator 1: a modifier such as 59 or an X modifier may bypass the edit when the documentation supports it.',
          'Indicator 0: no modifier bypasses the edit. The column 2 code is never separately payable with the column 1 code on the same day. Adding 59 is incorrect.',
          'Indicator 9: the edit no longer applies (it was deleted).',
        ],
      },
      {
        heading: 'When not to use modifier 59',
        bullets: [
          'On an E/M code. A separately identifiable E/M on the same day as a procedure uses modifier 25, never 59.',
          'When the NCCI edit has a modifier indicator of 0.',
          'When the services were performed at the same session, on the same site, through the same incision, and the documentation does not show they were distinct.',
          'Only because a claim was denied CO-97. A bundling denial is not by itself evidence that the services were separate.',
          'When a more specific modifier describes the situation, such as RT/LT, a digit or eyelid modifier, or modifier 91.',
        ],
      },
      {
        heading: 'Examples',
        paragraphs: [
          'Illustrative examples, not specific client cases:',
        ],
        bullets: [
          'XS: a provider biopsies a lesion on the back and, in the same session, removes a separate lesion on the arm. The two codes form a PTP pair, but they were performed on separate structures. The column 2 code is reported with XS, and the note describes each lesion and its site.',
          'XE: a patient has a procedure in the morning and returns in the afternoon with a new problem that needs a procedure that normally bundles with the first. The second service is reported with XE, and the record shows two separate encounters with their times.',
          'Modifier 59 in physical therapy: two therapy codes that form a PTP edit are performed in separate, distinct time intervals by the same therapist. Where the payer allows it, modifier 59 (or XU, if the payer requires an X modifier) goes on the column 2 code, and the note shows the separate intervals.',
        ],
      },
      {
        heading: 'Denials related to modifier 59 and the X modifiers',
        bullets: [
          'CO-97: the column 2 service is included in the payment for the column 1 service. Usually means a needed modifier was missing, or the edit does not allow a modifier.',
          'CO-4: the procedure code is inconsistent with the modifier used, or a required modifier is missing. For example, an X modifier sent to a payer that does not accept it, or 59 sent where the payer requires an X modifier.',
          'CO-236: the procedure or modifier combination is not compatible with another procedure or modifier on the same date of service, under NCCI or payer rules.',
          'Medical record review denials: the payer reviewed the record and did not find a separate encounter, structure, practitioner or non-overlapping service.',
        ],
      },
      {
        heading: 'How to fix a modifier 59 or X modifier denial',
        bullets: [
          'Find the code pair in the current quarter\'s NCCI PTP table (or the payer\'s own edit list) and check the modifier indicator.',
          'If the indicator is 0, the denial is correct. Do not rebill with a modifier.',
          'If the indicator is 1 and the record shows a distinct service, send a corrected claim with the right modifier on the column 2 code. Pick the X modifier that matches the situation if the payer accepts X modifiers.',
          'If the payer denied a correctly modified line, appeal with the procedure notes that show the separate session, site, incision, lesion or practitioner.',
          'Fix the cause: add scrubber rules for each payer\'s modifier policy, and train providers to document the site, time and reason that make each service distinct.',
        ],
      },
    ],
    faqs: [
      { question: 'What is modifier 59 in medical billing?', answer: 'Modifier 59 (distinct procedural service) shows that a procedure normally bundled with another procedure on the same day was distinct, for example because it was done at a different session, on a different site or through a separate incision. It is never used on E/M codes.' },
      { question: 'What do the XE, XS, XP and XU modifiers mean?', answer: 'XE means a separate encounter, XS a separate organ or structure, XP a separate practitioner, and XU an unusual non-overlapping service. They are more specific subsets of modifier 59 that CMS introduced on January 1, 2015.' },
      { question: 'Should I use modifier 59 or an X modifier?', answer: 'Use the X modifier that describes the situation when the payer accepts X modifiers, because CMS says 59 should not be used when a more descriptive modifier is available. Use one or the other on a line, not both, and follow each payer\'s policy.' },
      { question: 'Does modifier 59 go on the column 1 or column 2 code?', answer: 'The modifier goes on the column 2 code of the NCCI procedure-to-procedure edit, which is the code that would otherwise be denied as bundled.' },
      { question: 'Can modifier 59 bypass every NCCI edit?', answer: 'No. Only edits with a modifier indicator of 1 can be bypassed with a modifier. When the indicator is 0, the two codes are never separately payable on the same day, with or without a modifier.' },
      { question: 'What is the difference between modifier 25 and modifier 59?', answer: 'Modifier 25 is used only on E/M codes to show a significant, separately identifiable visit on the same day as a procedure. Modifier 59 and the X modifiers are used on procedures and other non-E/M services.' },
    ],
    closing: [
      'Modifier 59 and the X modifiers are a way to report real, separate work, not a way to get around bundling edits. Check the edit, check the documentation, and pick the most specific modifier the payer accepts.',
      'Alpha Medi Assist coders check NCCI edits and payer modifier policies before claims go out, and work CO-97 and CO-4 denials back to the cause.',
    ],
    related: [
      { label: 'All medical billing modifier guides', path: '/modifiers' },
      { label: 'Modifier XU: unusual non-overlapping service', path: '/modifiers/modifier-xu' },
      { label: 'Modifier 51: multiple procedures', path: '/modifiers/modifier-51' },
      { label: 'Modifier 26 vs TC: professional and technical components', path: '/blog/modifier-26-and-tc-professional-vs-technical-component' },
      { label: 'Modifier 25 in medical billing', path: '/blog/modifier-25-in-medical-billing' },
      { label: 'CO-97: payment included in another service', path: '/denial-codes/co-97' },
      { label: 'CO-4: procedure code inconsistent with modifier', path: '/denial-codes/co-4' },
      { label: 'Medical coding services', path: '/medical-coding-services' },
      { label: 'Denial management services', path: '/denial-management-services' },
      { label: 'Denial codes: meanings and fixes', path: '/denial-codes' },
    ],
    references: [AMA_CPT, CMS_NCCI, CMS_X_MODS, X12_CARC],
  },
  {
    slug: 'timely-filing-limits-in-medical-billing',
    category: 'Claims & A/R',
    datePublished: '2026-11-29',
    title: 'Timely Filing Limits in Medical Billing: Medicare, Medicaid and Commercial Payers',
    seoTitle: 'Timely Filing Limits: Medicare, Medicaid, Commercial',
    seoDescription:
      'Timely filing limits explained: Medicare\'s 12-month rule and its exceptions, Medicaid and commercial deadlines, proof of timely filing, and CO-29 denials.',
    excerpt:
      'How long you have to file a claim with Medicare, Medicaid and commercial payers, what counts as proof of timely filing, and how to handle CO-29 denials.',
    intro: [
      'Short answer: a timely filing limit is the deadline a payer sets for receiving a claim, counted from the date of service. Medicare requires claims to be filed no later than 12 months (one calendar year) after the date of service. Federal rules require state Medicaid programs to have providers submit claims within 12 months of the date of service, and many states set shorter deadlines. Commercial payer limits are set by each plan and provider contract and are often much shorter than a year.',
      'A claim that arrives after the deadline is denied with CO-29 (the time limit for filing has expired), and the practice usually cannot bill the patient for it. This guide explains how each type of payer sets its limit, what counts as proof that a claim was filed on time, and how to keep claims from aging past the deadline.',
    ],
    sections: [
      {
        heading: 'Medicare: 12 months from the date of service',
        paragraphs: [
          'Under 42 CFR 424.44, Medicare Part A and Part B claims must be filed no later than the end of the period that ends one calendar year after the date of service. For institutional claims that span several days, the "through" date on the claim is used as the date of service.',
          'A claim counts as filed when the Medicare Administrative Contractor (MAC) receives it in a processable form. A claim that is rejected as unprocessable (for example, for missing required data) is not considered filed, so the clock keeps running until a clean claim is received.',
        ],
      },
      {
        heading: 'Medicare exceptions to the 12-month limit',
        paragraphs: [
          'The regulation allows the deadline to be extended only in specific situations. In each case the extension generally runs through the last day of the sixth calendar month after the month in which the situation is corrected or the provider is notified:',
        ],
        bullets: [
          'Administrative error: a Medicare contractor or CMS employee caused the late filing, for example through misinformation or a delay.',
          'Retroactive Medicare entitlement: the patient\'s Medicare entitlement was established retroactively to a date more than 12 months before entitlement was determined.',
          'Retroactive Medicare entitlement involving a state Medicaid agency: Medicaid paid first and recovered the payment after the patient was found to have retroactive Medicare entitlement.',
          'Retroactive disenrollment from a Medicare Advantage plan or PACE: the patient was disenrolled retroactively and the plan recovered its payment.',
        ],
      },
      {
        heading: 'Medicaid: 12 months under federal rules, often shorter by state',
        paragraphs: [
          'Under 42 CFR 447.45, a state Medicaid program must require providers to submit all claims no later than 12 months from the date of service. States can, and many do, set shorter deadlines, and some allow longer periods for specific situations such as retroactive eligibility, Medicare crossover claims or claims returned for correction.',
          'Medicaid managed care plans set their own filing limits in their provider contracts, within the state\'s rules. Always check the current provider manual of the state program or plan you bill, because the fee-for-service program and each managed care plan can have different deadlines.',
        ],
      },
      {
        heading: 'Commercial payers and Medicare Advantage',
        paragraphs: [
          'Commercial insurers and Medicare Advantage plans set filing limits in their provider agreements and policies. Limits vary widely by payer, plan and network status, and are often well under a year, so a deadline that works for Medicare can be too late for a commercial plan. Some states also have laws that set a minimum filing period for certain insured plans.',
          'Out-of-network claims may have a different limit than in-network claims, and corrected claims and appeals usually have their own separate deadlines. Keep a payer matrix with each payer\'s initial filing, corrected claim and appeal deadlines, taken from the current contract or provider manual, and review it at least once a year.',
        ],
      },
      {
        heading: 'Secondary claims and coordination of benefits',
        bullets: [
          'Secondary payers often measure their filing limit from the date of the primary payer\'s remittance (EOB or ERA) instead of the date of service. Check each payer\'s policy, because some still count from the date of service.',
          'Medicare crossover claims are sent automatically from Medicare to many supplemental and Medicaid payers. If a crossover does not happen, the secondary claim must be filed manually within that payer\'s limit.',
          'When the wrong payer was billed first, the clock for the correct payer usually keeps running from the date of service. Prompt eligibility checks and coordination of benefits updates are the best protection.',
        ],
      },
      {
        heading: 'What counts as proof of timely filing',
        paragraphs: [
          'If a claim is denied CO-29 but was sent on time, the practice must prove it. Accepted proof varies by payer, but usually includes:',
        ],
        bullets: [
          'Clearinghouse reports showing the payer accepted the claim, such as the 999 and 277CA acknowledgments, with the claim and the date.',
          'A payer acknowledgment, claim number or portal record showing the claim was received.',
          'An earlier remittance or denial from the same payer for the same claim, showing it was on file before the deadline.',
          'For paper claims, a certified mail receipt or similar dated proof of delivery, where the payer accepts it.',
        ],
      },
      {
        heading: 'How to prevent timely filing denials',
        bullets: [
          'Submit claims within a few days of the date of service and track charge lag (days from service to claim) for every provider.',
          'Work clearinghouse rejections daily. A rejected claim was never received, so it does not stop the clock.',
          'Verify eligibility and coordination of benefits before the visit so the claim goes to the right payer first.',
          'Run aging reports by payer and flag any unpaid claim with no payer response at 30 days, well before the shortest filing limit.',
          'Keep and file every clearinghouse acceptance report, so proof of timely filing is ready if needed.',
          'Track corrected-claim and appeal deadlines separately from initial filing deadlines.',
        ],
      },
      {
        heading: 'What to do when a claim is denied for timely filing',
        bullets: [
          'Confirm the date of service and the payer\'s filing limit in the current contract or provider manual.',
          'Look for proof the claim was received on time. If you have it, send a reconsideration or appeal with that proof attached.',
          'Check whether a payer exception applies, such as retroactive eligibility or a payer error.',
          'If the claim was truly late and no exception applies, write it off as a timely filing adjustment. For in-network claims, the contract usually prohibits billing the patient.',
          'Find the cause (charge lag, an unworked rejection, the wrong payer) and fix it so it does not repeat.',
        ],
      },
    ],
    faqs: [
      { question: 'What is the timely filing limit for Medicare?', answer: 'Medicare claims must be filed no later than 12 months, or one calendar year, after the date of service under 42 CFR 424.44. For institutional claims that span several days, the "through" date is used.' },
      { question: 'Are there exceptions to Medicare\'s timely filing limit?', answer: 'Yes, but only a few: administrative error by Medicare, retroactive Medicare entitlement, retroactive entitlement involving a state Medicaid agency, and retroactive disenrollment from a Medicare Advantage plan or PACE. Each allows a limited extension after the situation is corrected.' },
      { question: 'What is the timely filing limit for Medicaid?', answer: 'Federal rules require state Medicaid programs to have providers submit claims within 12 months of the date of service. Many states and Medicaid managed care plans set shorter limits, so check the current provider manual for the program you bill.' },
      { question: 'What is the timely filing limit for commercial insurance?', answer: 'There is no single limit. Each commercial payer sets its own deadline in the provider contract or policy, often well under a year, and it can differ for in-network, out-of-network and corrected claims.' },
      { question: 'What denial code is used for timely filing?', answer: 'CO-29, "The time limit for filing has expired." It means the payer received the claim after its filing deadline.' },
      { question: 'Does a rejected claim count as filed on time?', answer: 'Usually not. A claim rejected by the clearinghouse or payer as unprocessable was not received as a valid claim, so the filing clock keeps running until a clean claim is accepted.' },
    ],
    closing: [
      'Timely filing denials are almost always preventable. Submit quickly, work rejections every day, keep proof of every accepted claim and track each payer\'s deadline.',
      'Alpha Medi Assist tracks filing deadlines by payer, follows up on unpaid claims long before the limit, and works CO-29 denials with proof of timely filing when the claim went out on time.',
    ],
    related: [
      { label: 'CO-29: time limit for filing has expired', path: '/denial-codes/co-29' },
      { label: 'What is a void claim in medical billing', path: '/blog/what-is-void-claim-in-medical-billing' },
      { label: 'Denial codes: meanings and fixes', path: '/denial-codes' },
      { label: 'Revenue cycle management services', path: '/revenue-cycle-management-services' },
      { label: 'Denial management services', path: '/denial-management-services' },
      { label: 'Medical billing services', path: '/medical-billing-services' },
    ],
    references: [CFR_424_44, CFR_447_45, CMS_CLM01, X12_CARC],
  },
  {
    slug: 'cms-1500-claim-form-box-by-box-guide',
    category: 'Claims & A/R',
    datePublished: '2026-11-29',
    title: 'CMS-1500 Claim Form: Box-by-Box Guide to Filling It Out Correctly',
    seoTitle: 'CMS-1500 Claim Form: Box-by-Box Instructions',
    seoDescription:
      'How to fill out the CMS-1500 claim form box by box: patient and insured items, referring provider, diagnosis codes, service lines, NPIs and common errors.',
    excerpt:
      'What goes in every item of the CMS-1500 (02/12) claim form, from insured ID to billing provider NPI, and the errors that cause rejections and denials.',
    intro: [
      'Short answer: the CMS-1500 is the standard paper claim form for professional services billed by physicians, other practitioners and suppliers. Its 33 numbered items (many with lettered sub-items) identify the patient and insurance, the condition and referring provider, each service line with its codes and charges, and the provider who performed the service and the one being paid. The current version is the 1500 (02/12), maintained by the National Uniform Claim Committee (NUCC).',
      'Most practices submit the electronic equivalent, the ASC X12 837P, but every 837P field maps to a CMS-1500 item, so knowing the form helps you read claims, fix rejections and work denials. This guide walks through each section. Payers can add their own instructions, so always check the payer\'s manual as well.',
    ],
    sections: [
      {
        heading: 'Items 1 to 13: patient and insured information',
        bullets: [
          'Item 1: type of health insurance coverage (Medicare, Medicaid, TRICARE, CHAMPVA, group health plan, FECA black lung or other).',
          'Item 1a: the insured\'s ID number exactly as it appears on the insurance card. A wrong or outdated ID is one of the most common causes of rejections.',
          'Items 2, 3 and 5: patient\'s name, date of birth, sex and address.',
          'Items 4, 6 and 7: insured\'s name, the patient\'s relationship to the insured, and the insured\'s address.',
          'Item 8: reserved for NUCC use.',
          'Items 9, 9a and 9d: other insured\'s name, policy or group number, and plan name, when the patient has secondary coverage (9b and 9c are reserved for NUCC use).',
          'Items 10a to 10c: whether the condition is related to employment, an auto accident (with the state) or another accident. These drive coordination of benefits with workers\' compensation and auto insurers.',
          'Item 10d: claim codes designated by NUCC, when required by the payer.',
          'Items 11 to 11d: the insured\'s policy group or FECA number, date of birth and sex, other claim ID, plan name, and whether there is another health benefit plan.',
          'Item 12: patient\'s or authorized person\'s signature authorizing release of information ("Signature on File" is accepted when a signed form is on file).',
          'Item 13: insured\'s signature authorizing payment of benefits directly to the provider.',
        ],
      },
      {
        heading: 'Items 14 to 23: condition, referring provider and claim details',
        bullets: [
          'Item 14: date of the current illness, injury or pregnancy, with a qualifier (431 for onset of current symptoms or illness, 484 for last menstrual period).',
          'Item 15: another date related to the condition, with its qualifier.',
          'Item 16: dates the patient was unable to work in the current occupation.',
          'Items 17, 17a and 17b: name of the referring, ordering or supervising provider, with a qualifier (DN referring, DK ordering, DQ supervising), and that provider\'s NPI in 17b. Missing or invalid referring provider information is a frequent cause of denials for services that require a referral or order.',
          'Item 18: hospitalization dates related to the current services.',
          'Item 19: additional claim information, as the payer instructs.',
          'Item 20: whether an outside lab performed purchased services, and the charges.',
          'Item 21: the ICD indicator (0 for ICD-10-CM) and up to 12 diagnosis codes, lettered A to L, coded to the highest specificity documented.',
          'Item 22: the resubmission code and original reference number. Use frequency code 7 for a replacement (corrected) claim and 8 to void a claim, with the payer\'s original claim number.',
          'Item 23: the prior authorization or referral number, CLIA number or other number the payer requires.',
        ],
      },
      {
        heading: 'Item 24: the service lines',
        paragraphs: [
          'The form has six service lines. The unshaded part of each line holds the required data; the shaded part holds supplemental information, such as NDC codes for drugs, when a payer asks for it.',
        ],
        bullets: [
          '24A: dates of service (from and to).',
          '24B: place of service code, such as 11 for office or 02 and 10 for telehealth.',
          '24C: emergency indicator, when the payer requires it.',
          '24D: the CPT or HCPCS code and up to four modifiers, such as 25, 59 or 26.',
          '24E: diagnosis pointer: the letters (A to L) from item 21 that apply to this line, primary first. A pointer that links a procedure to a diagnosis the payer does not cover for it causes CO-11 and medical necessity denials.',
          '24F: charges for the line.',
          '24G: days or units.',
          '24H: EPSDT or family planning indicator, mainly for Medicaid.',
          '24I and 24J: the rendering provider\'s ID qualifier and NPI. This is the individual who performed the service.',
        ],
      },
      {
        heading: 'Items 25 to 33: billing and provider information',
        bullets: [
          'Item 25: the federal tax ID (EIN or SSN) of the billing provider.',
          'Item 26: the patient account number from your practice management system, which makes payments easier to post.',
          'Item 27: whether the provider accepts assignment.',
          'Items 28 and 29: total charge and amount paid by the patient or other payers. Item 30 is reserved for NUCC use.',
          'Item 31: signature of the physician or supplier, or a valid signature statement.',
          'Items 32 and 32a: name, address and NPI of the service facility where the services were provided, when it differs from the billing location.',
          'Items 33 and 33a: name, address, phone and NPI of the billing provider: the practice, group or individual being paid. In a group practice this NPI differs from the rendering NPI in 24J.',
        ],
      },
      {
        heading: 'Common CMS-1500 errors that cause rejections and denials',
        bullets: [
          'Insured ID, name or date of birth that does not match the payer\'s records (items 1a, 2, 3).',
          'Missing or invalid referring or ordering provider NPI (items 17 and 17b).',
          'Diagnosis pointers that do not link each service to the diagnosis that supports it (items 21 and 24E).',
          'Modifiers missing or on the wrong line (item 24D), leading to CO-4 or CO-97.',
          'Rendering and billing NPIs swapped or missing (items 24J and 33a).',
          'A corrected claim sent as a new claim, without frequency code 7 and the original claim number in item 22, which often causes CO-18 duplicate denials.',
          'Missing prior authorization number (item 23) for a service that requires one.',
        ],
      },
    ],
    faqs: [
      { question: 'What is the CMS-1500 form used for?', answer: 'The CMS-1500 is the standard claim form for professional services billed by physicians, other practitioners and suppliers. Institutional providers such as hospitals use the UB-04 (CMS-1450) instead. The electronic version of the CMS-1500 is the 837P.' },
      { question: 'What is the current version of the CMS-1500?', answer: 'The current version is the 1500 (02/12), maintained by the National Uniform Claim Committee (NUCC). It supports up to 12 ICD-10 diagnosis codes in item 21.' },
      { question: 'Where does the rendering provider NPI go on the CMS-1500?', answer: 'The rendering provider\'s NPI goes in item 24J of each service line. The billing provider\'s NPI goes in item 33a, and the referring provider\'s NPI goes in item 17b.' },
      { question: 'What goes in box 22 of the CMS-1500?', answer: 'Item 22 holds the resubmission code and the original claim reference number. Use 7 for a replacement (corrected) claim and 8 to void a claim, with the payer\'s original claim number.' },
      { question: 'How many diagnosis codes can a CMS-1500 hold?', answer: 'Item 21 holds up to 12 diagnosis codes, lettered A to L. Each service line points to up to four of them in item 24E.' },
      { question: 'What is the difference between the CMS-1500 and the UB-04?', answer: 'The CMS-1500 is used for professional claims from physicians, practitioners and suppliers. The UB-04 (CMS-1450) is used for institutional claims from hospitals, skilled nursing facilities and other facilities.' },
    ],
    closing: [
      'Most claim rejections trace back to a handful of CMS-1500 items: the insured ID, the NPIs, the diagnosis pointers, the modifiers and the resubmission code. Getting those right on the first submission is the cheapest way to raise your clean claim rate.',
      'Alpha Medi Assist scrubs every claim against payer rules before submission and fixes rejections the same day, so clean claims reach the payer the first time.',
    ],
    related: [
      { label: 'What is a superbill? Checklist and example', path: '/blog/what-is-a-superbill' },
      { label: 'Place of service codes (box 24B): POS 11, 22, 02 vs 10', path: '/cpt-codes/place-of-service-codes' },
      { label: 'Rendering vs. referring provider', path: '/blog/rendering-vs-referring-provider' },
      { label: 'What is a void claim in medical billing', path: '/blog/what-is-void-claim-in-medical-billing' },
      { label: 'Modifier 25 in medical billing', path: '/blog/modifier-25-in-medical-billing' },
      { label: 'CO-16: claim lacks information', path: '/denial-codes/co-16' },
      { label: 'Medical billing services', path: '/medical-billing-services' },
      { label: 'Denial codes: meanings and fixes', path: '/denial-codes' },
    ],
    references: [NUCC_1500, CMS_CLM26, X12_CARC],
  },
  {
    slug: 'era-vs-eob-how-to-read-a-remittance',
    category: 'Claims & A/R',
    datePublished: '2026-11-29',
    title: 'ERA vs. EOB: How to Read a Remittance Advice in Medical Billing',
    seoTitle: 'ERA vs. EOB: How to Read a Remittance Advice',
    seoDescription:
      'ERA vs. EOB explained: what the 835 remittance contains, how to read claim status, group codes, CARCs and RARCs, and how to post payments and denials.',
    excerpt:
      'The difference between an ERA and an EOB, what each part of a remittance means, and how to use it to post payments, spot denials and catch underpayments.',
    intro: [
      'Short answer: an ERA (electronic remittance advice) is the electronic payment explanation a payer sends to a provider in the HIPAA standard X12 835 format. An EOB (explanation of benefits) is a paper or PDF statement explaining how a claim was processed; patients receive EOBs, and many providers still call the paper version of their remittance an EOB. Both show what was billed, what was allowed, what was paid, what the patient owes and why any amount was adjusted.',
      'Reading remittances correctly is the foundation of payment posting, denial management and underpayment recovery. This guide explains every part of a remittance and how to act on it.',
    ],
    sections: [
      {
        heading: 'ERA vs. EOB at a glance',
        bullets: [
          'Format: the ERA is an electronic X12 835 file; the EOB is a paper or PDF document.',
          'Recipient: the ERA goes to the provider (often through a clearinghouse); the patient EOB goes to the patient, and a paper provider remittance goes to the provider.',
          'Posting: ERAs can be auto-posted into a practice management system; paper remittances must be keyed in by hand.',
          'Payment link: an ERA is matched to its electronic funds transfer (EFT) using the trace number, which is the same on both.',
          'Content: both carry the same core data: charges, allowed amount, payment, patient responsibility and adjustment reason codes.',
        ],
      },
      {
        heading: 'What a remittance contains',
        paragraphs: [
          'Whether you read a raw 835, a clearinghouse view or a paper remittance, the same information is organized from the payment down to each service line:',
        ],
        bullets: [
          'Payment information: payer, payee, payment method, check or EFT trace number, payment date and total amount.',
          'Claim level: patient name, your patient account number, the payer\'s claim number (ICN), claim status, total charge, total paid and patient responsibility.',
          'Service line level: date of service, procedure code and modifiers, units, charge, allowed amount and paid amount.',
          'Adjustments: a group code and a Claim Adjustment Reason Code (CARC) with the amount for every difference between charge and payment.',
          'Remark codes: Remittance Advice Remark Codes (RARCs) that add detail to the adjustment.',
          'Provider-level adjustments: amounts not tied to one claim, such as an overpayment recovery taken from this payment or interest the payer added.',
        ],
      },
      {
        heading: 'Claim status codes you will see',
        paragraphs: [
          'Each claim on an 835 carries a status code that tells you how the payer handled it:',
        ],
        bullets: [
          '1: processed as primary.',
          '2: processed as secondary.',
          '3: processed as tertiary.',
          '4: denied.',
          '19: processed as primary and forwarded to an additional payer, such as a Medicare crossover to a supplemental plan.',
          '22: reversal of a previous payment. Look for the matching corrected claim or a recoupment.',
        ],
      },
      {
        heading: 'How to read the adjustments',
        paragraphs: [
          'On every service line, the charge should equal the amount paid plus all adjustments. Each adjustment has a group code that says who is responsible and a CARC that says why:',
        ],
        bullets: [
          'CO (contractual obligation): the provider absorbs the amount and cannot bill the patient. CO-45 is the usual contractual write-off between your charge and the allowed amount.',
          'PR (patient responsibility): the patient owes it. PR-1 is deductible, PR-2 coinsurance and PR-3 copay.',
          'OA (other adjustment): an adjustment that is neither contractual nor patient responsibility, such as OA-23 for the impact of a prior payer\'s payment.',
          'PI (payer-initiated reduction): a reduction the payer made that is not covered by the contract and not billable to the patient.',
          'RARCs, such as N290 (missing or invalid rendering provider identifier), explain what to fix when the CARC alone is too general.',
        ],
      },
      {
        heading: 'Example: reading one service line',
        paragraphs: [
          'Illustrative example, not a specific client case: a line for an established patient office visit shows a charge of $180, an allowed amount of $110, a payment of $80, CO-45 of $70 and PR-2 of $30. Read it as: the contract allows $110, so $70 is written off; the payer paid $80; and the patient owes $30 coinsurance. Check: 80 + 70 + 30 = 180, so the line balances. Before posting, compare the $110 allowed amount with the contracted rate for that code to make sure it is not an underpayment.',
        ],
      },
      {
        heading: 'How to post a remittance correctly',
        bullets: [
          'Match the ERA to the bank deposit using the EFT trace number before posting.',
          'Post at the service-line level, not just the claim total, so denials and underpayments are visible per code.',
          'Post contractual adjustments (CO) as write-offs and transfer patient responsibility (PR) to the patient balance or the secondary payer.',
          'Send every denied line to the denial work queue with its CARC and RARC.',
          'Compare allowed amounts with your fee schedules to catch underpayments.',
          'Post provider-level adjustments, such as recoupments, against the original claims they relate to.',
          'Reconcile the total posted with the total deposit every day.',
        ],
      },
      {
        heading: 'How to start receiving ERAs',
        paragraphs: [
          'ERA and EFT enrollment is done separately with each payer, usually through the payer\'s provider portal or your clearinghouse. Medicare enrollment goes through your Medicare Administrative Contractor. To read Medicare 835 files without a billing system, CMS offers free software: Medicare Remit Easy Print (MREP) for professional claims and PC Print for institutional claims.',
        ],
      },
    ],
    faqs: [
      { question: 'What is the difference between an ERA and an EOB?', answer: 'An ERA is the electronic remittance advice (X12 835 file) a payer sends to a provider. An EOB is a paper or PDF explanation of benefits; patients receive EOBs, and paper provider remittances are often called EOBs too. Both explain charges, payments, adjustments and patient responsibility.' },
      { question: 'What is an 835 file?', answer: 'The 835 is the HIPAA standard electronic transaction for health care claim payment and remittance advice. It carries payment details, claim and line-level payments, adjustment reason codes and remark codes.' },
      { question: 'What does CO-45 mean on a remittance?', answer: 'CO-45 means the charge exceeds the fee schedule or maximum allowable amount. It is the normal contractual adjustment between your charge and the allowed amount, written off by the provider and not billed to the patient.' },
      { question: 'What do PR-1, PR-2 and PR-3 mean?', answer: 'They are patient responsibility adjustments: PR-1 is the deductible amount, PR-2 is coinsurance and PR-3 is the copayment. These amounts are billed to the patient or a secondary payer.' },
      { question: 'What is claim status code 22 on an ERA?', answer: 'Claim status code 22 means a reversal of a previous payment. The payer has taken back an earlier payment, often because the claim was reprocessed or corrected.' },
      { question: 'How do you match an ERA to a payment?', answer: 'Match the trace number on the ERA, which is the check or EFT number, to the trace number on the bank deposit. The amounts should also match.' },
    ],
    closing: [
      'Every remittance tells you exactly what happened to each claim. Read it at the line level, check that it balances, and act on every denial, underpayment and recoupment it shows.',
      'Alpha Medi Assist posts ERAs at the line level, reconciles them with deposits every day, and routes every denial to follow-up by reason code.',
    ],
    related: [
      { label: 'Coinsurance vs copay vs deductible', path: '/blog/coinsurance-vs-copay' },
      { label: 'Advance Beneficiary Notice (ABN) and GA/GZ modifiers', path: '/blog/advance-beneficiary-notice-abn-medicare' },
      { label: 'Medical payment posting services', path: '/medical-payment-posting-services' },
      { label: 'CO-45: charges exceed the fee schedule', path: '/denial-codes/co-45' },
      { label: 'PR-1: deductible amount', path: '/denial-codes/pr-1' },
      { label: 'Reversal vs. recoupment in medical billing', path: '/blog/difference-between-reversal-and-recoupment-in-medical-billing' },
      { label: 'Denial codes: meanings and fixes', path: '/denial-codes' },
      { label: 'Denial management services', path: '/denial-management-services' },
    ],
    references: [X12_835, X12_CARC, X12_RARC, CMS_MREP],
  },
  {
    slug: 'corrected-claim-frequency-code-7',
    category: 'Claims & A/R',
    datePublished: '2026-12-07',
    dateModified: '2026-12-24',
    title: 'Corrected Claim in Medical Billing: When and How to Use Frequency Code 7',
    seoTitle: 'Frequency Code 7 (Resubmission Code 7): Corrected Claims',
    seoDescription:
      'Frequency code 7 (resubmission code 7 in CMS-1500 Box 22) replaces a processed claim. When to use it vs code 8 void or an appeal, and how to avoid CO-18.',
    excerpt:
      'How to submit a corrected claim using claim frequency code 7, where to put the payer ICN/DCN, and when to send a replacement claim instead of a void or appeal.',
    intro: [
      'Short answer: a corrected claim (also called a replacement claim) uses claim frequency code 7 to replace a previously processed claim when the service was still performed, the same payer is responsible, and one or more claim details need fixing. Sending frequency code 7 with the original payer claim number (ICN or DCN) tells the payer to reprocess the claim instead of denying it as a CO-18 duplicate.',
      'Corrected claims fix many front-end and coding denials faster than a formal appeal, including wrong modifiers (CO-4), missing claim fields (CO-16), wrong units (CO-151) or incorrect diagnosis codes (CO-11). This guide explains when to use frequency code 7 instead of code 8 (void) or an appeal, where the fields go on CMS-1500 and 837P, and the mistakes that trigger rejections.',
    ],
    sections: [
      {
        heading: 'Claim frequency codes at a glance',
        paragraphs: [
          'The National Uniform Claim Committee (NUCC) and X12 837 standards use three core claim frequency codes in Box 22 of the CMS-1500 form and CLM05-3 of the 837P transaction:',
        ],
        table: {
          caption: 'Claim frequency codes 1, 7 and 8 compared',
          head: ['Code', 'Meaning', 'When to use it', 'Original claim number (ICN/DCN)'],
          rows: [
            ['1', 'Original claim', 'First-time submission of a claim, or rebilling after a prior claim was voided', 'Leave blank'],
            ['7', 'Replacement of prior claim (corrected claim)', 'The prior claim should still be paid by the same payer, but a CPT, modifier, diagnosis, units, place of service or provider field was wrong', 'Required in Box 22 / REF*F8'],
            ['8', 'Void / cancel of prior claim', 'The whole claim should not have been billed (wrong patient, wrong insurance or service not rendered)', 'Required in Box 22 / REF*F8'],
          ],
        },
      },
      {
        heading: 'Corrected claim vs. void claim vs. appeal',
        paragraphs: [
          'Choosing the wrong path delays payment or triggers duplicate denials:',
        ],
        table: {
          caption: 'Deciding between a corrected claim (code 7), void (code 8) and an appeal',
          head: ['Situation', 'Right action', 'Why'],
          rows: [
            ['Modifier, diagnosis, units, POS or NPI error on a processed claim', 'Corrected claim (frequency code 7)', 'Replaces the processed claim with updated data so the payer adjudicates it cleanly'],
            ['Claim sent to the wrong payer or wrong patient, or service never occurred', 'Void claim (frequency code 8), then bill code 1 if another payer owes', 'Cancels the wrong claim entirely before a new original claim goes out'],
            ['Claim was coded and billed accurately, but denied for medical necessity (CO-50) or review findings (CO-216)', 'Appeal / reconsideration with records', 'A replacement claim with identical data will deny the same way unless payer instructions ask for records on a corrected claim'],
            ['Original claim is still pending in adjudication', 'Wait for final ERA/EOB', 'Resubmitting while pending creates an OA-18/CO-18 duplicate'],
          ],
        },
      },
      {
        heading: 'Where frequency code 7 goes on CMS-1500, 837P and UB-04',
        bullets: [
          'CMS-1500 Item 22 (Resubmission): enter "7" in the left-hand Code box and the payer\'s original claim control number (ICN or DCN from the remittance) in Original Ref. No. on the right.',
          'Electronic 837P: enter "7" in loop 2300, segment CLM05-3 (Claim Frequency Type Code), and enter the payer\'s ICN/DCN in loop 2300, segment REF*F8 (Original Reference Number).',
          'Institutional UB-04 / 837I: the frequency code is the final digit of the 4-digit Type of Bill (for example, changing 0131 original outpatient hospital bill to 0137 replacement), paired with the payer\'s Document Control Number.',
          'Some payers also expect an explanation note in Item 19 (CMS-1500) or NTE segment briefly stating what changed, such as "Added modifier 25 to line 1".',
        ],
      },
      {
        heading: 'How to submit a corrected claim, step by step',
        bullets: [
          'Confirm the original claim is finalized on an ERA or EOB and copy the exact payer claim number (ICN/DCN).',
          'Check the payer\'s corrected-claim deadline and portal rules. Some payers accept electronic 837P frequency code 7 claims, while others require corrected claims through their provider portal.',
          'Include all service lines from the original claim, not only the line you are changing. Because code 7 is a full replacement, sending only one line can cause the payer to take back payments on the lines you left off.',
          'Verify that the rendering provider, billing NPI, dates of service and patient ID match the original claim unless one of those fields is what you are correcting.',
          'Track the replacement claim until the new remittance posts and confirm the prior claim adjustment reconciles cleanly.',
        ],
      },
      {
        heading: 'Illustrative example: fixing a CO-4 modifier denial',
        paragraphs: [
          'Illustrative example, not a specific client case: an outpatient clinic bills a preventive visit and a separate problem-oriented E/M visit on the same day, but leaves off modifier 25. The payer denies the problem visit with CO-4. The biller waits for the ERA, copies the payer ICN, adds modifier 25 to the problem E/M line while keeping all original lines intact, sets frequency code 7 in CLM05-3 with REF*F8 set to the ICN, and transmits the replacement claim. The payer reprocesses the claim and pays the separate E/M visit.',
        ],
      },
      {
        heading: 'Common mistakes that cause CO-18 duplicate denials',
        bullets: [
          'Leaving frequency code set to 1 (original) when fixing a processed claim, which triggers CO-18 / OA-18 duplicate claim.',
          'Omitting or mistyping the original payer ICN/DCN in Box 22 or REF*F8.',
          'Submitting only the corrected line on a multi-line claim, wiping out payment for the other lines.',
          'Sending a corrected claim after the payer\'s timely filing limit without proof of original timely submission (999/277CA).',
          'Sending a corrected claim when the claim was rejected by the clearinghouse before reaching the payer. Clearinghouse rejections are never adjudicated, so fix and send as frequency code 1.',
        ],
      },
    ],
    faqs: [
      { question: 'What is frequency code 7 on a medical claim?', answer: 'Claim frequency code 7 means replacement of a prior claim, commonly called a corrected claim. It tells the payer to replace a previously processed claim with updated information such as a corrected modifier, diagnosis, units or provider NPI.' },
      { question: 'Where do you put frequency code 7 on a CMS-1500 form?', answer: 'Enter 7 in Item 22 under Resubmission Code, and enter the payer\'s original claim number (ICN or DCN from the remittance) in Original Ref. No. next to it.' },
      { question: 'Should I send a corrected claim or a void and rebill?', answer: 'Send a corrected claim (frequency code 7) when the same payer should pay the claim and only details like a modifier, diagnosis or units need fixing. Void (code 8) only when the entire claim should not have been billed to that payer or patient.' },
      { question: 'Do I resubmit all lines on a corrected claim or only the changed line?', answer: 'Include all service lines from the original claim unless the payer explicitly instructs line-level adjustment. A frequency code 7 claim replaces the entire prior claim, so omitting already-paid lines can trigger reversals.' },
      { question: 'Why was my corrected claim denied as a duplicate (CO-18)?', answer: 'Duplicate denials usually happen when the claim went out with frequency code 1 instead of 7, the original payer ICN/DCN was missing or wrong in REF*F8 / Box 22, or the original claim was still pending.' },
      { question: 'Is a corrected claim the same as an appeal?', answer: 'No. A corrected claim fixes billing or coding data on the claim itself using frequency code 7. An appeal asks the payer to reconsider a denial when the original claim data was right and medical records or policy rules support payment.' },
      { question: 'What is resubmission code 7?', answer: 'Resubmission code 7 is the same as claim frequency code 7. On the CMS-1500, Item 22 is labeled “Resubmission Code”: enter 7 for a replacement (corrected) claim, with the payer’s original claim number in the Original Ref. No. field.' },
    ],
    closing: [
      'Using frequency code 7 properly keeps claim corrections fast and prevents unnecessary appeals or CO-18 duplicate cycles.',
      'Alpha Medi Assist reviews denials by CARC and RARC, submits clean replacement claims with exact payer ICNs, and tracks every correction through final posting.',
    ],
    related: [
      { label: 'What is a void claim in medical billing?', path: '/blog/what-is-void-claim-in-medical-billing' },
      { label: 'CMS-1500 claim form box-by-box guide', path: '/blog/cms-1500-claim-form-box-by-box-guide' },
      { label: 'CO-16: missing information or billing error', path: '/denial-codes/co-16' },
      { label: 'CO-18: duplicate claim or service', path: '/denial-codes/co-18' },
      { label: 'Denial management services', path: '/denial-management-services' },
      { label: 'Outsourced medical billing services', path: '/medical-billing-services' },
    ],
    references: [NUCC_1500, CMS_CLM01, CMS_CLM26, X12_CARC],
  },
  {
    slug: 'modifier-26-and-tc-professional-vs-technical-component',
    category: 'Coding',
    datePublished: '2026-12-17',
    dateModified: '2026-12-17',
    title: 'Modifier 26 and Modifier TC: Professional vs. Technical Component Billing',
    seoTitle: 'Modifier 26 and TC: Professional vs. Technical Component',
    seoDescription:
      'When to bill modifier 26 (professional component), modifier TC (technical component) or globally: CMS PC/TC indicators, place of service, and CO-4 fixes.',
    excerpt:
      'How to split diagnostic radiology, cardiology and pathology claims with modifiers 26 and TC, read CMS PC/TC indicators, and avoid global double-billing denials.',
    intro: [
      'Short answer: modifier 26 bills only the professional component (the physician\'s interpretation and written report), while modifier TC bills only the technical component (the equipment, supplies and technologist work). When the same entity owns the equipment, employs the staff and interprets the test, bill the CPT code globally without either modifier.',
      'Split billing errors are one of the top denial and audit risks in radiology, cardiology, neurology and outpatient diagnostic testing. This guide explains when to use modifier 26, modifier TC or global billing, how CMS PC/TC indicators work, how Place of Service affects split claims, and how to fix CO-4 and CO-97 denials.',
    ],
    sections: [
      {
        heading: 'Global vs. modifier 26 vs. modifier TC at a glance',
        paragraphs: [
          'Who owns the equipment and employs the technologist decides which modifier goes on the claim:',
        ],
        table: {
          caption: 'Comparison of global billing, modifier 26 and modifier TC',
          head: ['Billing method', 'What it pays for', 'Who bills it', 'Typical Place of Service'],
          rows: [
            ['Global (no modifier)', 'Both technical and professional work', 'Practice or clinic that owns the equipment and interprets the test', 'POS 11 (office) or freestanding clinic'],
            ['Modifier 26 (Professional component)', 'Physician supervision, interpretation and signed diagnostic report', 'Radiologist, cardiologist or neurologist reading a study on outside/hospital equipment', 'POS 21 (inpatient), POS 22 (outpatient hospital), POS 11 (outside read)'],
            ['Modifier TC (Technical component)', 'Equipment, room overhead, supplies and technologist performing the scan', 'Hospital or Independent Diagnostic Testing Facility (IDTF) providing the equipment', 'Facility / IDTF claim'],
          ],
        },
      },
      {
        heading: 'Understanding CMS Medicare PC/TC indicators',
        paragraphs: [
          'Not every CPT code can be split with modifiers 26 and TC. The Medicare Physician Fee Schedule assigns a Professional Component / Technical Component (PC/TC) indicator to each code:',
        ],
        table: {
          caption: 'Key CMS Medicare Physician Fee Schedule PC/TC indicators',
          head: ['PC/TC indicator', 'Meaning', 'Can you use 26 or TC?'],
          rows: [
            ['0', 'Physician service codes (such as office E/M visits)', 'No: modifiers 26 and TC do not apply'],
            ['1', 'Diagnostic tests with separate professional and technical components', 'Yes: bill 26, TC or globally with no modifier'],
            ['2', 'Professional component only codes (26 work is built into the descriptor)', 'No: do not append modifier 26 or TC'],
            ['3', 'Technical component only codes (TC work is built into the descriptor)', 'No: do not append modifier TC or 26'],
          ],
        },
      },
      {
        heading: 'Place of Service (POS) rules for diagnostic tests',
        bullets: [
          'Hospital inpatient (POS 21) or outpatient (POS 22): the hospital provides the equipment and staff, so the reading physician must bill with modifier 26. Billing globally at POS 21 or 22 triggers rejections or post-payment recoupment.',
          'Physician office (POS 11): if the practice owns the X-ray, ultrasound, ECG or EEG equipment and interprets the test, bill globally with no modifier. If an outside reading specialist interprets an office-acquired study under arrangement, one entity bills TC and the other bills 26.',
          'Purchased diagnostic tests and anti-markup rules: when a practice bills globally for a test performed or interpreted by an outside contractor, check Medicare anti-markup and reference-lab rules before billing.',
        ],
      },
      {
        heading: 'Illustrative example: echocardiogram and chest X-ray split',
        paragraphs: [
          'Illustrative example, not a specific client case: a patient has a transthoracic echocardiogram (CPT 93306) at an outpatient hospital department (POS 22), and an independent cardiologist reads the study and signs the report. The hospital bills 93306-TC for the ultrasound equipment and sonographer, while the cardiologist\'s practice bills 93306-26. If the cardiologist\'s practice accidentally submits 93306 without modifier 26 at POS 22, the claim denies CO-4 (procedure code inconsistent with modifier/POS) or duplicates the hospital\'s technical component.',
        ],
      },
      {
        heading: 'Common modifier 26 and TC errors that cause denials',
        bullets: [
          'CO-4 denial: billing globally at a hospital POS, or appending modifier 26/TC to a code with PC/TC indicator 0, 2 or 3.',
          'CO-18 duplicate or recoupment: both the imaging facility and the reading group accidentally bill globally for the same date of service.',
          'Missing signed interpretation report: modifier 26 requires a separate, written, signed report in the chart, not just a one-line mention in an office visit note.',
          'Confusion with modifier 59 or 25: modifier 26 separates professional vs. technical components; it does not unbundle two distinct procedures or justify a same-day E/M visit.',
        ],
      },
    ],
    faqs: [
      { question: 'What is the difference between modifier 26 and modifier TC?', answer: 'Modifier 26 bills only the professional component (the physician\'s interpretation and signed report). Modifier TC bills only the technical component (equipment, supplies and technologist). When one entity performs both, bill globally without either modifier.' },
      { question: 'When should you NOT use modifier 26?', answer: 'Do not use modifier 26 when your practice owns the equipment and employs the staff performing the test (bill globally instead), or when the CPT code already describes a professional-only or physician-only service (CMS PC/TC indicator 0 or 2).' },
      { question: 'Can a physician bill globally at a hospital (POS 21 or 22)?', answer: 'No. In a hospital inpatient (POS 21) or outpatient (POS 22) setting, the hospital owns the equipment and staff, so the physician bills only the professional component using modifier 26.' },
      { question: 'Can modifier 26 and modifier 59 be billed together?', answer: 'Yes, when appropriate. For example, if a physician interprets two distinct diagnostic studies on the same day that normally bundle under NCCI edits, modifier 26 identifies the professional read and modifier 59 (or XS) identifies the distinct service.' },
      { question: 'How do you fix a CO-4 denial on a diagnostic test?', answer: 'Check the Place of Service, who owned the equipment and the code\'s CMS PC/TC indicator. If modifier 26 was omitted at a facility POS or wrongly added to a global/indicator-2 code, send a corrected claim (frequency code 7).' },
      { question: 'Does teleradiology use modifier 26?', answer: 'Yes. A teleradiology group interpreting scans acquired by an outside hospital or imaging center bills the professional component with modifier 26 under the reading radiologist\'s NPI.' },
    ],
    closing: [
      'Clean component billing prevents both CO-4 front-end rejections and costly post-payment double-billing audits.',
      'Alpha Medi Assist verifies equipment ownership, Place of Service and CMS PC/TC indicators on every radiology, cardiology and neurology claim before submission.',
    ],
    related: [
      { label: 'All medical billing modifier guides', path: '/modifiers' },
      { label: 'Modifier 76: repeat procedure', path: '/modifiers/modifier-76' },
      { label: 'Radiology billing services', path: '/specialties/radiology' },
      { label: 'Cardiology billing services', path: '/specialties/cardiology' },
      { label: 'Neurology billing services', path: '/specialties/neurology' },
      { label: 'Corrected claim (frequency code 7) guide', path: '/blog/corrected-claim-frequency-code-7' },
      { label: 'CO-4: modifier error denial code', path: '/denial-codes/co-4' },
      { label: 'Medical coding services', path: '/medical-coding-services' },
    ],
    references: [AMA_CPT, CMS_CLM12, CMS_NCCI, X12_CARC],
  },
  {
    slug: 'coordination-of-benefits-primary-vs-secondary-insurance',
    category: 'Claims & A/R',
    datePublished: '2026-12-18',
    dateModified: '2026-12-18',
    title: 'Coordination of Benefits: Primary vs. Secondary Insurance Billing',
    seoTitle: 'Coordination of Benefits: Primary vs. Secondary Insurance',
    seoDescription:
      'How coordination of benefits (COB) works in medical billing: primary vs. secondary, Medicare Secondary Payer rules, OA-23, CO-22 and secondary claims.',
    excerpt:
      'How primary and secondary payers are ordered, Medicare Secondary Payer rules, sending the primary EOB/ERA data with a secondary claim, and fixing CO-22 denials.',
    intro: [
      'Short answer: coordination of benefits (COB) decides which health plan pays first (primary) and which pays second (secondary) when a patient has more than one active policy. The practice bills the primary payer first, waits for its remittance (ERA or EOB), and then submits the secondary claim with the primary payer\'s payment and adjustment details attached so the secondary plan can process the remaining patient share.',
      'Billing payers in the wrong order, or sending a secondary claim without the primary remittance data, causes CO-22 and CO-16 (MA04) denials across the revenue cycle. This guide explains the standard order-of-benefits rules, Medicare Secondary Payer (MSP) situations, secondary claim submission, and COB remittance codes.',
    ],
    sections: [
      {
        heading: 'Primary vs. secondary order-of-benefits rules',
        paragraphs: [
          'Standard COB rules follow employer sponsorship, subscriber status and federal payer-order rules:',
        ],
        table: {
          caption: 'Common coverage combinations and which payer is primary',
          head: ['Patient coverage situation', 'Primary payer', 'Secondary payer'],
          rows: [
            ['Own employer plan plus spouse\'s employer plan', 'Plan covering the patient as the employee/subscriber', 'Plan covering the patient as a dependent'],
            ['Dependent child covered by both parents (birthday rule)', 'Parent whose birth month and day fall earlier in the calendar year', 'Parent whose birth month and day fall later in the year'],
            ['Medicare plus active employer group plan (working aged, 20+ employees)', 'Employer group health plan', 'Medicare'],
            ['Medicare plus retiree plan or Medigap supplement', 'Medicare', 'Retiree plan or Medigap policy'],
            ['Medicaid plus commercial insurance or Medicare', 'Commercial insurance or Medicare', 'Medicaid (payer of last resort)'],
            ['Workers\' compensation or auto no-fault injury', 'Workers\' compensation or auto liability carrier', 'Health insurance (only if denied/exhausted per plan rules)'],
          ],
        },
      },
      {
        heading: 'Step-by-step: how to bill a secondary insurance claim',
        bullets: [
          'Verify both primary and secondary eligibility before the visit and record both subscriber IDs in the practice management system.',
          'Submit the original claim to the primary payer only. Wait until the primary ERA or EOB finalizes.',
          'Check whether Medicare or a commercial primary plan automatically crosses the claim over to the secondary payer (shown on an 835 ERA as claim status code 19, processed as primary and forwarded). Wait before manually billing secondary to avoid OA-18 duplicate denials.',
          'If the claim does not cross over automatically, attach the primary payer\'s paid amount, allowed amount and claim adjustment reason codes (CAS segments on 837P or paper EOB copy) to the secondary claim.',
          'Watch the secondary payer\'s timely filing limit. Many payers start the secondary filing clock from the date on the primary remittance advice rather than the original date of service.',
        ],
      },
      {
        heading: 'Remittance codes you will see in COB',
        table: {
          caption: 'Key CARC and RARC codes in coordination of benefits',
          head: ['Code', 'Meaning', 'What the biller should do'],
          rows: [
            ['CO-22', 'Care may be covered by another payer per coordination of benefits', 'Confirm primary coverage with the patient, update payer order and bill the true primary payer'],
            ['OA-23', 'Impact of prior payer(s) adjudication including payments and/or adjustments', 'Reconcile the primary payment and secondary payment; do not double-count contractual write-offs'],
            ['CO-16 (with MA04)', 'Secondary payment cannot be considered without primary payer remittance information', 'Attach the primary EOB/ERA CAS adjustment details and resubmit as a corrected or secondary claim'],
            ['PR-1 / PR-2 / PR-3', 'Deductible, coinsurance or copay from the primary remittance', 'Bill secondary first when active; bill the patient only for what remains after secondary adjudicates'],
          ],
        },
      },
      {
        heading: 'Illustrative example: primary payment plus Medigap secondary',
        paragraphs: [
          'Illustrative example, not a specific client case: a Medicare patient has an outpatient specialist visit with a $200 charge and a $150 Medicare allowed amount after the annual Part B deductible is met. Medicare pays 80% ($120), adjusts $50 as CO-45 contractual write-off, and assigns $30 coinsurance as PR-2. The claim crosses over to the patient\'s Medigap secondary plan (ERA status code 19). The secondary plan pays the $30 coinsurance and reports OA-23 for the prior Medicare adjudication, leaving a $0 patient balance.',
        ],
      },
      {
        heading: 'Common COB mistakes that delay payment',
        bullets: [
          'Skipping the Medicare Secondary Payer (MSP) screening questionnaire for working patients age 65+ or patients on disability/ESRD.',
          'Sending a secondary claim before the primary payer finishes processing, or right after a Medicare crossover already forwarded it.',
          'Writing off the primary PR-1 deductible or PR-2 coinsurance instead of billing the active secondary plan.',
          'Failing to update patient COB records with the payer when the patient loses secondary coverage, causing recurring CO-22 holds.',
        ],
      },
    ],
    faqs: [
      { question: 'What is coordination of benefits in medical billing?', answer: 'Coordination of benefits (COB) is the rule set insurers use to decide which plan pays first (primary) and which pays second (secondary) when a patient has more than one active health insurance policy.' },
      { question: 'What is the birthday rule for dependents?', answer: 'When a child is covered under both parents\' employer plans, the plan of the parent whose birthday (month and day only, not birth year) falls earlier in the calendar year is primary. If both parents share the same birthday, the plan that has covered a parent longer is primary.' },
      { question: 'When is Medicare primary vs. secondary?', answer: 'Medicare is primary when the patient has Medicare alone, Medicare with a Medigap supplement, or Medicare with a retiree plan, and for working-aged beneficiaries at employers with fewer than 20 employees. An employer group plan with 20 or more employees is primary while the beneficiary or spouse is actively working.' },
      { question: 'How do you bill a secondary insurance claim?', answer: 'Bill the primary plan first, wait for its ERA or EOB, confirm it did not already cross over automatically, and submit the secondary claim with the primary payer\'s paid amount and CAS adjustment reason codes attached.' },
      { question: 'What do CO-22 and OA-23 mean in COB?', answer: 'CO-22 means the payer believes another insurer is primary under coordination of benefits. OA-23 appears on a secondary remittance to reflect the impact of the prior payer\'s payment and adjustments.' },
      { question: 'Can a provider collect more than the primary allowed amount?', answer: 'No. Across primary and secondary payments combined, an in-network provider generally cannot collect more than the contracted allowed amount; excess differences are posted as contractual adjustments.' },
    ],
    closing: [
      'Clean COB starts at registration: confirming both plans and subscriber details before the visit prevents months of CO-22 back-and-forth.',
      'Alpha Medi Assist verifies primary and secondary coverage order, reconciles crossovers and OA-23 adjustments, and submits clean secondary claims on time.',
    ],
    related: [
      { label: 'Coinsurance vs copay vs deductible', path: '/blog/coinsurance-vs-copay' },
      { label: 'CO-22: coordination of benefits denial', path: '/denial-codes/co-22' },
      { label: 'OA-23: impact of prior payer adjudication', path: '/denial-codes/co-23' },
      { label: 'ERA vs. EOB: how to read a remittance', path: '/blog/era-vs-eob-how-to-read-a-remittance' },
      { label: 'Medical payment posting services', path: '/medical-payment-posting-services' },
      { label: 'Denial management services', path: '/denial-management-services' },
    ],
    references: [CMS_CLM01, X12_CARC, X12_RARC],
  },
  {
    slug: 'npi-type-1-vs-type-2',
    category: 'Credentialing',
    datePublished: '2026-12-18',
    dateModified: '2026-12-18',
    title: 'NPI Type 1 vs. Type 2: Individual vs. Organization Billing Rules',
    seoTitle: 'NPI Type 1 vs. Type 2: Individual vs. Organization NPI',
    seoDescription:
      'NPI Type 1 (individual) vs. Type 2 (organization): sole proprietor rules, CMS-1500 Boxes 24J & 33a, 837P loops, PECOS reassignment, and CO-16 N290 fixes.',
    excerpt:
      'The difference between Type 1 (individual) and Type 2 (organization) NPIs, how sole proprietors vs. LLCs apply, and where each NPI goes on CMS-1500 and 837P claims.',
    intro: [
      'Short answer: a Type 1 NPI belongs to an individual healthcare clinician (such as a physician, nurse practitioner, physician assistant or therapist) and stays with that person for life, while a Type 2 NPI belongs to an organization or incorporated business entity (such as a group practice, LLC, clinic or hospital) tied to an Employer Identification Number (EIN).',
      'Using the wrong NPI type in CMS-1500 Box 24J or Box 33a, or forgetting to reassign a clinician\'s Type 1 NPI to the group\'s Type 2 NPI in PECOS and payer contracts, causes immediate rejections and CO-16 (N290) or B7 denials.',
    ],
    sections: [
      {
        heading: 'NPI Type 1 vs. Type 2 at a glance',
        table: {
          caption: 'Individual (Type 1) vs. Organization (Type 2) National Provider Identifier',
          head: ['Feature', 'Type 1 NPI (Individual)', 'Type 2 NPI (Organization)'],
          rows: [
            ['Issued to', 'Individual clinicians (MD, DO, NP, PA, LCSW, PT, etc.)', 'Healthcare organizations (group practices, LLCs, PLLCs, corporations, hospitals, ASCs)'],
            ['Tax ID used', 'Individual SSN or ITIN (for sole proprietors) or linked via reassignment', 'Corporate Employer Identification Number (EIN)'],
            ['Portability', 'Permanent for the clinician\'s career across jobs and states', 'Tied to the legal business entity / organization structure'],
            ['CMS-1500 placement', 'Item 24J (rendering provider) and Item 17b (referring/ordering provider)', 'Item 33a (billing provider) for groups; Item 32a (service facility) when applicable'],
            ['Electronic 837P loop', 'Loop 2310B / 2420A (rendering), Loop 2310A (referring), Loop 2420E (ordering)', 'Loop 2010AA (billing provider), Loop 2310C (service facility)'],
          ],
        },
      },
      {
        heading: 'Sole proprietor vs. incorporated practice (LLC, PLLC or Corp)',
        paragraphs: [
          'Solo practitioners often ask whether they need one NPI or two. Under CMS NPPES rules, your legal and tax setup decides:',
        ],
        table: {
          caption: 'Which NPI type solo and group practices need under CMS NPPES rules',
          head: ['Practice structure', 'NPI(s) required', 'How claims are billed'],
          rows: [
            ['True sole proprietor (unincorporated, filing under SSN/ITIN, even with a DBA)', 'One Type 1 NPI only (designated as sole proprietor in NPPES)', 'Type 1 NPI goes in both Box 24J and Box 33a; cannot apply for a Type 2 NPI as an unincorporated sole proprietor'],
            ['Single-member LLC, PLLC or S-Corp filing under an EIN', 'Both a Type 1 NPI for the clinician and a Type 2 NPI for the corporate entity', 'Type 2 NPI bills in Box 33a with the EIN; clinician\'s Type 1 NPI goes in Box 24J as rendering provider'],
            ['Multi-provider group practice', 'One Type 2 NPI for the group (or per location/subpart where needed) plus a Type 1 NPI for each clinician', 'Group Type 2 NPI in Box 33a; each treating clinician\'s Type 1 NPI in Box 24J'],
          ],
        },
      },
      {
        heading: 'PECOS reassignment and payer credentialing link',
        bullets: [
          'Having active Type 1 and Type 2 NPIs in NPPES is only step one. Before a group can bill Medicare for a clinician\'s services, the clinician\'s Type 1 NPI must be enrolled and reassigned to the group\'s Type 2 NPI in Medicare PECOS.',
          'Commercial payers similarly require each rendering provider (Type 1) to be credentialed and linked under the group\'s Type 2 NPI and Tax ID.',
          'Always match taxonomy codes in NPPES to the specialty under which the clinician or organization enrolls with payers.',
        ],
      },
      {
        heading: 'Common NPI errors that trigger claim rejections',
        bullets: [
          'Entering the group\'s Type 2 NPI in Box 24J (rendering provider) instead of the treating clinician\'s Type 1 NPI, triggering CO-16 with remark N290.',
          'Billing under a newly formed LLC\'s Type 2 NPI before payers have enrolled the new Type 2 NPI and Tax ID (CARC B7 or CO-109).',
          'Missing or non-PECOS-enrolled ordering/referring Type 1 NPI in Box 17b for lab, imaging or DME claims.',
          'Mismatch between the NPPES address/taxonomy and the payer enrollment file during revalidation.',
        ],
      },
    ],
    faqs: [
      { question: 'What is the difference between NPI Type 1 and Type 2?', answer: 'Type 1 is an individual provider NPI assigned to one human clinician for life. Type 2 is an organization NPI assigned to a legal healthcare entity such as a group practice, LLC, clinic or hospital.' },
      { question: 'Does a sole proprietor need a Type 1 or Type 2 NPI?', answer: 'An unincorporated sole proprietor filing taxes under their SSN or ITIN needs only a Type 1 NPI (with the sole-proprietor indicator checked in NPPES). If you form an LLC, PLLC or corporation with an EIN, that entity needs a Type 2 NPI in addition to your individual Type 1 NPI.' },
      { question: 'Can a solo provider have both Type 1 and Type 2 NPIs?', answer: 'Yes, if you practice through an incorporated entity (such as an LLC, PLLC or professional corporation) with an EIN. You hold a Type 1 NPI as the clinician and the corporation holds a Type 2 NPI as the billing entity.' },
      { question: 'Where do Type 1 and Type 2 NPIs go on the CMS-1500 form?', answer: 'For an incorporated group, the Type 2 organization NPI goes in Item 33a (billing provider) and the treating clinician\'s Type 1 NPI goes in Item 24J (rendering provider). A referring or ordering provider\'s Type 1 NPI goes in Item 17b.' },
      { question: 'How many Type 1 NPIs can one provider have?', answer: 'One. Under CMS rules, an individual clinician receives a single Type 1 NPI for life, even if they work in multiple states or change employers.' },
      { question: 'Why did my claim deny CO-16 with remark N290?', answer: 'Remark N290 means missing or invalid rendering provider identifier. It commonly happens when Box 24J is blank, carries the group\'s Type 2 NPI instead of the individual clinician\'s Type 1 NPI, or the Type 1 NPI is not linked to the group in payer enrollment.' },
    ],
    closing: [
      'Getting Type 1, Type 2, Tax ID and payer reassignments aligned up front stops provider-ID rejections before claims ever leave your system.',
      'Alpha Medi Assist handles NPPES updates, PECOS reassignments, commercial payer enrollment and CMS-1500 NPI validation together.',
    ],
    related: [
      { label: 'What is CAQH ProView?', path: '/blog/what-is-caqh-proview' },
      { label: 'Medical credentialing services', path: '/medical-credentialing-service' },
      { label: 'Rendering vs. referring provider NPIs', path: '/blog/rendering-vs-referring-provider' },
      { label: 'CMS-1500 claim form box-by-box guide', path: '/blog/cms-1500-claim-form-box-by-box-guide' },
      { label: 'How long does credentialing take?', path: '/blog/how-long-does-medical-credentialing-take' },
      { label: 'CO-16: missing information or billing error', path: '/denial-codes/co-16' },
    ],
    references: [
      { label: 'CMS: NPPES (National Plan and Provider Enumeration System)', url: 'https://nppes.cms.hhs.gov/' },
      { label: 'CMS: PECOS Medicare enrollment', url: 'https://pecos.cms.hhs.gov/' },
      NUCC_1500,
      CMS_CLM26,
      X12_CARC,
    ],
  },
]
