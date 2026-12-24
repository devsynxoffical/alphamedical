// One page per claim adjustment reason code (CARC), rendered by
// src/pages/DenialCodePage.tsx at /denial-codes/<slug> and listed on the
// /denial-codes hub. Official descriptions follow the X12 CARC/RARC lists;
// re-check them when X12 publishes its periodic code-list updates.
//
// Editorial rule: explain codes and fixes only. No statistics, client results
// or payer-specific promises.

export interface DenialCode {
  slug: string
  /** Display code, e.g. "CO-16" */
  code: string
  carc: string
  group: 'CO' | 'PR' | 'OA' | 'PI'
  /** Short name used in cards and the hub table */
  name: string
  /** X12 description (paraphrase kept close to the official wording) */
  official: string
  /** One-sentence definition shown first (quotable by search and AI answers) */
  definition: string
  seoTitle: string
  seoDescription: string
  glance: { label: string; value: string }[]
  intro: string[]
  causes: { title: string; text: string }[]
  /** Common remark codes seen with this CARC */
  remarks?: { code: string; meaning: string }[]
  fix: { title: string; text: string }[]
  appeal: string[]
  prevent: string[]
  faqs: { question: string; answer: string }[]
  relatedCodes: string[]
}

const X12_CARC = { label: 'X12: Claim Adjustment Reason Codes (CARC)', url: 'https://x12.org/codes/claim-adjustment-reason-codes' }
const X12_RARC = { label: 'X12: Remittance Advice Remark Codes (RARC)', url: 'https://x12.org/codes/remittance-advice-remark-codes' }
const CMS_NCCI = { label: 'CMS: National Correct Coding Initiative (NCCI) edits', url: 'https://www.cms.gov/medicare/coding-billing/national-correct-coding-initiative-ncci-edits' }
const CMS_MANUAL = { label: 'CMS: Medicare Claims Processing Manual (Pub. 100-04)', url: 'https://www.cms.gov/regulations-and-guidance/guidance/manuals/internet-only-manuals-ioms-items/cms018912' }

export const denialCodeSources: Record<string, { label: string; url: string }[]> = {
  'co-16': [X12_CARC, X12_RARC, CMS_MANUAL],
  'co-97': [X12_CARC, X12_RARC, CMS_NCCI],
  'co-45': [X12_CARC, CMS_MANUAL],
  'pr-1': [X12_CARC, CMS_MANUAL],
  'co-4': [X12_CARC, X12_RARC, CMS_NCCI],
  'co-11': [X12_CARC, X12_RARC, CMS_MANUAL],
  'co-18': [X12_CARC, X12_RARC, CMS_MANUAL],
  'co-22': [X12_CARC, X12_RARC, CMS_MANUAL],
  'co-29': [X12_CARC, CMS_MANUAL],
  'co-50': [X12_CARC, X12_RARC, CMS_MANUAL],
  'co-109': [X12_CARC, X12_RARC, CMS_MANUAL],
  'co-197': [X12_CARC, X12_RARC, CMS_MANUAL],
  'pr-2': [X12_CARC, CMS_MANUAL],
  'pr-3': [X12_CARC, CMS_MANUAL],
  'co-24': [X12_CARC, CMS_MANUAL],
  'co-59': [X12_CARC, CMS_MANUAL],
  'co-96': [X12_CARC, X12_RARC, CMS_MANUAL],
  'co-151': [X12_CARC, X12_RARC, CMS_NCCI],
  'co-119': [X12_CARC, CMS_MANUAL],
  'co-27': [X12_CARC, CMS_MANUAL],
  'co-23': [X12_CARC, CMS_MANUAL],
  'co-252': [X12_CARC, X12_RARC],
  'co-216': [X12_CARC, X12_RARC, CMS_MANUAL],
  'co-204': [X12_CARC, X12_RARC, CMS_MANUAL],
  'co-167': [X12_CARC, X12_RARC, CMS_MANUAL],
  'co-107': [X12_CARC, X12_RARC],
  'co-272': [X12_CARC, X12_RARC],
  'co-299': [X12_CARC, CMS_MANUAL],
  'pr-31': [X12_CARC, CMS_MANUAL],
  'co-234': [X12_CARC, X12_RARC],
  'co-236': [X12_CARC, X12_RARC, CMS_NCCI],
  'co-226': [X12_CARC, X12_RARC],
  'co-129': [X12_CARC, X12_RARC],
  'co-131': [X12_CARC],
  'co-150': [X12_CARC, CMS_MANUAL],
  'co-242': [X12_CARC],
  'co-a1': [X12_CARC, X12_RARC],
  'co-256': [X12_CARC],
  'co-b7': [X12_CARC, CMS_MANUAL],
  'co-55': [X12_CARC, CMS_MANUAL],
  'co-8': [X12_CARC, CMS_MANUAL],
  'co-198': [X12_CARC, CMS_MANUAL],
  'co-222': [X12_CARC, CMS_MANUAL],
  'co-288': [X12_CARC, CMS_MANUAL],
  'co-5': [X12_CARC, CMS_MANUAL],
  'co-58': [X12_CARC, CMS_MANUAL],
  'co-231': [X12_CARC, CMS_MANUAL],
  'co-273': [X12_CARC, CMS_MANUAL],
  'co-193': [X12_CARC, CMS_MANUAL],
  'co-246': [X12_CARC, CMS_MANUAL],
  'co-95': [X12_CARC, CMS_MANUAL],
}

export const denialCodes: DenialCode[] = [
  // ------------------------------------------------------------------ CO-16
  {
    slug: 'co-16',
    code: 'CO-16',
    carc: '16',
    group: 'CO',
    name: 'Claim lacks information or has billing errors',
    official: 'Claim/service lacks information or has submission/billing error(s). At least one Remark Code must be provided.',
    definition:
      'Denial code CO-16 means the payer could not process the claim because information is missing or invalid; the remark code (RARC) sent with it names the exact field to fix, and the usual remedy is a corrected claim, not an appeal.',
    seoTitle: 'CO-16 Denial Code: Meaning, Remark Codes & How to Fix It',
    seoDescription:
      'CO-16 means the claim lacks information or has a billing error. See what the paired remark code tells you, the most common causes, and step-by-step fixes.',
    glance: [
      { label: 'Group code', value: 'CO (Contractual Obligation)' },
      { label: 'Bill the patient?', value: 'No' },
      { label: 'Usual fix', value: 'Corrected claim' },
      { label: 'Appeal needed?', value: 'Rarely' },
    ],
    intro: [
      'CO-16 is one of the most frequent codes on any remittance because it is a catch-all: the payer is saying the claim cannot be adjudicated as submitted. On its own, CO-16 does not say what is wrong. X12 requires the payer to send at least one Remittance Advice Remark Code (RARC) with it, and that remark code is what you act on.',
      'The good news is that CO-16 denials are usually fixable in minutes once you read the remark code, and they rarely need a formal appeal. The bad news is that the same CO-16 tends to repeat until the upstream cause, usually in registration or charge entry, is fixed.',
    ],
    causes: [
      { title: 'Missing or invalid provider identifiers', text: 'Rendering, referring, ordering or supervising provider NPI missing, inactive, or not matching the payer enrollment record.' },
      { title: 'Patient or subscriber data errors', text: 'Member ID, date of birth, name spelling or relationship to subscriber that does not match the payer file.' },
      { title: 'Incomplete coding fields', text: 'Missing or invalid procedure code, diagnosis pointer, units, place of service or required modifier.' },
      { title: 'Missing secondary-claim information', text: 'Secondary claims sent without the primary payer\'s payment details (coordination of benefits data).' },
      { title: 'Missing required numbers', text: 'Prior authorization number, CLIA number for lab services, or other identifiers a service requires.' },
      { title: 'Format and submission errors', text: 'Fields populated in the wrong loop or segment of the 837, or values that fail the payer\'s front-end edits.' },
    ],
    remarks: [
      { code: 'MA130', meaning: 'Claim contains incomplete and/or invalid information and is unprocessable; submit a new claim with the complete/correct information (no appeal rights).' },
      { code: 'M51', meaning: 'Missing/incomplete/invalid procedure code(s).' },
      { code: 'N290', meaning: 'Missing/incomplete/invalid rendering provider primary identifier.' },
      { code: 'N382', meaning: 'Missing/incomplete/invalid patient identifier.' },
      { code: 'MA04', meaning: 'Secondary payment cannot be considered without the identity of or payment information from the primary payer.' },
      { code: 'MA120', meaning: 'Missing/incomplete/invalid CLIA certification number.' },
    ],
    fix: [
      { title: 'Read the remark code', text: 'Open the 835 or EOB and find the RARC on the same line. It names the missing or invalid element.' },
      { title: 'Check the source record', text: 'Compare the claim with the patient registration, payer card, provider enrollment and the encounter documentation.' },
      { title: 'Correct the field', text: 'Fix the identified field in the practice-management system so the correction also flows to future claims.' },
      { title: 'Resubmit correctly', text: 'When the payer treated the claim as unprocessable (e.g. MA130), send a new clean claim. When it was adjudicated, send a corrected or replacement claim with the right frequency code and original claim number.' },
      { title: 'Track until paid', text: 'Confirm acceptance on the clearinghouse report and follow up if the corrected claim is not paid within the payer\'s normal cycle.' },
    ],
    appeal: [
      'Appeal only if you believe the information was present and correct on the original claim. Attach the original claim image or clearinghouse acceptance report showing the data.',
      'For an unprocessable claim (MA130), there are no appeal rights; resubmit instead.',
      'Watch the timely-filing limit: a corrected claim still has to reach the payer within its filing window.',
    ],
    prevent: [
      'Verify eligibility and demographics at every visit, not only at the first one.',
      'Keep provider NPIs and payer enrollments current, especially when adding providers or locations.',
      'Use claim-scrubber edits that catch missing modifiers, units, diagnosis pointers and authorization numbers before submission.',
      'Track CO-16 by remark code each month; a repeated RARC points to one fixable workflow step.',
    ],
    faqs: [
      { question: 'What does denial code CO-16 mean?', answer: 'CO-16 means the claim lacks information or has a submission or billing error. The payer must send a remark code with it that identifies the specific missing or invalid information.' },
      { question: 'How do I fix a CO-16 denial?', answer: 'Read the remark code sent with CO-16, correct that field in your billing system, and resubmit: a new claim if the claim was unprocessable (for example remark MA130), or a corrected claim if it was adjudicated.' },
      { question: 'Can I bill the patient for a CO-16 denial?', answer: 'No. CO is the Contractual Obligation group code, so the amount is the provider\'s responsibility. Correct and resubmit the claim instead.' },
      { question: 'Should I appeal a CO-16 denial?', answer: 'Usually not. CO-16 is normally resolved with a corrected or new claim. Appeal only if the information was present and correct on the original claim and you can prove it.' },
      { question: 'What is the difference between CO-16 and a rejection?', answer: 'A rejection is stopped by clearinghouse or payer front-end edits before processing. CO-16 appears on the remittance after the payer received the claim and found information missing or invalid.' },
    ],
    relatedCodes: ['co-97', 'co-45', 'pr-1', 'co-a1'],
  },

  // ------------------------------------------------------------------ CO-97
  {
    slug: 'co-97',
    code: 'CO-97',
    carc: '97',
    group: 'CO',
    name: 'Payment included in another service (bundled)',
    official: 'The benefit for this service is included in the payment/allowance for another service/procedure that has already been adjudicated.',
    definition:
      'Denial code CO-97 means the payer bundled the service into another procedure it already paid, usually because of an NCCI or payer bundling edit; it is fixed with a supported modifier only when the services were truly separate, otherwise the adjustment stands.',
    seoTitle: 'CO-97 Denial Code: Meaning, Bundling Rules & Fixes',
    seoDescription:
      'CO-97 means the service was bundled into another paid procedure. Why it happens (NCCI, global periods, E/M on procedure days) and when 25 or 59/X apply.',
    glance: [
      { label: 'Group code', value: 'CO (Contractual Obligation)' },
      { label: 'Bill the patient?', value: 'No' },
      { label: 'Usual fix', value: 'Modifier review, then corrected claim or write-off' },
      { label: 'Appeal needed?', value: 'Only when documentation supports a separate service' },
    ],
    intro: [
      'CO-97 tells you the payer considers the denied line part of another service it has already paid. Most often the cause is a National Correct Coding Initiative (NCCI) procedure-to-procedure edit, a service that falls inside a surgical global period, or an evaluation and management visit billed on the same day as a procedure without the right modifier.',
      'Some CO-97 denials are correct and should simply be adjusted off. Others happen because the claim did not show that the second service was separate and distinct. The skill is telling the two apart, and never adding a modifier that the documentation does not support.',
    ],
    causes: [
      { title: 'NCCI procedure-to-procedure edits', text: 'Two codes billed together where one is considered a component of the other, and no modifier indicator bypass was used or allowed.' },
      { title: 'Global surgical period', text: 'Follow-up visits or minor services billed during the global period of a surgery already paid.' },
      { title: 'E/M on the day of a procedure', text: 'An office visit billed with a minor procedure without modifier 25 and documentation of a significant, separately identifiable service.' },
      { title: 'Incidental services', text: 'Supplies or services the payer treats as included in the main procedure.' },
      { title: 'Payer-specific bundling policies', text: 'Commercial payers apply their own edits that can be stricter than NCCI.' },
    ],
    remarks: [
      { code: 'M15', meaning: 'Separately billed services/tests have been bundled as they are considered components of the same procedure. Separate payment is not allowed.' },
      { code: 'N19', meaning: 'Procedure code incidental to primary procedure.' },
      { code: 'N20', meaning: 'Service not payable with other service rendered on the same date.' },
    ],
    fix: [
      { title: 'Identify the bundling partner', text: 'Find which paid line the denied service was bundled into, and on which date.' },
      { title: 'Check the edit', text: 'Look up the code pair in the NCCI PTP tables (or the payer\'s policy) and note whether a modifier is allowed to bypass it.' },
      { title: 'Review documentation', text: 'Confirm whether the record shows a separate site, separate session, separate incision or a significant, separately identifiable E/M service.' },
      { title: 'Correct or adjust', text: 'If supported, send a corrected claim with the right modifier (25, 59 or XE/XS/XP/XU). If not, adjust the line off as a contractual write-off.' },
      { title: 'Feed back to coding', text: 'Share the pattern with coders and providers so the same pair is coded correctly next time.' },
    ],
    appeal: [
      'Appeal when the services were distinct and the claim already carried the correct modifier, or when the payer applied an edit that does not exist for that code pair.',
      'Attach the operative or visit notes that show the separate site, session or decision for the service, and cite the NCCI modifier indicator if relevant.',
      'Do not appeal bundles that the documentation does not support; adding modifiers without support creates compliance risk.',
    ],
    prevent: [
      'Run NCCI and payer edits in your claim scrubber before submission.',
      'Train providers on what makes an E/M visit "significant and separately identifiable" on procedure days.',
      'Track global periods so post-operative visits are not billed as separate services.',
      'Prefer the specific X modifiers (XE, XS, XP, XU) where the payer accepts them instead of the broad 59.',
    ],
    faqs: [
      { question: 'What does denial code CO-97 mean?', answer: 'CO-97 means the benefit for the service is included in the payment for another service or procedure that has already been adjudicated. In other words, the payer bundled it.' },
      { question: 'How do I fix a CO-97 denial?', answer: 'Find the procedure it was bundled into, check the NCCI or payer edit, and review the documentation. If the services were separate and a modifier is allowed, send a corrected claim with modifier 25, 59 or an X modifier; otherwise write off the line.' },
      { question: 'Can I bill the patient for CO-97?', answer: 'No. CO-97 uses the Contractual Obligation group code, so the bundled amount cannot be billed to the patient.' },
      { question: 'Does modifier 59 always fix CO-97?', answer: 'No. Modifier 59 or an X modifier only applies when the services were truly distinct (different site, session or encounter) and the edit allows a modifier. Using it without documentation support is a compliance risk.' },
      { question: 'What is the difference between CO-97 and CO-45?', answer: 'CO-97 means the whole service was bundled into another service and not paid separately. CO-45 means the service was paid, but the charge was reduced to the fee schedule or contracted amount.' },
    ],
    relatedCodes: ['co-16', 'co-45', 'pr-1', 'co-107', 'co-236', 'co-231'],
  },

  // ------------------------------------------------------------------ CO-45
  {
    slug: 'co-45',
    code: 'CO-45',
    carc: '45',
    group: 'CO',
    name: 'Charge exceeds fee schedule or contracted amount',
    official: 'Charge exceeds fee schedule/maximum allowable or contracted/legislated fee arrangement. Use this code with Group Codes PR or CO depending upon liability.',
    definition:
      'Code CO-45 means the payer reduced your billed charge to the allowed amount in its fee schedule or your contract; it is a contractual adjustment that is written off, not billed to the patient, and only disputed if the payer paid less than the contracted rate.',
    seoTitle: 'CO-45 Denial Code: Meaning, Write-Offs & Disputes',
    seoDescription:
      'CO-45 means the charge exceeds the fee schedule or contracted amount. How to post it, when PR-45 applies, and how to spot underpayments to dispute.',
    glance: [
      { label: 'Group code', value: 'CO (or PR when the patient is liable)' },
      { label: 'Bill the patient?', value: 'Not when CO; possibly when PR' },
      { label: 'Usual fix', value: 'Post as contractual write-off' },
      { label: 'Appeal needed?', value: 'Only for underpayment vs. contract' },
    ],
    intro: [
      'CO-45 is the most common adjustment on a typical remittance, and strictly speaking it is not a denial at all. Practices bill their own standard charge; the payer pays its allowed amount; the difference is reported with CARC 45. When the group code is CO, that difference is the provider\'s contractual obligation and must be written off.',
      'Where CO-45 matters is in the details: making sure it is posted as a contractual adjustment rather than left in A/R, making sure it is never billed to the patient when the group code is CO, and checking that the allowed amount actually matches your contract.',
    ],
    causes: [
      { title: 'Normal contractual reduction', text: 'Your charge master is higher than the payer\'s allowed amount, as it is with most payers.' },
      { title: 'Fee-schedule update', text: 'The payer\'s fee schedule changed (for example an annual update) and allowed amounts moved.' },
      { title: 'Multiple-procedure or payment reductions', text: 'Reductions applied to secondary procedures on the same day can appear alongside CARC 45.' },
      { title: 'Wrong fee schedule loaded', text: 'The payer applied an outdated or wrong contract rate, producing an underpayment.' },
      { title: 'Out-of-network claims', text: 'Without a contract, the excess may be reported as PR-45 (patient liability) depending on the plan and state rules.' },
    ],
    fix: [
      { title: 'Post as contractual adjustment', text: 'Post the CO-45 amount to a contractual write-off code so it does not sit in A/R or patient balances.' },
      { title: 'Compare to your contract', text: 'Load expected allowed amounts for top CPT codes by payer and compare them with what was paid.' },
      { title: 'Flag underpayments', text: 'When the allowed amount is below the contracted rate, document the difference by claim and code.' },
      { title: 'Dispute with the payer', text: 'Send underpaid claims for reprocessing or a payment dispute with the contract rate schedule as support.' },
      { title: 'Check PR-45 carefully', text: 'Bill a PR-45 amount to the patient only when the plan and applicable balance-billing rules allow it.' },
    ],
    appeal: [
      'Do not appeal a correct CO-45; it reflects the rate you agreed to.',
      'Dispute only when the payment is below the contracted or published fee schedule amount. Attach the contract page or fee schedule that shows the correct rate.',
      'Batch underpayment disputes by payer and code: one fee-schedule error usually affects many claims.',
    ],
    prevent: [
      'Load payer fee schedules into your billing system so variances are flagged automatically.',
      'Review your charge master yearly so charges sit above the highest allowed amount you receive.',
      'Report contractual adjustments separately from bad debt and denials so CO-45 does not hide real denials.',
    ],
    faqs: [
      { question: 'What does CO-45 mean on an EOB?', answer: 'CO-45 means the charge exceeds the fee schedule, maximum allowable or contracted amount. The difference between your charge and the allowed amount is a contractual adjustment.' },
      { question: 'Is CO-45 a denial?', answer: 'Not in the usual sense. The service was processed and the allowed amount applied; CO-45 explains the reduction from your billed charge to that allowed amount.' },
      { question: 'Can I bill the patient for a CO-45 adjustment?', answer: 'No, not when the group code is CO. CO means Contractual Obligation, so the amount must be written off. A PR-45 amount may be patient responsibility, depending on the plan and balance-billing rules.' },
      { question: 'When should I dispute a CO-45?', answer: 'Only when the payer paid less than your contracted or published rate. Compare the allowed amount with the contract and send the underpaid claims for reprocessing.' },
      { question: 'What is the difference between CO-45 and PR-45?', answer: 'With CO-45 the provider absorbs the reduction under its contract. With PR-45 the payer indicates the patient is liable for the amount above the allowance, which can occur for out-of-network services where balance billing is permitted.' },
    ],
    relatedCodes: ['pr-1', 'co-97', 'co-16', 'co-131'],
  },

  // ------------------------------------------------------------------ PR-1
  {
    slug: 'pr-1',
    code: 'PR-1',
    carc: '1',
    group: 'PR',
    name: 'Deductible amount',
    official: 'Deductible Amount.',
    definition:
      'Code PR-1 means the payer applied the allowed amount to the patient\'s deductible, so the patient owes that amount; it is not a denial, and the practice should bill the patient rather than appeal.',
    seoTitle: 'PR-1 Denial Code: Deductible Meaning & How to Bill It',
    seoDescription:
      'PR-1 means the allowed amount went to the patient’s deductible, so the patient owes it. It is not a denial: how to post PR-1, bill secondary and collect.',
    glance: [
      { label: 'Group code', value: 'PR (Patient Responsibility)' },
      { label: 'Bill the patient?', value: 'Yes' },
      { label: 'Usual fix', value: 'Post to patient balance and send a statement' },
      { label: 'Appeal needed?', value: 'No (unless the deductible was applied in error)' },
    ],
    intro: [
      'PR-1 is not a denial in the usual sense. The claim was processed and the allowed amount, or part of it, was applied to the patient\'s annual deductible. The PR group code tells you the amount is the patient\'s responsibility and can be billed to them.',
      'PR-1 matters for cash flow. Early in the plan year, many claims come back as PR-1, and with high-deductible plans the patient share can be most of the visit. Practices that estimate and collect deductibles at the time of service avoid a large, slow-moving patient A/R.',
    ],
    causes: [
      { title: 'Deductible not yet met', text: 'The patient has not met the annual deductible for the plan year, so the payer applies the allowed amount to it.' },
      { title: 'Start of the plan year', text: 'Deductibles reset at the start of each plan year, so PR-1 volume usually rises then.' },
      { title: 'High-deductible health plans', text: 'Plans with large deductibles shift more of each visit to the patient.' },
      { title: 'Separate deductibles', text: 'Some plans have separate in-network, out-of-network or service-specific deductibles.' },
    ],
    fix: [
      { title: 'Post to patient responsibility', text: 'Move the PR-1 amount from insurance A/R to the patient balance.' },
      { title: 'Check secondary coverage', text: 'If the patient has secondary insurance, bill it with the primary remittance before billing the patient.' },
      { title: 'Send a clear statement', text: 'Show the date of service, allowed amount and that the balance was applied to the deductible.' },
      { title: 'Offer payment options', text: 'Card on file, online payment and payment plans speed up collection of larger deductibles.' },
    ],
    appeal: [
      'Only question PR-1 if the deductible appears to be applied in error, for example a preventive service covered without cost sharing, or a deductible the patient has already met. Ask the payer to reprocess with the correct accumulator.',
    ],
    prevent: [
      'Check remaining deductible during eligibility verification before the visit.',
      'Give patients a cost estimate and collect a deposit toward the deductible at check-in when your policy allows.',
      'Explain deductibles in plain language at scheduling, especially in January.',
    ],
    faqs: [
      { question: 'What does PR-1 mean on an EOB?', answer: 'PR-1 means deductible amount: the payer applied the allowed amount to the patient\'s deductible, so the patient is responsible for paying it.' },
      { question: 'Is PR-1 a denial?', answer: 'No. The claim was processed and the payer determined the patient owes the amount because the deductible has not been met.' },
      { question: 'Can I bill the patient for PR-1?', answer: 'Yes. PR stands for Patient Responsibility. Bill any secondary insurance first, then send the patient a statement for the remaining amount.' },
      { question: 'What are PR-2 and PR-3?', answer: 'PR-2 is coinsurance and PR-3 is copayment. Like PR-1, both are patient responsibility amounts.' },
      { question: 'How can a practice reduce unpaid PR-1 balances?', answer: 'Verify remaining deductibles before the visit, give patients an estimate, and collect at the time of service with easy payment options.' },
      { question: 'Does secondary insurance pay a PR-1 deductible?', answer: 'Sometimes. Depending on the secondary plan, it may pay some or all of the primary deductible. Send the secondary claim with the primary remittance and bill the patient only for what is left.' },
      { question: 'Can a practice write off a PR-1 deductible?', answer: 'Not as a routine practice. Waiving deductibles as a habit can break payer contracts and, for federal programs, raise fraud and abuse concerns. Bill the patient and use a written financial hardship policy for exceptions.' },
    ],
    relatedCodes: ['pr-2', 'pr-3', 'co-45'],
  },

  // ------------------------------------------------------------------ CO-4
  {
    slug: 'co-4',
    code: 'CO-4',
    carc: '4',
    group: 'CO',
    name: 'Modifier inconsistent with the procedure, or missing',
    official: 'The procedure code is inconsistent with the modifier used, or a required modifier is missing.',
    definition:
      'Denial code CO-4 means the payer rejected the service line because a modifier does not fit the procedure code, or a modifier the payer requires is missing; it is fixed by correcting the modifier and sending a corrected claim.',
    seoTitle: 'CO-4 Denial Code: Modifier Missing or Invalid',
    seoDescription:
      'CO-4 means the modifier does not fit the procedure code, or a required modifier is missing. Common causes (26/TC, laterality, 25, 59/X) and fixes.',
    glance: [
      { label: 'Group code', value: 'CO (Contractual Obligation)' },
      { label: 'Bill the patient?', value: 'No' },
      { label: 'Usual fix', value: 'Correct the modifier, send a corrected claim' },
      { label: 'Appeal needed?', value: 'Rarely' },
    ],
    intro: [
      'Modifiers tell the payer something the CPT or HCPCS code alone cannot: which side of the body, which component of a test, whether a service was separate from another one, or who performed it. CO-4 is the payer saying the modifier on the line does not make sense with that code, or that the code needed a modifier and did not have one.',
      'Because CO-4 is a coding-level problem, it is usually quick to fix once you know which modifier the payer expected. The remark code and the payer\'s modifier policy are the two places to look.',
    ],
    causes: [
      { title: 'Professional / technical split', text: 'Modifier 26 or TC used on a code that has no professional/technical split, or missing when the provider only read the study.' },
      { title: 'Laterality', text: 'RT, LT or 50 (bilateral) missing on a code that requires a side, or used on a code that is already bilateral.' },
      { title: 'E/M with a procedure', text: 'Modifier 25 placed on the procedure instead of the E/M, or used on a code where the payer does not accept it.' },
      { title: 'Distinct services', text: 'Modifier 59 or XE/XS/XP/XU applied to a code pair whose edit does not allow a modifier.' },
      { title: 'Payer-specific modifiers', text: 'Required payer modifiers missing, such as anesthesia, telehealth or therapy modifiers.' },
      { title: 'Order of modifiers', text: 'Payment modifiers not listed first when several modifiers apply.' },
    ],
    remarks: [
      { code: 'N519', meaning: 'Invalid combination of HCPCS modifiers.' },
      { code: 'N822', meaning: 'Missing procedure modifier(s).' },
      { code: 'N657', meaning: 'This should be billed with the appropriate code for these services.' },
    ],
    fix: [
      { title: 'Read the remark code and line', text: 'Identify the exact line and whether the modifier is invalid, missing or in the wrong combination.' },
      { title: 'Check code and payer rules', text: 'Confirm which modifiers the code allows (for example in the Medicare fee schedule indicators) and the payer\'s modifier policy.' },
      { title: 'Check the documentation', text: 'Make sure the record supports the modifier you plan to add, such as the side treated or a separate E/M service.' },
      { title: 'Send a corrected claim', text: 'Fix the modifier on the line and send a corrected or replacement claim with the original claim reference.' },
      { title: 'Update the charge template', text: 'If the same code keeps failing, fix the charge entry template or scrubber rule so it is right next time.' },
    ],
    appeal: [
      'Appeal only when the modifier on the original claim was valid for that code and payer. Include the payer policy or fee-schedule indicator that supports it.',
      'Do not add a modifier just to bypass an edit; it has to be supported by the documentation.',
    ],
    prevent: [
      'Build modifier rules (laterality, 26/TC, 25, X modifiers) into the claim scrubber by payer.',
      'Keep charge templates current when CPT codes and payer policies change each January.',
      'Give coders feedback on recurring CO-4 lines by code and payer.',
    ],
    faqs: [
      { question: 'What does denial code CO-4 mean?', answer: 'CO-4 means the procedure code is inconsistent with the modifier used, or a required modifier is missing. The service line cannot be paid until the modifier is corrected.' },
      { question: 'How do I fix a CO-4 denial?', answer: 'Find which modifier is invalid or missing from the remark code and payer policy, confirm the documentation supports the correct modifier, and send a corrected claim.' },
      { question: 'Can I bill the patient for CO-4?', answer: 'No. CO-4 uses the Contractual Obligation group code, so the provider must correct the claim instead of billing the patient.' },
      { question: 'Which modifiers cause CO-4 most often?', answer: 'Common causes are 26 and TC on codes without a professional/technical split, missing laterality (RT, LT, 50), modifier 25 placed on the wrong line, and 59 or X modifiers on code pairs where a modifier is not allowed.' },
    ],
    relatedCodes: ['co-97', 'co-11', 'co-16', 'co-236', 'co-8'],
  },

  // ------------------------------------------------------------------ CO-11
  {
    slug: 'co-11',
    code: 'CO-11',
    carc: '11',
    group: 'CO',
    name: 'Diagnosis inconsistent with the procedure',
    official: 'The diagnosis is inconsistent with the procedure.',
    definition:
      'Denial code CO-11 means the payer decided the diagnosis code on the claim does not support the procedure billed; it is fixed by linking or coding the diagnosis the documentation supports, or appealing with records when the original coding was correct.',
    seoTitle: 'CO-11 Denial Code: Diagnosis Inconsistent with Procedure',
    seoDescription:
      'CO-11 means the diagnosis does not match the procedure billed. Common causes (pointers, specificity, coverage policies) and how to correct or appeal.',
    glance: [
      { label: 'Group code', value: 'CO (Contractual Obligation)' },
      { label: 'Bill the patient?', value: 'No' },
      { label: 'Usual fix', value: 'Correct diagnosis or pointer, send a corrected claim' },
      { label: 'Appeal needed?', value: 'When the original diagnosis was supported' },
    ],
    intro: [
      'Every service line on a claim points to one or more ICD-10-CM diagnosis codes. CO-11 tells you the payer does not accept that diagnosis as a reason for that procedure, usually because of a coverage policy, a pointer error, or a code that is not specific enough.',
      'CO-11 is closely related to medical-necessity denials (CO-50). The difference is that CO-11 is about the match between the diagnosis and the procedure on the claim, which is often a coding or pointer error that can be corrected.',
    ],
    causes: [
      { title: 'Wrong diagnosis pointer', text: 'The line points to a diagnosis from the claim that is unrelated to that service.' },
      { title: 'Not specific enough', text: 'An unspecified or truncated code where the payer policy lists specific codes.' },
      { title: 'Coverage policy mismatch', text: 'For Medicare, the diagnosis is not on the covered list in the applicable LCD or NCD; commercial payers have similar lists.' },
      { title: 'Screening vs. diagnostic', text: 'A screening diagnosis (Z code) used for a diagnostic service, or the reverse.' },
      { title: 'Sex or age conflicts', text: 'A diagnosis that does not fit the patient\'s age or sex on file.' },
      { title: 'Outdated codes', text: 'A code that was deleted or expanded in the October 1 ICD-10-CM update.' },
    ],
    remarks: [
      { code: 'M76', meaning: 'Missing/incomplete/invalid diagnosis or condition.' },
      { code: 'MA63', meaning: 'Missing/incomplete/invalid principal diagnosis.' },
    ],
    fix: [
      { title: 'Check the pointer', text: 'Confirm each line points to the diagnosis that was the reason for that service.' },
      { title: 'Read the documentation', text: 'Find the most specific diagnosis the provider documented for the encounter.' },
      { title: 'Check the coverage policy', text: 'Compare the diagnosis with the payer policy or Medicare LCD/NCD covered codes for the procedure.' },
      { title: 'Correct and resubmit', text: 'If the coding or pointer was wrong, send a corrected claim with the supported diagnosis.' },
      { title: 'Appeal if supported', text: 'If the original diagnosis was correct and documented, appeal with the clinical notes and the policy language.' },
    ],
    appeal: [
      'Appeal when the diagnosis on the original claim was correct, documented and meets the payer policy. Quote the policy section and attach the notes.',
      'Never change a diagnosis to one the provider did not document just to get paid.',
    ],
    prevent: [
      'Check diagnosis-to-procedure edits and coverage policies in the claim scrubber before submission.',
      'Ask providers to document the most specific diagnosis, including laterality and episode where required.',
      'Update code sets and charge templates after each October 1 ICD-10-CM release.',
    ],
    faqs: [
      { question: 'What does denial code CO-11 mean?', answer: 'CO-11 means the diagnosis is inconsistent with the procedure. The payer does not accept the diagnosis on the claim as a reason for the service billed.' },
      { question: 'How do I fix a CO-11 denial?', answer: 'Check the diagnosis pointer and the documentation. If the claim used the wrong or a less specific diagnosis, send a corrected claim; if the original diagnosis was correct and meets policy, appeal with the records.' },
      { question: 'What is the difference between CO-11 and CO-50?', answer: 'CO-11 means the diagnosis does not match the procedure on the claim. CO-50 means the payer does not consider the service medically necessary. CO-11 is often a coding fix; CO-50 usually needs clinical documentation.' },
      { question: 'Can I bill the patient for CO-11?', answer: 'No. CO-11 uses the Contractual Obligation group code. Correct or appeal the claim instead.' },
    ],
    relatedCodes: ['co-4', 'co-16', 'co-97'],
  },

  // ------------------------------------------------------------------ CO-18
  {
    slug: 'co-18',
    code: 'CO-18',
    carc: '18',
    group: 'OA',
    name: 'Exact duplicate claim or service',
    official: 'Exact duplicate claim/service. Use only with Group Code OA except where state workers\' compensation regulations require CO.',
    definition:
      'Denial code 18 (usually shown as OA-18, sometimes CO-18) means the payer already received a claim for the same patient, provider, date and service, so it denied the copy; check whether the first claim was paid before doing anything else.',
    seoTitle: 'CO-18 / OA-18 Denial Code: Duplicate Claim (Meaning and Fix)',
    seoDescription:
      'CO-18 or OA-18 means exact duplicate claim or service. Why duplicates happen, how to check the original claim, and when to send a corrected claim.',
    glance: [
      { label: 'Group code', value: 'OA (CO for some workers\' comp)' },
      { label: 'Bill the patient?', value: 'No' },
      { label: 'Usual fix', value: 'Check the original claim; no resubmission' },
      { label: 'Appeal needed?', value: 'Only for repeat services wrongly denied' },
    ],
    intro: [
      'CARC 18 is the duplicate denial. X12 says to use it with group code OA, but many people search for it as CO-18 and some workers\' compensation payers do report it with CO. Either way the meaning is the same: the payer sees this claim or line as a copy of one it already has.',
      'Most duplicate denials need no rework at all, because the original claim is in process or already paid. The ones that matter are real repeat services (for example the same test twice in one day) that were billed without the modifiers that show they were separate.',
    ],
    causes: [
      { title: 'Resubmitted too early', text: 'A claim was sent again while the original was still processing.' },
      { title: 'Corrected claim sent as new', text: 'A correction was sent as a new original claim instead of a replacement with the right frequency code.' },
      { title: 'Repeat services without modifiers', text: 'The same procedure performed twice on the same day without modifier 76, 77 or 91 where appropriate.' },
      { title: 'Two providers, same service', text: 'Two practitioners in the same group billing the same service for the same patient and date.' },
      { title: 'Clearinghouse resend', text: 'Batches re-sent after a connection error, creating copies.' },
    ],
    remarks: [
      { code: 'M86', meaning: 'Service denied because payment already made for same/similar procedure within set time frame.' },
    ],
    fix: [
      { title: 'Find the original', text: 'Search the payer portal or 276/277 claim status for the first claim with the same date and service.' },
      { title: 'If it was paid', text: 'Close the duplicate: nothing more to do.' },
      { title: 'If it was denied', text: 'Work the original denial, not the duplicate.' },
      { title: 'If it needed a change', text: 'Send a replacement claim (frequency code 7) that references the original claim number.' },
      { title: 'If the service was repeated', text: 'Send a corrected claim with the modifier that shows the repeat (76, 77 or 91) and documentation.' },
    ],
    appeal: [
      'Appeal only when two separate services were truly performed and correctly identified, and the payer still denied the second as a duplicate. Attach records showing both services and their times.',
    ],
    prevent: [
      'Check claim status before resubmitting anything; follow payer timelines before chasing.',
      'Always send corrections as replacement claims with the original claim number.',
      'Use repeat-service modifiers when the documentation supports a second service on the same day.',
    ],
    faqs: [
      { question: 'What does denial code CO-18 or OA-18 mean?', answer: 'It means exact duplicate claim or service: the payer already has a claim for the same patient, provider, date and service.' },
      { question: 'How do I fix a duplicate claim denial?', answer: 'Check the status of the original claim. If it was paid, close the duplicate. If it needs a change, send a replacement claim that references the original claim number instead of a new claim.' },
      { question: 'Why does code 18 show OA instead of CO?', answer: 'X12 instructs payers to report CARC 18 with group code OA (Other Adjustment), except where state workers\' compensation rules require CO.' },
      { question: 'Can I bill the patient for a duplicate denial?', answer: 'No. A duplicate denial is not patient responsibility.' },
    ],
    relatedCodes: ['co-16', 'co-22', 'co-97'],
  },

  // ------------------------------------------------------------------ CO-22
  {
    slug: 'co-22',
    code: 'CO-22',
    carc: '22',
    group: 'CO',
    name: 'May be covered by another payer (coordination of benefits)',
    official: 'This care may be covered by another payer per coordination of benefits.',
    definition:
      'Denial code CO-22 means the payer believes another insurance plan is primary for this patient, so it will not pay until the primary payer has processed the claim; it is fixed by confirming coverage order and billing the correct primary payer first.',
    seoTitle: 'CO-22 Denial Code: Coordination of Benefits Explained',
    seoDescription:
      'CO-22 means another payer may be primary (coordination of benefits). How to confirm the primary plan, update COB, and rebill primary then secondary.',
    glance: [
      { label: 'Group code', value: 'CO (Contractual Obligation)' },
      { label: 'Bill the patient?', value: 'No (ask the patient to update COB)' },
      { label: 'Usual fix', value: 'Bill the primary payer, then secondary' },
      { label: 'Appeal needed?', value: 'Only if this payer is truly primary' },
    ],
    intro: [
      'When a patient has more than one health plan, coordination of benefits (COB) rules decide which plan pays first. CO-22 means the payer you billed thinks another plan should have paid first, either because its records show other coverage or because the patient has not updated COB information with the plan.',
      'CO-22 is common with Medicare patients who still work or have a spouse\'s employer plan, with children covered by both parents, and after job or plan changes. It is usually fixed on the front end: confirm coverage order, bill the primary payer, then send the secondary claim with the primary remittance.',
    ],
    causes: [
      { title: 'Other coverage on file', text: 'The payer has another active plan on record for the patient and considers it primary.' },
      { title: 'Patient COB not updated', text: 'Some plans hold claims until the member confirms whether other coverage exists.' },
      { title: 'Medicare Secondary Payer', text: 'Medicare is secondary to an employer group plan, workers\' compensation, liability or no-fault coverage in certain situations.' },
      { title: 'Dependent coverage', text: 'Children covered by both parents\' plans, where rules such as the birthday rule decide which plan is primary.' },
      { title: 'Ended coverage still listed', text: 'An old plan still shows as active in the payer\'s records.' },
    ],
    remarks: [
      { code: 'MA04', meaning: 'Secondary payment cannot be considered without the identity of or payment information from the primary payer.' },
    ],
    fix: [
      { title: 'Ask the patient', text: 'Confirm all current coverage and, for Medicare patients, complete a Medicare Secondary Payer questionnaire.' },
      { title: 'Verify with the payers', text: 'Check eligibility with both plans to confirm which one is primary and the effective dates.' },
      { title: 'Update registration', text: 'Set the correct primary and secondary order in the practice-management system.' },
      { title: 'Bill the primary payer', text: 'Submit the claim to the primary plan within its filing limit.' },
      { title: 'Bill the secondary', text: 'Send the secondary claim with the primary payer\'s payment information (remittance or COB loop data).' },
    ],
    appeal: [
      'Appeal or request reprocessing when the payer that denied is in fact primary, for example when the other coverage has ended. Attach proof such as a termination letter or eligibility response.',
      'Often the fastest fix is the patient calling their plan to update COB, followed by a request to reprocess.',
    ],
    prevent: [
      'Ask about other coverage at every visit, not only at registration.',
      'Use Medicare Secondary Payer questionnaires for Medicare patients at intake and periodically.',
      'Run eligibility checks that return other-coverage information before the visit.',
    ],
    faqs: [
      { question: 'What does denial code CO-22 mean?', answer: 'CO-22 means this care may be covered by another payer per coordination of benefits. The payer believes another plan is primary and should be billed first.' },
      { question: 'How do I fix a CO-22 denial?', answer: 'Confirm the patient\'s coverage order, update it in your system, bill the primary payer, then send the secondary claim with the primary payer\'s payment information.' },
      { question: 'Can I bill the patient for CO-22?', answer: 'Not for the denied amount itself. Ask the patient to update their coordination of benefits with the plan, and bill the correct primary payer.' },
      { question: 'What is the birthday rule?', answer: 'For children covered by both parents\' plans, many plans use the birthday rule: the plan of the parent whose birthday (month and day) falls earlier in the year is primary. Custody arrangements and plan rules can change this.' },
    ],
    relatedCodes: ['co-16', 'co-18', 'pr-1', 'co-129'],
  },

  // ------------------------------------------------------------------ CO-29
  {
    slug: 'co-29',
    code: 'CO-29',
    carc: '29',
    group: 'CO',
    name: 'Time limit for filing has expired',
    official: 'The time limit for filing has expired.',
    definition:
      'Denial code CO-29 means the claim reached the payer after its timely-filing deadline; it can only be overturned with proof that the claim was filed on time or that an exception applies, otherwise the amount is written off and cannot be billed to the patient.',
    seoTitle: 'CO-29 Denial Code: Timely Filing Limit Expired',
    seoDescription:
      'CO-29 means the timely filing limit has expired. Medicare and commercial limits, what counts as proof of timely filing, exceptions and prevention.',
    glance: [
      { label: 'Group code', value: 'CO (Contractual Obligation)' },
      { label: 'Bill the patient?', value: 'No' },
      { label: 'Usual fix', value: 'Appeal with proof of timely filing, or write off' },
      { label: 'Appeal needed?', value: 'Yes, if you have proof' },
    ],
    intro: [
      'Every payer sets a deadline for submitting claims. For Medicare Part B, claims must generally be filed within 12 months (one calendar year) of the date of service. Commercial and Medicaid plans set their own limits in provider manuals and contracts, and many are much shorter. CO-29 means the payer received the claim after that limit.',
      'CO-29 is one of the most expensive denials because it is usually final. Unlike most denials, there is nothing to correct on the claim itself: the only way to get paid is to prove the claim was submitted on time, or that a recognised exception applies.',
    ],
    causes: [
      { title: 'Claim never left the system', text: 'Charges held for missing information, a coding question or a provider signature and forgotten.' },
      { title: 'Rejections not worked', text: 'Clearinghouse or payer rejections were never corrected, so the claim was never accepted.' },
      { title: 'Wrong payer first', text: 'Time spent billing the wrong plan (see CO-22 and CO-109) used up the filing window at the right one.' },
      { title: 'Secondary claims late', text: 'Secondary claims not sent promptly after the primary payer paid.' },
      { title: 'Short commercial limits', text: 'A commercial contract with a much shorter limit than the team assumed.' },
      { title: 'Corrections sent too late', text: 'A corrected claim that arrived after the filing or correction window.' },
    ],
    fix: [
      { title: 'Check the dates', text: 'Confirm the date of service, the payer\'s filing limit and the dates the claim was first sent and accepted.' },
      { title: 'Find proof of timely filing', text: 'Pull the clearinghouse acceptance report (999/277CA) or payer acknowledgment showing the claim was received within the limit.' },
      { title: 'Check for exceptions', text: 'For Medicare, exceptions include an administrative error by Medicare or its contractor and retroactive Medicare or Medicaid entitlement. Commercial contracts may have their own.' },
      { title: 'Appeal or request reconsideration', text: 'Send the proof with a short letter that cites the original submission date and the payer\'s limit.' },
      { title: 'Write off if there is no proof', text: 'Without proof or an exception, post the balance as a timely-filing write-off. It cannot be billed to the patient.' },
    ],
    appeal: [
      'Appeal only with documentary proof: a clearinghouse acceptance report, payer acknowledgment or portal confirmation dated inside the filing limit.',
      'A screenshot of the claim in your own system is not usually accepted as proof that the payer received it.',
      'If the delay came from the payer (for example a retroactive eligibility change), include that evidence.',
    ],
    prevent: [
      'Keep a table of filing limits by payer and contract, and flag claims approaching them.',
      'Work clearinghouse rejections every day so claims are accepted, not just sent.',
      'Bill secondary claims as soon as the primary remittance posts.',
      'Store acceptance reports so proof is available if a payer later says the claim was late.',
    ],
    faqs: [
      { question: 'What does denial code CO-29 mean?', answer: 'CO-29 means the time limit for filing has expired: the payer received the claim after its timely-filing deadline.' },
      { question: 'What is the Medicare timely filing limit?', answer: 'Medicare claims must generally be filed within 12 months (one calendar year) after the date of service. Limited exceptions apply, such as administrative error or retroactive entitlement.' },
      { question: 'Can a CO-29 denial be appealed?', answer: 'Yes, but only with proof the claim was filed within the limit (for example a clearinghouse acceptance report) or evidence that an exception applies.' },
      { question: 'Can I bill the patient for a timely filing denial?', answer: 'No. CO-29 uses the Contractual Obligation group code, so the provider absorbs the amount.' },
    ],
    relatedCodes: ['co-22', 'co-109', 'co-16', 'co-299', 'co-193'],
  },

  // ------------------------------------------------------------------ CO-50
  {
    slug: 'co-50',
    code: 'CO-50',
    carc: '50',
    group: 'CO',
    name: 'Not deemed a medical necessity by the payer',
    official: 'These are non-covered services because this is not deemed a \'medical necessity\' by the payer.',
    definition:
      'Denial code CO-50 means the payer decided the service was not medically necessary for the diagnosis and documentation it received; it is resolved by correcting the diagnosis if it was coded wrongly, or by appealing with clinical records that meet the payer\'s coverage policy.',
    seoTitle: 'CO-50 Denial Code: Medical Necessity Denial (How to Appeal)',
    seoDescription:
      'CO-50 means the service was not deemed medically necessary. How LCDs, NCDs and payer policies apply, when an ABN shifts liability, and how to appeal.',
    glance: [
      { label: 'Group code', value: 'CO (PR when a valid ABN was signed)' },
      { label: 'Bill the patient?', value: 'Only with a valid ABN or waiver' },
      { label: 'Usual fix', value: 'Appeal with clinical documentation' },
      { label: 'Appeal needed?', value: 'Often' },
    ],
    intro: [
      'CO-50 is a medical-necessity denial. The payer is saying the documentation and diagnosis on the claim do not show that the service was reasonable and necessary under its coverage rules. For Medicare, those rules are mostly in National Coverage Determinations (NCDs) and the local coverage determinations (LCDs) published by each Medicare Administrative Contractor. Commercial payers publish their own medical policies.',
      'Some CO-50 denials are coding problems: the right diagnosis was documented but not coded, or a less specific code was used. Others are documentation problems, where the note does not show the criteria in the policy. The fix depends on which one you have.',
    ],
    causes: [
      { title: 'Diagnosis not on the covered list', text: 'The ICD-10-CM code billed is not one the LCD, NCD or payer policy accepts for the service.' },
      { title: 'Criteria not documented', text: 'The policy requires specific findings, prior treatments or test results that the note does not show.' },
      { title: 'Frequency limits', text: 'The service was repeated sooner than the policy allows.' },
      { title: 'Screening billed as diagnostic', text: 'A screening service without symptoms billed under a diagnostic code, or the reverse.' },
      { title: 'Experimental or investigational', text: 'The payer considers the service not proven for the condition.' },
    ],
    remarks: [
      { code: 'N115', meaning: 'This decision was based on a Local Coverage Determination (LCD).' },
      { code: 'N386', meaning: 'This decision was based on a National Coverage Determination (NCD).' },
    ],
    fix: [
      { title: 'Find the policy', text: 'Identify the LCD, NCD or payer medical policy for the service, using the remark code where available.' },
      { title: 'Compare the record', text: 'Check whether the documentation shows the criteria the policy requires.' },
      { title: 'Correct coding errors', text: 'If a supported, more specific or covered diagnosis was documented but not coded, send a corrected claim.' },
      { title: 'Appeal with records', text: 'If the service met the policy, appeal with the clinical notes, test results and a letter that maps them to the policy criteria.' },
      { title: 'Check liability', text: 'For Medicare, if the patient signed a valid ABN before the service (modifier GA), the amount may be billed to the patient.' },
    ],
    appeal: [
      'Write the appeal around the policy: quote the coverage criteria and point to the page in the record that meets each one.',
      'A letter of medical necessity from the treating provider strengthens the appeal.',
      'For Medicare Part B, the first level is a redetermination by the MAC, generally requested within 120 days of the initial determination.',
    ],
    prevent: [
      'Check LCD/NCD and payer policy criteria before scheduling services that are often denied.',
      'Use an Advance Beneficiary Notice (ABN) for Medicare patients when you expect a service may not be covered, and append the right modifier (GA, GZ, GX).',
      'Give providers documentation templates that capture policy criteria.',
    ],
    faqs: [
      { question: 'What does denial code CO-50 mean?', answer: 'CO-50 means the service is non-covered because the payer does not consider it medically necessary based on the diagnosis and documentation submitted.' },
      { question: 'How do I appeal a CO-50 denial?', answer: 'Find the coverage policy (LCD, NCD or payer policy), confirm the record meets its criteria, and appeal with the clinical notes and a letter that maps the documentation to each criterion.' },
      { question: 'What is the difference between CO-50 and PR-50?', answer: 'With CO-50 the provider is liable. PR-50 appears when the patient is liable, for example when a Medicare patient signed a valid Advance Beneficiary Notice before the service.' },
      { question: 'Can I bill the patient for CO-50?', answer: 'Not for a CO-50 denial. You can bill the patient only when liability has shifted to them, such as with a valid ABN for Medicare (reported as PR-50).' },
    ],
    relatedCodes: ['co-11', 'co-197', 'co-16', 'co-272', 'co-55'],
  },

  // ------------------------------------------------------------------ CO-109
  {
    slug: 'co-109',
    code: 'CO-109',
    carc: '109',
    group: 'CO',
    name: 'Claim not covered by this payer or contractor',
    official: 'Claim/service not covered by this payer/contractor. You must send the claim/service to the correct payer/contractor.',
    definition:
      'Denial code CO-109 means the claim was sent to the wrong payer or the wrong Medicare contractor; there is nothing to appeal, so the fix is to identify the correct payer or jurisdiction and submit the claim there before its filing limit runs out.',
    seoTitle: 'CO-109 Denial Code: Claim Sent to the Wrong Payer',
    seoDescription:
      'CO-109 means the claim must go to a different payer or contractor. Common causes: Medicare Advantage, DME MAC, Medicaid managed care. How to fix it.',
    glance: [
      { label: 'Group code', value: 'CO (Contractual Obligation)' },
      { label: 'Bill the patient?', value: 'No' },
      { label: 'Usual fix', value: 'Rebill the correct payer or contractor' },
      { label: 'Appeal needed?', value: 'No' },
    ],
    intro: [
      'CO-109 is a routing denial. The payer that received the claim is telling you it is not responsible for this patient or this type of service, and that the claim belongs with another payer or contractor.',
      'It often happens when a patient\'s coverage has changed, for example from Original Medicare to a Medicare Advantage plan, or from Medicaid fee-for-service to a Medicaid managed care plan. It also happens within Medicare when a claim goes to the wrong contractor, such as DME billed to the Part B MAC instead of the DME MAC.',
    ],
    causes: [
      { title: 'Medicare Advantage enrollment', text: 'The patient is enrolled in a Medicare Advantage plan, so Original Medicare does not pay; the plan does.' },
      { title: 'Medicaid managed care', text: 'The patient moved to a Medicaid managed care plan and the claim went to state fee-for-service Medicaid.' },
      { title: 'Wrong Medicare contractor', text: 'DMEPOS items billed to the Part B MAC instead of the DME MAC, or a claim sent to the wrong jurisdiction.' },
      { title: 'Carved-out benefits', text: 'Behavioral health, vision, lab or pharmacy benefits managed by a separate vendor.' },
      { title: 'Outdated registration', text: 'The insurance on file was not updated when the patient changed plans.' },
    ],
    remarks: [
      { code: 'N418', meaning: 'Misrouted claim. See the payer\'s claim submission instructions.' },
    ],
    fix: [
      { title: 'Verify current coverage', text: 'Run an eligibility check for the date of service to see which plan is responsible.' },
      { title: 'Check carve-outs', text: 'Look at the member card and plan details for separate behavioral health, lab or DME vendors.' },
      { title: 'Update registration', text: 'Correct the payer on file so future claims route correctly.' },
      { title: 'Submit to the right payer', text: 'Send a new claim to the correct payer or contractor, watching its timely-filing limit.' },
      { title: 'Close the original', text: 'Adjust the CO-109 balance off the wrong payer once the new claim is accepted.' },
    ],
    appeal: [
      'An appeal rarely helps: CO-109 means the payer is not responsible. Only dispute it if eligibility for that payer on the date of service is confirmed in writing.',
    ],
    prevent: [
      'Verify eligibility before every visit; Medicare Advantage and Medicaid plan changes are common.',
      'Ask patients at check-in whether their insurance has changed, including Medicare Advantage enrollment.',
      'Set payer routing rules for DME, lab and behavioral health carve-outs.',
    ],
    faqs: [
      { question: 'What does denial code CO-109 mean?', answer: 'CO-109 means the claim or service is not covered by this payer or contractor, and the claim must be sent to the correct payer or contractor.' },
      { question: 'How do I fix a CO-109 denial?', answer: 'Verify the patient\'s coverage for the date of service, update the payer in your system, and submit a new claim to the correct payer or Medicare contractor within its filing limit.' },
      { question: 'Why would Medicare deny a claim with CO-109?', answer: 'Common reasons are that the patient is enrolled in a Medicare Advantage plan, or the claim went to the wrong Medicare contractor, such as DME billed to the Part B MAC instead of the DME MAC.' },
      { question: 'Can I bill the patient for CO-109?', answer: 'No. The claim needs to go to the correct payer; CO-109 is not patient responsibility.' },
    ],
    relatedCodes: ['co-22', 'co-29', 'co-16'],
  },

  // ------------------------------------------------------------------ CO-197
  {
    slug: 'co-197',
    code: 'CO-197',
    carc: '197',
    group: 'CO',
    name: 'Precertification or authorization absent',
    official: 'Precertification/authorization/notification/pre-treatment absent.',
    definition:
      'Denial code CO-197 means the service needed prior authorization (or notification) that was not obtained or not shown on the claim; if an authorization exists, resubmit with its number, otherwise ask the payer about retro-authorization or appeal, because the amount cannot be billed to the patient.',
    seoTitle: 'CO-197 Denial Code: Prior Authorization Absent',
    seoDescription:
      'CO-197 means prior authorization was absent. How to fix it when an authorization existed, when retro-authorization is possible, and how to prevent it.',
    glance: [
      { label: 'Group code', value: 'CO (Contractual Obligation)' },
      { label: 'Bill the patient?', value: 'No' },
      { label: 'Usual fix', value: 'Add the auth number, or request retro-auth' },
      { label: 'Appeal needed?', value: 'When the service was urgent or auth was obtained' },
    ],
    intro: [
      'Many payers require prior authorization before advanced imaging, surgery, specialty drugs, therapy and other services. CO-197 means the payer has no authorization on record for the service billed, or the claim did not reference it.',
      'Some CO-197 denials are easy: the authorization was obtained but the number was left off the claim. Others are true process gaps, where nobody requested the authorization before the visit. Those are harder to recover and are best prevented at scheduling.',
    ],
    causes: [
      { title: 'Authorization number missing', text: 'An authorization existed but was not entered on the claim (for example, item 23 of the CMS-1500 or the 837P REF segment).' },
      { title: 'Authorization never requested', text: 'The service was scheduled without checking whether the payer requires authorization.' },
      { title: 'Code or date mismatch', text: 'The service performed differs from the code that was authorized, or falls outside the authorized dates.' },
      { title: 'Wrong provider or location', text: 'The authorization was issued for a different rendering provider or facility.' },
      { title: 'Coverage changed', text: 'The patient changed plans and the new payer has its own authorization rules.' },
    ],
    remarks: [
      { code: 'N54', meaning: 'Claim information is inconsistent with pre-certified/authorized services.' },
      { code: 'M62', meaning: 'Missing/incomplete/invalid treatment authorization code.' },
    ],
    fix: [
      { title: 'Search for an authorization', text: 'Check the payer portal and your records for an approval covering the patient, code, provider and date.' },
      { title: 'If it exists', text: 'Send a corrected claim with the authorization number in the right field.' },
      { title: 'If the code changed', text: 'Ask the payer to update the authorization to the code performed, then resubmit.' },
      { title: 'If none exists', text: 'Ask whether the payer allows retro-authorization and request it with clinical notes.' },
      { title: 'Appeal when justified', text: 'Appeal urgent or emergency services, or cases where the payer gave wrong information, with documentation.' },
    ],
    appeal: [
      'Appeal when the service was emergent, when the payer\'s own representative said no authorization was needed (note the call reference), or when an approval exists but was not linked to the claim.',
      'Include the clinical notes and any call reference numbers or portal screenshots.',
      'Note that CO-198 is different: it means the authorization was exceeded (for example more visits or units than approved).',
    ],
    prevent: [
      'Check authorization requirements by payer and CPT code at scheduling, not at check-in.',
      'Track authorization numbers, approved codes, units and dates, and link them to the visit in your system.',
      'Re-check authorization when the planned procedure changes.',
    ],
    faqs: [
      { question: 'What does denial code CO-197 mean?', answer: 'CO-197 means precertification, authorization, notification or pre-treatment was absent: the payer has no required authorization on record for the service billed.' },
      { question: 'How do I fix a CO-197 denial?', answer: 'If an authorization was obtained, send a corrected claim with the authorization number. If not, ask the payer about retro-authorization, and appeal urgent services with clinical documentation.' },
      { question: 'What is the difference between CO-197 and CO-198?', answer: 'CO-197 means the authorization is absent. CO-198 means an authorization exists but the service exceeded it, such as more units or visits than were approved.' },
      { question: 'Can I bill the patient for a missing authorization?', answer: 'No. CO-197 uses the Contractual Obligation group code, so the provider cannot transfer the amount to the patient.' },
    ],
    relatedCodes: ['co-50', 'co-16', 'co-109', 'co-242', 'co-198', 'co-288', 'co-95'],
  },

  // ------------------------------------------------------------------ PR-2
  {
    slug: 'pr-2',
    code: 'PR-2',
    carc: '2',
    group: 'PR',
    name: 'Coinsurance amount',
    official: 'Coinsurance Amount.',
    definition:
      'Code PR-2 means the payer applied the patient\'s coinsurance, the percentage of the allowed amount the patient shares under the plan, so the patient owes that amount; it is not a denial, and the practice should bill the patient or a secondary payer rather than appeal.',
    seoTitle: 'PR-2 Denial Code in Medical Billing: Coinsurance Meaning',
    seoDescription:
      'PR-2 in medical billing means coinsurance: the patient’s percentage of the allowed amount. It is not a denial. How to bill secondary first, then the patient.',
    glance: [
      { label: 'Group code', value: 'PR (Patient Responsibility)' },
      { label: 'Bill the patient?', value: 'Yes (after any secondary payer)' },
      { label: 'Usual fix', value: 'Bill secondary insurance, then the patient' },
      { label: 'Appeal needed?', value: 'No (unless coinsurance was applied in error)' },
    ],
    intro: [
      'PR-2 is a patient-responsibility adjustment, not a denial. The payer processed the claim, calculated the allowed amount, paid its share and reported the patient\'s share as coinsurance with CARC 2. Coinsurance is a percentage of the allowed amount, for example 20% for most services under Medicare Part B once the Part B deductible is met.',
      'Because coinsurance is a percentage, PR-2 amounts grow with the cost of the service, so they can be large for surgery, imaging and infusions. Many patients have a secondary plan or Medicare supplement that covers some or all of it, so the order of billing matters before a statement goes to the patient.',
    ],
    causes: [
      { title: 'Plan coinsurance applies', text: 'The plan pays a set percentage of the allowed amount and the patient pays the rest, up to the plan\'s out-of-pocket maximum.' },
      { title: 'Deductible already met', text: 'Once the deductible is met, many plans move from deductible (PR-1) to coinsurance (PR-2) for the same kind of service.' },
      { title: 'Medicare Part B cost sharing', text: 'For most Part B services, the patient owes 20% of the Medicare-approved amount after the Part B deductible.' },
      { title: 'Out-of-network benefits', text: 'Many plans apply a higher coinsurance percentage for out-of-network services.' },
      { title: 'Service-specific cost sharing', text: 'Some plans set different coinsurance for categories such as imaging, outpatient surgery or therapy.' },
    ],
    fix: [
      { title: 'Post to patient responsibility', text: 'Move the PR-2 amount from insurance A/R to the patient balance, linked to the claim and date of service.' },
      { title: 'Bill the secondary payer', text: 'If the patient has secondary coverage or a Medicare supplement, send the secondary claim with the primary payer\'s payment information before billing the patient. Some secondary claims cross over automatically.' },
      { title: 'Check the math', text: 'Confirm the coinsurance matches the plan percentage applied to the allowed amount, not to your billed charge.' },
      { title: 'Send a clear statement', text: 'Show the date of service, allowed amount, what insurance paid and that the balance is coinsurance.' },
      { title: 'Offer payment options', text: 'Card on file, online payment and payment plans help with larger coinsurance balances.' },
    ],
    appeal: [
      'Only question PR-2 when it looks wrong: for example a preventive service that should have no cost sharing, a coinsurance percentage that does not match the plan, or a patient who has already reached the out-of-pocket maximum. Ask the payer to reprocess with the correct benefit.',
    ],
    prevent: [
      'Check the coinsurance percentage, remaining deductible and out-of-pocket maximum during eligibility verification.',
      'Give patients a cost estimate before higher-cost services and explain coinsurance in plain language.',
      'Capture all secondary coverage at registration so coinsurance goes to the secondary payer first.',
      'Collect a deposit toward expected coinsurance when your financial policy allows it.',
    ],
    faqs: [
      { question: 'What does PR-2 mean on an EOB?', answer: 'PR-2 means coinsurance amount: the patient\'s share of the allowed amount under the plan, reported as patient responsibility.' },
      { question: 'Is PR-2 a denial?', answer: 'No. The claim was processed and the payer paid its share. PR-2 shows the portion the patient owes as coinsurance.' },
      { question: 'Can I bill the patient for PR-2?', answer: 'Yes. PR stands for Patient Responsibility. Bill any secondary insurance first, then send the patient a statement for the remaining amount.' },
      { question: 'What is the difference between PR-1, PR-2 and PR-3?', answer: 'PR-1 is the deductible, PR-2 is coinsurance (a percentage of the allowed amount) and PR-3 is a copayment (a fixed dollar amount). All three are patient responsibility.' },
      { question: 'Does a Medicare supplement pay PR-2 amounts?', answer: 'Often, yes. Many Medigap plans cover some or all of the Part B coinsurance, so bill the supplement, or confirm the claim crossed over, before billing the patient.' },
      { question: 'What does PR 2 mean in medical billing?', answer: 'In medical billing, PR 2 is group code PR (Patient Responsibility) with reason code 2 (coinsurance amount). It tells you the payer paid its share and the remaining percentage belongs to the patient or a secondary plan.' },
      { question: 'Can coinsurance be collected before the claim is paid?', answer: 'Yes, as an estimate. Use the coinsurance percentage, remaining deductible and out-of-pocket maximum from the eligibility check, collect a deposit if your financial policy allows it, and settle the difference when the PR-2 remittance arrives.' },
    ],
    relatedCodes: ['pr-1', 'pr-3', 'co-45'],
  },

  // ------------------------------------------------------------------ PR-3
  {
    slug: 'pr-3',
    code: 'PR-3',
    carc: '3',
    group: 'PR',
    name: 'Copayment amount',
    official: 'Co-payment Amount.',
    definition:
      'Code PR-3 means the payer subtracted the patient\'s copayment, a fixed dollar amount set by the plan, from its payment, so the patient owes that amount; it is not a denial, and it is best collected at check-in.',
    seoTitle: 'PR-3 Denial Code: Copay Meaning, Posting & Collection',
    seoDescription:
      'PR-3 means copayment: a fixed amount the patient owes under the plan. It is not a denial. How to post PR-3, match it to the copay collected and avoid rebilling.',
    glance: [
      { label: 'Group code', value: 'PR (Patient Responsibility)' },
      { label: 'Bill the patient?', value: 'Yes (if not collected at the visit)' },
      { label: 'Usual fix', value: 'Apply the copay collected, or bill the patient' },
      { label: 'Appeal needed?', value: 'No (unless the copay was applied in error)' },
    ],
    intro: [
      'PR-3 is a patient-responsibility adjustment, not a denial. The payer processed the claim and reduced its payment by the copayment the plan requires for that type of visit, such as a primary care visit, a specialist visit or urgent care.',
      'Unlike coinsurance, a copay is a fixed amount that the patient usually knows from their insurance card or plan documents. That makes PR-3 the easiest patient balance to collect up front. When it is not collected at check-in, it turns into a small statement balance that costs more to collect than many practices realize.',
    ],
    causes: [
      { title: 'Plan copay for the visit type', text: 'The plan sets a fixed copay for office visits, specialist visits, urgent care or other service types.' },
      { title: 'Specialist copay applied', text: 'The visit was processed under the specialist benefit, which often has a higher copay than primary care.' },
      { title: 'Copay plus other cost sharing', text: 'Some plans apply a copay and also deductible or coinsurance to other services on the same claim.' },
      { title: 'Copay not collected at the visit', text: 'The copay was not collected at check-in, so it now shows as an open patient balance.' },
    ],
    fix: [
      { title: 'Match the copay collected', text: 'If the copay was collected at the visit, apply that payment to the PR-3 amount so the patient is not billed twice.' },
      { title: 'Refund overpayments', text: 'If the patient paid more than the PR-3 amount, refund or apply the credit according to your policy.' },
      { title: 'Bill the secondary payer', text: 'If the patient has secondary coverage that pays copays, send it the claim with the primary payment details first.' },
      { title: 'Bill the patient', text: 'Send a statement for any copay that was not collected, showing the date of service and that it is the plan copay.' },
    ],
    appeal: [
      'Only question PR-3 when the copay looks wrong, for example a specialist copay on a primary care visit, a copay on a preventive visit that should have no cost sharing, or a copay that does not match the plan. Ask the payer to reprocess with the correct benefit.',
    ],
    prevent: [
      'Verify the copay for the visit type during eligibility checks before the visit.',
      'Collect copays at check-in, before the patient is seen, as a standard front-desk step.',
      'Make sure visits are scheduled and registered under the right provider type so the correct copay is quoted.',
      'Offer card-on-file and contactless payment to make collection quick.',
    ],
    faqs: [
      { question: 'What does PR-3 mean on an EOB?', answer: 'PR-3 means copayment amount: a fixed amount the patient owes for the service under the plan, reported as patient responsibility.' },
      { question: 'Is PR-3 a denial?', answer: 'No. The claim was processed and paid, minus the copay the plan requires the patient to pay.' },
      { question: 'Can I bill the patient for PR-3?', answer: 'Yes. PR stands for Patient Responsibility. If the copay was already collected at the visit, apply it instead of billing again.' },
      { question: 'What is the difference between a copay and coinsurance?', answer: 'A copay (PR-3) is a fixed dollar amount. Coinsurance (PR-2) is a percentage of the allowed amount, so it changes with the cost of the service.' },
      { question: 'Why does PR-3 appear if the copay was paid at the visit?', answer: 'The payer always reports the copay on the remittance, even when the patient already paid it. Match the PR-3 amount to the payment collected at check-in instead of sending a new bill.' },
      { question: 'What if the PR-3 amount differs from the copay collected?', answer: 'If the patient paid more than the PR-3 amount, refund or credit the difference. If they paid less, bill the remaining balance. If the copay itself looks wrong for the visit type, ask the payer to reprocess.' },
    ],
    relatedCodes: ['pr-1', 'pr-2', 'co-45'],
  },

  // ------------------------------------------------------------------ CO-24
  {
    slug: 'co-24',
    code: 'CO-24',
    carc: '24',
    group: 'CO',
    name: 'Covered under capitation or a managed care plan',
    official: 'Charges are covered under a capitation agreement/managed care plan.',
    definition:
      'Denial code CO-24 means the payer will not pay the service fee-for-service because it is covered by a capitation agreement or a managed care plan; if you are paid by capitation the line is written off, and if the patient belongs to a different plan the claim must be sent there.',
    seoTitle: 'CO-24 Denial Code: Meaning, Capitation & How to Fix It',
    seoDescription:
      'CO-24 means the service is covered by capitation or a managed care plan. When to write it off, when to bill the Medicare Advantage plan, how to appeal.',
    glance: [
      { label: 'Group code', value: 'CO (Contractual Obligation)' },
      { label: 'Bill the patient?', value: 'No' },
      { label: 'Usual fix', value: 'Write off under capitation, or bill the correct plan' },
      { label: 'Appeal needed?', value: 'Only if the service is carved out of capitation' },
    ],
    intro: [
      'Under a capitation agreement, a payer pays a provider a fixed amount per member, usually each month, to cover a defined set of services, whether or not the patient comes in. Claims for those services are still submitted, often as encounter data, but each line is adjusted to zero with CO-24 because it has already been paid through the capitation payment.',
      'CO-24 also appears when a payer sees that the patient is enrolled in a managed care plan that is responsible for the service. A common example is a claim sent to Original Medicare for a patient enrolled in a Medicare Advantage plan. In that case the claim needs to go to the plan, so the fix is a routing fix, much like CO-109.',
    ],
    causes: [
      { title: 'Service included in capitation', text: 'The practice has a capitated contract and the service is one the capitation payment covers.' },
      { title: 'Patient enrolled in a managed care plan', text: 'The patient is in a Medicare Advantage or Medicaid managed care plan, and the claim went to Original Medicare or fee-for-service Medicaid.' },
      { title: 'Patient assigned to another provider', text: 'In some HMO-style plans the patient is assigned to a different primary care provider, who holds the capitation.' },
      { title: 'Carve-out service billed under capitation', text: 'A service that the contract pays fee-for-service was processed as if it were included in the capitation.' },
      { title: 'Outdated registration', text: 'The insurance on file was not updated after the patient enrolled in a managed care plan.' },
    ],
    fix: [
      { title: 'Check the patient\'s coverage', text: 'Run an eligibility check for the date of service to confirm the plan, product and assigned provider.' },
      { title: 'Check your contract', text: 'If you are capitated for this patient, confirm whether the service is included in the capitation or carved out for separate payment.' },
      { title: 'Write off included services', text: 'When the service is covered by your capitation, post the CO-24 amount as a contractual adjustment. It cannot be billed to the patient.' },
      { title: 'Rebill the correct plan', text: 'When the patient belongs to another managed care plan, update registration and send a new claim to that plan within its filing limit.' },
      { title: 'Dispute carve-outs', text: 'When the contract pays the service fee-for-service, ask the payer to reprocess and cite the contract section.' },
    ],
    appeal: [
      'Appeal or request reprocessing only when the contract shows the service is carved out of capitation, or when the patient was not enrolled in the managed care plan on the date of service. Attach the contract language or the eligibility response.',
      'Do not appeal CO-24 for services the capitation already covers; the payment was made through the capitation.',
    ],
    prevent: [
      'Verify eligibility before every visit and note Medicare Advantage, Medicaid managed care and HMO enrollment.',
      'Keep a list of which services are included in each capitated contract and which are carved out.',
      'Check that patients are assigned to your practice in capitated plans, and request reassignment when needed.',
      'Reconcile monthly capitation payments against the member rosters the payer sends.',
    ],
    faqs: [
      { question: 'What does denial code CO-24 mean?', answer: 'CO-24 means the charges are covered under a capitation agreement or a managed care plan, so the payer does not pay the service separately on this claim.' },
      { question: 'How do I fix a CO-24 denial?', answer: 'Check the patient\'s coverage and your contract. If the service is included in your capitation, write it off. If the patient belongs to another managed care plan, bill that plan. If the service is carved out, ask the payer to reprocess.' },
      { question: 'Can I bill the patient for CO-24?', answer: 'No. CO-24 uses the Contractual Obligation group code, so the amount cannot be billed to the patient. Any copay the plan requires is reported separately.' },
      { question: 'Why do capitated claims still need to be submitted?', answer: 'Payers use encounter data from these claims to track care, quality measures and risk adjustment, and many capitated contracts require it even though the lines pay zero.' },
      { question: 'What is the difference between CO-24 and CO-109?', answer: 'CO-24 says the service is covered under a capitation agreement or managed care plan. CO-109 says the claim must go to a different payer or contractor. Both can appear when a patient is in a managed care plan and the claim went to the wrong payer.' },
      { question: 'What does CO-24 mean on a Medicare remittance?', answer: 'On an Original Medicare remittance, CO-24 usually means the patient was enrolled in a Medicare Advantage plan on the date of service. Check eligibility and send the claim to the Medicare Advantage plan instead.' },
      { question: 'Can a CO-24 denial be appealed?', answer: 'Only in two cases: the service is carved out of your capitation contract, or the patient was not enrolled in the managed care plan on the date of service. Attach the contract language or the eligibility response.' },
    ],
    relatedCodes: ['co-109', 'co-45', 'co-22', 'co-256'],
  },

  // ------------------------------------------------------------------ CO-59
  {
    slug: 'co-59',
    code: 'CO-59',
    carc: '59',
    group: 'CO',
    name: 'Multiple or concurrent procedure reduction',
    official: 'Processed based on multiple or concurrent procedure rules. (For example multiple surgery or diagnostic imaging, concurrent anesthesia.)',
    definition:
      'Code CO-59 means the payer reduced payment for a procedure under its multiple-procedure or concurrent-procedure rules, such as paying the second surgery or imaging study at a lower rate; it is usually a correct contractual reduction, and only worth disputing when the codes were ranked or reduced incorrectly.',
    seoTitle: 'CO-59 Denial Code: Multiple Procedure Reduction Meaning',
    seoDescription:
      'CO-59 (“59-Rdcd/denied, mult concurrnt px rules”) means payment was reduced under multiple procedure rules. How it works and when to dispute.',
    glance: [
      { label: 'Group code', value: 'CO (Contractual Obligation)' },
      { label: 'Bill the patient?', value: 'No' },
      { label: 'Usual fix', value: 'Verify the reduction, then post as contractual' },
      { label: 'Appeal needed?', value: 'Only when the reduction was applied wrongly' },
    ],
    intro: [
      'When more than one procedure is performed in the same session, payers usually do not pay each one at the full rate, because some of the work, such as preparation and recovery, overlaps. CO-59 is how the remittance reports that reduction. Under the Medicare Physician Fee Schedule, for example, multiple surgeries are generally paid at 100% for the highest-valued procedure and 50% for each additional one, and multiple-procedure payment reductions also apply to certain diagnostic imaging and therapy services.',
      'CARC 59 also covers concurrent procedure rules, most often in anesthesia, where an anesthesiologist medically directs several cases at the same time and payment for each case is adjusted. Do not confuse CARC 59 with modifier 59: the modifier marks a distinct procedural service, while the reason code reports a payment reduction.',
    ],
    causes: [
      { title: 'Multiple surgery rules', text: 'Two or more surgical procedures in the same session, with the additional procedures paid at a reduced rate.' },
      { title: 'Diagnostic imaging reductions', text: 'Several imaging studies in the same session, with reductions applied to the additional studies.' },
      { title: 'Concurrent anesthesia', text: 'Anesthesia cases medically directed at the same time, with payment adjusted for concurrency.' },
      { title: 'Therapy or other payer reductions', text: 'Payer policies that reduce payment for additional units or services in the same day.' },
      { title: 'Ranking errors', text: 'The payer, or the claim, ranked the procedures in the wrong order so the full rate went to a lower-valued code.' },
      { title: 'Codes exempt from reduction', text: 'Add-on codes or codes the fee schedule exempts from multiple-procedure rules were reduced anyway.' },
    ],
    fix: [
      { title: 'Identify the reduced lines', text: 'Find which lines carry CARC 59 and how much each one was reduced.' },
      { title: 'Check the payer rules', text: 'Look up the multiple-procedure indicator for each code in the Medicare fee schedule, or the payer\'s reimbursement policy, to see which reduction should apply.' },
      { title: 'Check the ranking', text: 'Confirm that the highest-valued procedure was paid at the full rate and that exempt codes, such as add-on codes, were not reduced.' },
      { title: 'Post or dispute', text: 'If the reduction is correct, post it as a contractual adjustment. If not, request reprocessing with the fee schedule or policy that shows the correct calculation.' },
      { title: 'Review the coding', text: 'Make sure the procedures and modifiers on the claim reflect what was done, since modifier errors can change how reductions apply.' },
    ],
    appeal: [
      'Dispute only when the reduction does not follow the fee schedule or the payer\'s published policy, for example when the wrong code was paid at the full rate or an exempt code was reduced.',
      'Attach the fee schedule indicators or policy section and a short calculation showing the expected payment by line.',
      'Do not appeal a correctly applied reduction; it reflects the payment rules in your contract or the fee schedule.',
    ],
    prevent: [
      'Load multiple-procedure rules by payer so your billing system calculates expected payment for each line.',
      'List procedures in the order your payers expect, usually the highest-valued procedure first, when payer rules call for it.',
      'Review contracts for multiple-procedure terms, since commercial payers can differ from Medicare.',
      'Track CO-59 variances by payer to catch systematic ranking or reduction errors.',
    ],
    faqs: [
      { question: 'What does denial code CO-59 mean?', answer: 'CO-59 means the payer processed the service under multiple or concurrent procedure rules, so payment for one or more procedures was reduced. Examples are multiple surgeries, multiple imaging studies and concurrent anesthesia.' },
      { question: 'Is CO-59 a denial?', answer: 'Usually not. The service was paid, but at a reduced amount because other procedures were performed in the same session.' },
      { question: 'Is CARC 59 the same as modifier 59?', answer: 'No. Modifier 59 tells the payer a procedure was distinct from another service. CARC 59 is a reason code that explains a payment reduction under multiple or concurrent procedure rules.' },
      { question: 'Can I bill the patient for CO-59?', answer: 'No. CO-59 uses the Contractual Obligation group code, so the reduction is written off.' },
      { question: 'When should I dispute a CO-59 reduction?', answer: 'When the reduction does not match the fee schedule or payer policy, for example when the highest-valued procedure was reduced instead of a lower-valued one, or an exempt code was reduced.' },
      { question: 'What does “59-Rdcd/denied, mult concurrnt px rules” mean?', answer: 'It is the shortened text many billing systems show for reason code 59: the charge was reduced or denied under multiple or concurrent procedure rules. It is the same as CO-59 on the remittance.' },
      { question: 'How much does Medicare reduce under multiple procedure rules?', answer: 'For surgery, Medicare usually pays the highest-valued procedure at 100% of the fee schedule and other eligible procedures in the same session at 50%. For imaging, the technical component of additional studies is reduced. The multiple-procedure indicator on the fee schedule shows which rule applies to each code.' },
    ],
    relatedCodes: ['co-45', 'co-97', 'co-4', 'co-231'],
  },

  // ------------------------------------------------------------------ CO-96
  {
    slug: 'co-96',
    code: 'CO-96',
    carc: '96',
    group: 'CO',
    name: 'Non-covered charges',
    official: 'Non-covered charge(s). At least one Remark Code must be provided.',
    definition:
      'Denial code CO-96 means the payer considers the service not covered under the patient\'s plan, and the remark code sent with it explains why; the provider cannot bill the patient unless liability was properly shifted, for example with a valid advance notice, so the fix is to read the remark code and correct, appeal or write off.',
    seoTitle: 'CO-96 Denial Code: Non-Covered Charges and How to Fix',
    seoDescription:
      'CO-96 means non-covered charges. How to read the remark code, when the patient can be billed, how CO-96 differs from CO-50, and how to prevent it.',
    glance: [
      { label: 'Group code', value: 'CO (PR when the patient is liable)' },
      { label: 'Bill the patient?', value: 'Not when CO; possibly when PR' },
      { label: 'Usual fix', value: 'Read the remark code, then correct, appeal or write off' },
      { label: 'Appeal needed?', value: 'When the service is covered under the plan' },
    ],
    intro: [
      'CO-96 is a broad non-coverage denial. The payer is saying the service is not a covered benefit for this patient, for this plan or in these circumstances. X12 requires at least one remark code with CARC 96, and that remark code is the starting point: it may point to a benefit exclusion, a plan limitation, a provider type the plan does not cover, or another reason.',
      'CO-96 differs from a medical-necessity denial (CO-50). With CO-50, the service can be covered but the documentation did not meet the criteria. With CO-96, the payer is saying it does not cover the service at all, or not under these conditions. When the group code is CO, the provider is liable; when the patient agreed in advance to pay, payers may report it as PR-96 instead.',
    ],
    causes: [
      { title: 'Plan benefit exclusion', text: 'The patient\'s plan excludes the service, such as some cosmetic, routine or elective services.' },
      { title: 'Statutory exclusion', text: 'For Medicare, some services are excluded by law, such as most routine physical exams, routine foot care and cosmetic surgery.' },
      { title: 'Provider or setting not covered', text: 'The plan does not cover the service from that provider type, or in that place of service.' },
      { title: 'Wrong code for a covered service', text: 'A covered service was billed with a code the plan does not cover, such as a code the payer wants billed another way.' },
      { title: 'Coverage ended or changed', text: 'The service is not part of the benefits the patient had on the date of service.' },
    ],
    remarks: [
      { code: 'N130', meaning: 'Consult plan benefit documents/guidelines for information about restrictions for this service.' },
    ],
    fix: [
      { title: 'Read the remark code', text: 'Find the RARC sent with CARC 96; it explains why the payer considers the service non-covered.' },
      { title: 'Check the benefits', text: 'Review the patient\'s plan benefits or, for Medicare, the coverage rules for the service.' },
      { title: 'Check the coding', text: 'Make sure the procedure, diagnosis, place of service and modifiers describe the service correctly. If they were wrong, send a corrected claim.' },
      { title: 'Check for a signed notice', text: 'If the patient signed a valid advance notice or financial waiver before the service, and the claim showed it where required, ask whether the line should be reprocessed as patient responsibility.' },
      { title: 'Appeal or write off', text: 'Appeal when the plan covers the service. Otherwise, post the CO-96 amount as a write-off; it cannot be billed to the patient.' },
    ],
    appeal: [
      'Appeal when the plan documents show the service is covered for this patient. Quote the benefit language and attach it.',
      'Include the clinical notes if the coverage depends on the patient\'s condition.',
      'For Medicare, a valid Advance Beneficiary Notice matters for services that may be denied as not reasonable and necessary. For statutorily excluded services an ABN is not required, but it can be used as a courtesy notice.',
    ],
    prevent: [
      'Check benefits for services that plans often exclude before scheduling them.',
      'Give patients a written notice and cost estimate for services the plan may not cover, and get a signature before the service.',
      'Use the correct modifiers for Medicare notices (GA, GX, GY, GZ) when they apply.',
      'Track CO-96 by remark code and payer to find recurring benefit or coding gaps.',
    ],
    faqs: [
      { question: 'What is PR-96?', answer: 'PR-96 is the same reason code 96 (non-covered charges) reported with group code PR, patient responsibility. The payer does not cover the service and has assigned the amount to the patient, usually because the patient was told in advance or the plan rules allow it. Check the remark code, then bill the patient under your financial policy.' },
      { question: 'What does denial code CO-96 mean?', answer: 'CO-96 means non-covered charges: the payer does not cover the service under the patient\'s plan or in the circumstances billed. The remark code sent with it gives the reason.' },
      { question: 'How do I fix a CO-96 denial?', answer: 'Read the remark code, check the patient\'s benefits and the coding. Correct and resubmit if the coding was wrong, appeal if the plan covers the service, and otherwise write off the line.' },
      { question: 'Can I bill the patient for CO-96?', answer: 'Not when the group code is CO. If the patient agreed in writing before the service to pay for a non-covered service, the payer may report the line as PR-96, and the patient can then be billed.' },
      { question: 'What is the difference between CO-96 and CO-50?', answer: 'CO-50 means the service was not considered medically necessary based on the diagnosis and documentation. CO-96 means the service is not covered under the plan at all, or not under these conditions.' },
    ],
    relatedCodes: ['co-50', 'co-11', 'co-197'],
  },

  // ------------------------------------------------------------------ CO-151
  {
    slug: 'co-151',
    code: 'CO-151',
    carc: '151',
    group: 'CO',
    name: 'Units or frequency not supported',
    official: 'Payment adjusted because the payer deems the information submitted does not support this many/frequency of services.',
    definition:
      'Denial code CO-151 means the payer decided the claim does not support the number of units or the frequency of the service billed, often because of a Medicare Medically Unlikely Edit (MUE) or a payer frequency limit; it is fixed by correcting the units, or by appealing with records that support the extra units.',
    seoTitle: 'CO-151 Denial Code: Meaning, MUE Units & How to Fix It',
    seoDescription:
      'CO-151 means the payer does not accept the units or frequency billed, often due to a Medicare MUE. How to correct units, use modifiers and appeal.',
    glance: [
      { label: 'Group code', value: 'CO (Contractual Obligation)' },
      { label: 'Bill the patient?', value: 'No' },
      { label: 'Usual fix', value: 'Correct units, or appeal with documentation' },
      { label: 'Appeal needed?', value: 'When the units were truly provided and necessary' },
    ],
    intro: [
      'CO-151 is about quantity. The payer accepts that the service can be paid, but not as many units, or not as often, as the claim shows. For Medicare claims, the most common source is a Medically Unlikely Edit (MUE), which sets the maximum units of a code that a provider would report for one patient on one date of service. Commercial payers apply their own unit and frequency limits.',
      'Many CO-151 denials are data entry problems, such as units entered as minutes or a dose billed in the wrong unit of measure. Others are real cases where a patient needed more than the usual amount of a service. For Medicare MUE denials, CMS has said an Advance Beneficiary Notice does not shift liability to the patient, so the amount cannot be billed to the patient.',
    ],
    causes: [
      { title: 'Units over the MUE', text: 'The units billed for a code on one date exceed the Medicare MUE value for that code.' },
      { title: 'Unit-of-measure errors', text: 'Drug units billed in milligrams instead of the HCPCS unit, or time-based codes billed in minutes instead of units.' },
      { title: 'Frequency limits', text: 'The service was repeated sooner than the payer\'s policy allows, such as a test limited to once per year.' },
      { title: 'Bilateral or repeat services reported wrongly', text: 'Bilateral or repeat procedures reported in a way the payer counts as too many units on one line.' },
      { title: 'Units split across lines incorrectly', text: 'Units reported on several lines without the modifiers that show they were separate services, where the edit allows it.' },
    ],
    remarks: [
      { code: 'N362', meaning: 'The number of Days or Units of Service exceeds our acceptable maximum.' },
    ],
    fix: [
      { title: 'Check the units', text: 'Compare the units billed with the documentation and the code descriptor, including the HCPCS unit for drugs and time rules for timed codes.' },
      { title: 'Check the limit', text: 'Look up the MUE value for the code and its adjudication indicator, or the payer\'s frequency policy.' },
      { title: 'Correct data entry errors', text: 'If the units were wrong, send a corrected claim with the right units.' },
      { title: 'Report separate services correctly', text: 'If services were truly separate (for example a different site or session) and the edit allows it, report them as the payer requires, with supported modifiers.' },
      { title: 'Appeal supported units', text: 'If the patient needed and received more units than the limit, appeal with the records that show why.' },
    ],
    appeal: [
      'Appeal when the documentation shows the units were provided and medically necessary, for example a higher drug dose or an unusual number of lesions treated. Attach the notes, orders and administration records.',
      'Explain in the letter why this case differs from the usual one, since unit limits are based on what is typical.',
      'Do not split units across lines or add modifiers just to get around an edit; that creates compliance risk.',
    ],
    prevent: [
      'Load MUE values and payer frequency limits into your claim scrubber.',
      'Set up drug billing to convert doses into the correct HCPCS units.',
      'Check frequency limits before scheduling services that payers restrict, such as screening tests.',
      'Review CO-151 denials by code to find charge-entry or template errors.',
    ],
    faqs: [
      { question: 'What does denial code CO-151 mean?', answer: 'CO-151 means the payer deems the information submitted does not support the number or frequency of services billed, so payment was adjusted.' },
      { question: 'Is CO-151 related to Medically Unlikely Edits?', answer: 'Often, yes. For Medicare claims, services that exceed an MUE are commonly denied with CARC 151. Commercial payers also use it for their own unit and frequency limits.' },
      { question: 'How do I fix a CO-151 denial?', answer: 'Check the units against the documentation and the code rules. Send a corrected claim if the units were wrong, or appeal with records if the extra units were truly provided and necessary.' },
      { question: 'Can I bill the patient for CO-151?', answer: 'No. CO-151 uses the Contractual Obligation group code. For Medicare MUE denials, CMS has said an ABN does not shift liability to the patient.' },
      { question: 'Can a modifier fix a CO-151 denial?', answer: 'Only when the services were truly separate. For MUEs applied per claim line, units performed on different sites or sessions can be reported on separate lines with the right anatomic modifiers or modifier 59/XS. For MUEs applied per date of service, a modifier does not help; correct the units or appeal with records.' },
      { question: 'What is the difference between CO-151 and CO-119?', answer: 'CO-151 means the units or frequency on this claim are not supported. CO-119 means the patient has reached the benefit maximum for the time period, such as a yearly visit limit.' },
    ],
    relatedCodes: ['co-50', 'co-4', 'co-97', 'co-150', 'co-222'],
  },

  // ------------------------------------------------------------------ CO-252
  {
    slug: 'co-252',
    code: 'CO-252',
    carc: '252',
    group: 'CO',
    name: 'Attachment or other documentation required',
    official: 'An attachment/other documentation is required to adjudicate this claim/service. At least one Remark Code must be provided.',
    definition:
      'Denial code CO-252 means the payer needs an attachment or other documentation, such as medical records or an invoice, before it can decide the claim; the remark code names what is missing, and the fix is to send that documentation the way the payer asks, within its deadline.',
    seoTitle: 'CO-252 Denial Code: Attachment or Documentation Required',
    seoDescription:
      'CO-252 means the payer needs an attachment or documentation to process the claim. How to read the remark code, what to send, and prevention.',
    glance: [
      { label: 'Group code', value: 'CO (Contractual Obligation)' },
      { label: 'Bill the patient?', value: 'No' },
      { label: 'Usual fix', value: 'Send the requested documentation' },
      { label: 'Appeal needed?', value: 'Sometimes, depending on the payer process' },
    ],
    intro: [
      'CO-252 tells you the payer cannot finish processing the claim without more paperwork. X12 requires at least one remark code with CARC 252, and the remark code tells you what the payer wants, such as the medical record for the service, an operative report, an invoice for a supply or drug, or a consent form.',
      'Payers handle CO-252 in different ways. Some deny the claim and expect a resubmission or appeal with the documents attached; others send a separate records request and reprocess when the documents arrive. Read the remittance and any letter carefully, because sending the right documents to the wrong place or after the deadline usually means starting over.',
    ],
    causes: [
      { title: 'Payer policy requires records', text: 'The payer\'s policy requires documentation for the code, such as unlisted procedures or services with modifier 22.' },
      { title: 'Unlisted codes', text: 'An unlisted procedure code was billed without a description and the operative or procedure note.' },
      { title: 'Invoice needed for pricing', text: 'A drug, implant or supply without a set price needs an invoice so the payer can price it.' },
      { title: 'Attachment indicated but not received', text: 'The claim said documentation would follow, but it never reached the payer or could not be matched to the claim.' },
      { title: 'Prepayment review', text: 'The payer selected the claim for review and needs records before paying.' },
    ],
    remarks: [
      { code: 'M127', meaning: 'Missing patient medical record for this service.' },
      { code: 'N706', meaning: 'Missing documentation.' },
    ],
    fix: [
      { title: 'Read the remark code', text: 'Find the RARC on the line and any payer letter to see exactly which documents are required.' },
      { title: 'Gather the documents', text: 'Pull the complete, signed record for the date of service, plus any invoice, report or form named in the request.' },
      { title: 'Check the documentation', text: 'Make sure the records support the codes, units and modifiers billed before sending them.' },
      { title: 'Send them the way the payer asks', text: 'Use the payer\'s portal, fax cover sheet, electronic attachment process or mailing address, and include the claim number on every page or cover sheet.' },
      { title: 'Track the deadline', text: 'Note the response deadline and follow up until the claim is reprocessed.' },
    ],
    appeal: [
      'Appeal when the documentation was already sent and received, and include proof such as a portal confirmation or fax report.',
      'If the payer requires a new claim with attachments rather than an appeal, follow that process instead; check its provider manual.',
      'Send only the records for the date of service in question, and make sure they are complete and signed.',
    ],
    prevent: [
      'Keep a list of codes and payers that always need documentation, and attach it on the first submission.',
      'Use the claim\'s attachment indicator (the PWK segment on the 837) and send the attachment promptly with the matching control number.',
      'Make sure provider notes are signed and complete before claims go out.',
      'Respond to every records request quickly and log what was sent and when.',
    ],
    faqs: [
      { question: 'What does denial code CO-252 mean?', answer: 'CO-252 means an attachment or other documentation is required to adjudicate the claim or service. The remark code sent with it names what is needed.' },
      { question: 'How do I fix a CO-252 denial?', answer: 'Read the remark code and any payer letter, gather the requested records or invoice, and send them through the payer\'s required channel with the claim number, within its deadline.' },
      { question: 'What documents are usually requested with CO-252?', answer: 'Common requests are the medical record or progress note, operative reports for unlisted procedures, and invoices for drugs or supplies that need pricing.' },
      { question: 'Can I bill the patient for CO-252?', answer: 'No. CO-252 uses the Contractual Obligation group code. Send the documentation so the payer can process the claim.' },
      { question: 'What is the difference between CO-252 and CO-16?', answer: 'CO-16 means the claim itself lacks information or has a billing error. CO-252 means the claim may be complete, but the payer needs separate documentation to decide it.' },
    ],
    relatedCodes: ['co-16', 'co-50', 'co-197', 'co-226'],
  },

  // ------------------------------------------------------------------ CO-119
  {
    slug: 'co-119',
    code: 'CO-119',
    carc: '119',
    group: 'PR',
    name: 'Benefit maximum reached',
    official: 'Benefit maximum for this time period or occurrence has been reached.',
    definition:
      'Denial code 119 means the patient has used up the benefit their plan allows for this service in the current period (for example a yearly visit limit); it is usually reported as PR-119, so the balance can often be billed to the patient if they were informed, unless the plan allows more visits through an exception or a new benefit period has started.',
    seoTitle: 'CO-119 / PR-119 Denial Code: Benefit Maximum Reached',
    seoDescription:
      'Code 119 means the plan’s benefit maximum for the period was reached. Why visit limits trigger it, when the patient can be billed, and how to prevent it.',
    glance: [
      { label: 'Group code', value: 'Usually PR (patient responsibility); CO if the contract says so' },
      { label: 'Bill the patient?', value: 'Often, if the plan and your policy allow it' },
      { label: 'Usual fix', value: 'Check benefits used; bill the patient or the next benefit period' },
      { label: 'Appeal needed?', value: 'Only if the count or the limit is wrong' },
    ],
    intro: [
      'Many health plans cap how much of a service they cover in a period: a number of physical therapy, chiropractic or behavioral health visits per year, a dollar maximum, or a limit per occurrence. When a claim pushes past that cap, the payer adjusts it with CARC 119.',
      'Whether the practice or the patient absorbs the amount depends on the group code and the plan. With PR-119 the payer is telling you the amount is the patient’s responsibility. With CO-119 the contract makes it the provider’s responsibility. In both cases the best protection is checking remaining benefits before the visit, not after the denial.',
    ],
    causes: [
      { title: 'Visit limit reached', text: 'The plan covers a set number of visits per year (common for therapy and behavioral health) and the patient has used them.' },
      { title: 'Dollar or unit maximum', text: 'The plan has a dollar or unit cap for the service, such as durable medical equipment or certain drugs.' },
      { title: 'Visits used at another provider', text: 'The patient used part of the benefit with a different practice earlier in the year, so your count is too low.' },
      { title: 'Benefit period mix-up', text: 'The plan year is not the calendar year, so the reset date was later than expected.' },
      { title: 'Payer counting error', text: 'The payer counted denied, duplicate or voided visits toward the limit.' },
    ],
    fix: [
      { title: 'Confirm the limit', text: 'Check the plan’s benefit for the service, the benefit period and how many visits or dollars were used, through the portal or the 271 eligibility response.' },
      { title: 'Check the payer’s count', text: 'Compare the payer’s count with your records and claims from other providers the patient mentions.' },
      { title: 'Correct errors', text: 'If the payer counted voided, denied or duplicate visits, ask them to reprocess with the right count.' },
      { title: 'Ask about exceptions', text: 'Some plans allow more visits with medical necessity review or a new authorization.' },
      { title: 'Bill or adjust', text: 'With PR-119, bill the patient under your financial policy. With CO-119, adjust the amount off as the contract requires.' },
    ],
    appeal: [
      'Appeal when the benefit was not actually used up: miscounted visits, a wrong benefit period, or a service that falls under a different benefit category.',
      'If the plan allows extra visits for medical necessity, send the request with progress notes showing measurable improvement and the treatment plan.',
    ],
    prevent: [
      'Check remaining visits or dollars at scheduling and again when a course of treatment is planned.',
      'Track visit counts per patient and payer, and warn patients before they reach the limit.',
      'Have patients sign a financial responsibility notice for visits beyond the plan limit, where your policy and payer rules allow it.',
      'Note the plan year reset date in the patient account.',
    ],
    faqs: [
      { question: 'What does denial code 119 mean?', answer: 'CARC 119 means the benefit maximum for this time period or occurrence has been reached: the patient has used up the coverage their plan allows for the service.' },
      { question: 'What is the difference between PR-119 and CO-119?', answer: 'With PR-119 the amount is the patient’s responsibility, so it can usually be billed to the patient. With CO-119 the provider’s contract makes the provider responsible, so it is adjusted off.' },
      { question: 'Can I bill the patient for a 119 denial?', answer: 'Usually yes when the group code is PR, under your financial policy and any payer rules. Telling the patient before the visit that the limit was reached avoids surprise bills.' },
      { question: 'How do I prevent 119 denials?', answer: 'Verify the remaining benefit before each course of treatment, track visit counts by payer, and request extra visits before the limit when the plan allows exceptions.' },
    ],
    relatedCodes: ['pr-1', 'co-96', 'co-151', 'co-273'],
  },

  // ------------------------------------------------------------------ CO-27 (and CO-26)
  {
    slug: 'co-27',
    code: 'CO-27',
    carc: '27',
    group: 'CO',
    name: 'Expenses incurred after coverage terminated',
    official: 'Expenses incurred after coverage terminated.',
    definition:
      'Denial code CO-27 ("Expenses incurred after coverage terminated.") means the patient’s coverage with this payer had ended before the date of service (its twin, CO-26, means coverage had not started yet); the fix is to find the coverage that was active on that date and bill it, or bill the patient if they had none.',
    seoTitle: 'CO-27 Denial Code Description: Coverage Terminated & Fix',
    seoDescription:
      'CO-27 denial code description: expenses incurred after coverage terminated (CO-26 is prior to coverage). How to check eligibility, rebill, and prevent.',
    glance: [
      { label: 'Group code', value: 'Usually CO (sometimes PR)' },
      { label: 'Bill the patient?', value: 'Only if no other coverage applied on that date' },
      { label: 'Usual fix', value: 'Verify eligibility for the date and bill the right payer' },
      { label: 'Appeal needed?', value: 'Only if the payer’s dates are wrong' },
    ],
    intro: [
      'CARC 27 tells you the payer has the patient on file, but their coverage ended before the date of service. Its counterpart, CARC 26 ("Expenses incurred prior to coverage."), means the coverage had not begun yet. Both are eligibility problems, not coding problems, so the claim itself is usually fine; it went to a payer that was not responsible on that date.',
      'These denials are common at the start of a year, after job changes, and when patients move between Medicaid, marketplace and employer plans. The fastest fix is an eligibility check for the exact date of service, followed by a new claim to the payer that was active then.',
    ],
    causes: [
      { title: 'Plan ended', text: 'The patient left a job, missed premiums or changed plans, and the old card was still on file.' },
      { title: 'New plan not started', text: 'A new plan begins on the first of the next month, but the visit happened before that date (CO-26).' },
      { title: 'Retroactive termination', text: 'The payer ended coverage retroactively, for example after unpaid marketplace premiums or a Medicaid redetermination.' },
      { title: 'Eligibility not rechecked', text: 'Eligibility was checked at the first visit but not at later visits.' },
      { title: 'Wrong subscriber or member ID', text: 'An old member ID or the wrong subscriber was billed.' },
    ],
    fix: [
      { title: 'Check eligibility for the date', text: 'Run an eligibility check (270/271 or portal) for the exact date of service, not today.' },
      { title: 'Find the active coverage', text: 'Ask the patient for any new or other coverage and confirm its effective dates.' },
      { title: 'Update registration', text: 'Correct the payer, member ID and effective dates in the practice-management system.' },
      { title: 'Bill the right payer', text: 'Send a new claim to the payer that was active on the date of service, within its filing limit.' },
      { title: 'Bill the patient if uninsured', text: 'If no coverage applied, bill the patient under your financial policy.' },
    ],
    appeal: [
      'Appeal or ask for reprocessing only when the payer’s eligibility dates are wrong. Attach the eligibility response, card or enrollment confirmation that shows active coverage on the date of service.',
      'For retroactive terminations, check your contract and state rules on recoupment and on payment for services already authorized.',
    ],
    prevent: [
      'Verify eligibility before every visit, and again at the start of each month and plan year.',
      'Ask patients at check-in whether their insurance has changed.',
      'Scan new insurance cards and record effective dates.',
      'Watch for Medicaid redetermination and marketplace premium grace-period notices in eligibility responses.',
    ],
    faqs: [
      { question: 'What is the CO-27 denial code description?', answer: 'The official X12 CARC 27 description is "Expenses incurred after coverage terminated." It tells the practice the patient’s plan with that payer had already ended before the date of service.' },
      { question: 'What does denial code CO-27 mean?', answer: 'CO-27 means expenses incurred after coverage terminated: the patient’s coverage with this payer had ended before the date of service.' },
      { question: 'What does CO-26 mean?', answer: 'CO-26 means expenses incurred prior to coverage: the patient’s coverage had not started yet on the date of service.' },
      { question: 'How do I fix a CO-27 denial?', answer: 'Check eligibility for the exact date of service, find the coverage that was active then, update the registration and bill that payer. If the patient had no coverage, bill the patient.' },
      { question: 'Can I bill the patient for CO-27?', answer: 'Not for the denied amount as such. First look for other coverage on that date. If there was none, the visit is self-pay and can be billed to the patient under your financial policy.' },
      { question: 'What is the difference between CO-27 and PR-27?', answer: 'Both use reason code 27 ("Expenses incurred after coverage terminated"). PR-27 assigns patient responsibility when coverage had ended and no other plan applied; CO-27 uses the Contractual Obligation group code and still prompts the same step: check for active coverage on the date of service before billing the patient as self-pay.' },
      { question: 'What is the difference between CO-27 and CO-109?', answer: 'CO-27 means the patient did have coverage with this payer, but it ended before the date of service. CO-109 means the claim went to a payer or contractor that is not responsible for the patient or service at all, such as a commercial plan billed for a Medicare Advantage patient.' },
    ],
    relatedCodes: ['co-109', 'co-22', 'co-29', 'pr-31', 'co-5'],
  },

  // ------------------------------------------------------------------ OA-23
  {
    slug: 'co-23',
    code: 'OA-23',
    carc: '23',
    group: 'OA',
    name: 'Impact of prior payer adjudication',
    official: 'The impact of prior payer(s) adjudication including payments and/or adjustments. (Use only with Group Code OA)',
    definition:
      'Code 23 (reported as OA-23, often searched as CO-23) means the secondary payer reduced its payment because of what the primary payer already paid or adjusted; it is usually not an error, but the amount should be checked against the primary remittance and the secondary plan’s coordination of benefits rules.',
    seoTitle: 'CO-23 / OA-23 Denial Code: Prior Payer Adjudication',
    seoDescription:
      'Code 23 means the secondary payer adjusted the claim for what the primary payer paid. How to read OA-23, check the math, and post secondary payments.',
    glance: [
      { label: 'Group code', value: 'OA (Other Adjustment), per X12' },
      { label: 'Bill the patient?', value: 'Only the remaining patient share shown by the payers' },
      { label: 'Usual fix', value: 'Reconcile with the primary remittance and post' },
      { label: 'Appeal needed?', value: 'Only if the primary data was wrong or ignored' },
    ],
    intro: [
      'When a patient has two plans, the secondary payer does not pay as if it were alone. It looks at what the primary payer allowed, paid and adjusted, and pays only what its coordination of benefits rules allow on top of that. CARC 23 is how the secondary payer reports that reduction. X12 says it is used only with group code OA, so it appears as OA-23 even though many people search for CO-23.',
      'In most cases OA-23 is expected and correct. It becomes a problem when the secondary payer used the wrong primary amounts, did not receive the primary remittance data, or applied the wrong coordination method.',
    ],
    causes: [
      { title: 'Normal secondary processing', text: 'The primary payer paid part of the claim, and the secondary payer reduced its payment by that amount.' },
      { title: 'Primary paid in full', text: 'The primary payment met or exceeded what the secondary would allow, so the secondary pays nothing more.' },
      { title: 'Wrong primary amounts', text: 'The secondary claim carried the wrong primary paid or adjusted amounts in the COB fields.' },
      { title: 'Missing primary data', text: 'The primary remittance information was not sent with the secondary claim.' },
      { title: 'Medicare secondary rules', text: 'When Medicare is secondary, it applies its own calculation based on the primary payment and the Medicare allowed amount.' },
    ],
    fix: [
      { title: 'Pull both remittances', text: 'Put the primary and secondary remittances side by side for the same claim lines.' },
      { title: 'Check the COB data sent', text: 'Confirm the primary paid amount, adjustments and patient responsibility on the secondary claim matched the primary remittance.' },
      { title: 'Recalculate', text: 'Compare the secondary payment with the plan’s coordination method, if you know it.' },
      { title: 'Correct and resubmit', text: 'If the COB amounts on the secondary claim were wrong or missing, send a corrected claim with the right data.' },
      { title: 'Post and bill the remainder', text: 'Post OA-23 as an adjustment and bill the patient only for the remaining patient responsibility.' },
    ],
    appeal: [
      'Ask for reprocessing when the secondary payer used incorrect primary amounts or ignored primary data you sent. Attach the primary remittance.',
      'There is usually nothing to appeal when the math matches the primary remittance and the plan’s rules.',
    ],
    prevent: [
      'Send primary remittance data with every secondary claim, ideally electronically from the 835.',
      'Keep coordination of benefits information current at registration.',
      'Review OA-23 lines in payment posting rather than writing them off automatically.',
    ],
    faqs: [
      { question: 'What does denial code 23 mean?', answer: 'CARC 23 means the impact of prior payer adjudication, including payments and adjustments. The secondary payer reduced its payment because of what the primary payer already paid or adjusted.' },
      { question: 'Why is code 23 reported as OA instead of CO?', answer: 'X12 instructs payers to use CARC 23 only with group code OA (Other Adjustment). Many people still search for it as CO-23.' },
      { question: 'Is OA-23 a denial?', answer: 'Usually not. It is a normal adjustment on a secondary claim. Check that it matches the primary remittance before posting it.' },
      { question: 'Can I bill the patient for an OA-23 adjustment?', answer: 'Not for the adjustment itself. Bill only the remaining patient responsibility (deductible, coinsurance or copay) that the payers report.' },
    ],
    relatedCodes: ['co-22', 'co-45', 'pr-2'],
  },
  // ------------------------------------------------------------------ CO-253
  {
    slug: 'co-253',
    code: 'CO-253',
    carc: '253',
    group: 'CO',
    name: 'Sequestration: reduction in federal payment',
    official: 'Sequestration - reduction in federal payment.',
    definition:
      'Denial code CO-253 means Medicare reduced its payment because of sequestration, the mandatory federal cut of 2% to Medicare fee-for-service payments; it is not a denial, cannot be appealed or billed to the patient, and is posted as a contractual adjustment.',
    seoTitle: 'CO-253 Denial Code: Medicare Sequestration (2% Cut)',
    seoDescription:
      'CO-253 is the 2% Medicare sequestration cut, not a denial. How it is calculated, why it cannot be billed to the patient or appealed, and how to post it.',
    glance: [
      { label: 'Group code', value: 'CO (Contractual Obligation)' },
      { label: 'Bill the patient?', value: 'No' },
      { label: 'Usual fix', value: 'None needed: post as a contractual adjustment' },
      { label: 'Appeal needed?', value: 'No, it is required by federal law' },
    ],
    intro: [
      'CO-253 shows up on almost every Medicare fee-for-service remittance. It is not a denial: the claim was approved, and Medicare reduced what it paid by the amount federal sequestration requires. Since July 1, 2022 that reduction has been 2% of the Medicare payment.',
      'Sequestration has applied to Medicare claims since April 1, 2013 under the Budget Control Act of 2011. It was suspended from May 1, 2020 through March 31, 2022 during the COVID-19 public health emergency, set at 1% from April 1 to June 30, 2022, and returned to 2% on July 1, 2022. The reduction applies to Medicare\'s payment after deductible and coinsurance are calculated, so the patient\'s share does not change.',
    ],
    causes: [
      { title: 'Medicare fee-for-service claims', text: 'Every Medicare Part A and Part B fee-for-service payment is reduced by the sequestration percentage, so CO-253 appears on routine paid claims.' },
      { title: 'Medicare Advantage contracts', text: 'Some Medicare Advantage plans apply a similar reduction when their provider contract allows it. Check your contract if you see CO-253 from a Medicare Advantage plan.' },
      { title: 'Crossover and secondary claims', text: 'The reduction is applied to Medicare\'s payment only. A secondary payer processes the patient\'s cost sharing as usual.' },
    ],
    fix: [
      { title: 'Confirm the amount', text: 'Check that the CO-253 amount is about 2% of the Medicare payment on the line (the amount Medicare would have paid after deductible and coinsurance).' },
      { title: 'Post it as a contractual adjustment', text: 'Write off the CO-253 amount with its own adjustment code in your billing system, so it is reported separately from other contractual adjustments.' },
      { title: 'Do not bill the patient', text: 'The patient\'s deductible and coinsurance are unchanged; the reduction cannot be passed on to them.' },
      { title: 'Check Medicare Advantage contracts', text: 'If a Medicare Advantage plan applies CO-253, confirm that your contract allows it.' },
    ],
    appeal: [
      'CO-253 cannot be appealed. The reduction is required by federal law and applies to all Medicare fee-for-service payments.',
      'Question it only if the amount is clearly more than the sequestration percentage of Medicare\'s payment, or if a Medicare Advantage plan applies it without a contract basis.',
    ],
    prevent: [
      'Nothing prevents CO-253 on Medicare claims. Build the reduction into your Medicare revenue forecasts.',
      'Map CARC 253 to its own adjustment code so payment posting is automatic and reports stay clean.',
      'Review Medicare Advantage contracts for sequestration language when they are renewed.',
    ],
    faqs: [
      { question: 'What does denial code CO-253 mean?', answer: 'CO-253 means sequestration, a reduction in federal payment. Medicare reduced its payment by the required sequestration percentage, currently 2%. The claim was approved; it is not a denial.' },
      { question: 'Can I bill the patient for CO-253?', answer: 'No. The reduction applies to Medicare\'s share of the payment only. The patient\'s deductible and coinsurance stay the same, and the CO group code means the provider absorbs the amount.' },
      { question: 'Can a CO-253 adjustment be appealed?', answer: 'No. Sequestration is required by federal law and applies to all Medicare fee-for-service payments. Post it as a contractual adjustment.' },
      { question: 'How is the Medicare sequestration amount calculated?', answer: 'Medicare first calculates the allowed amount, deductible and coinsurance. The sequestration reduction, currently 2%, is then applied to the amount Medicare pays, not to the patient\'s share.' },
      { question: 'Do Medicare Advantage plans apply sequestration?', answer: 'Some do, when their provider contract allows it. Medicare Advantage plans are not required to pass the reduction on, so check your contract.' },
    ],
    relatedCodes: ['co-45', 'pr-2', 'pr-1'],
  },

  // ------------------------------------------------------------------ CO-216
  {
    slug: 'co-216',
    code: 'CO-216',
    carc: '216',
    group: 'CO',
    name: 'Based on the findings of a review organization',
    official: 'Based on the findings of a review organization.',
    definition:
      'Denial code CO-216 means “Based on the findings of a review organization”: the payer denied or reduced the claim after a Quality Improvement Organization (QIO), utilization review or medical review audit. Get the written findings, then appeal with records if the service met coverage rules.',
    seoTitle: 'CO-216 Denial Code Description: Review Organization Findings',
    seoDescription:
      'CO-216 description: “Based on the findings of a review organization.” A QIO or utilization review denied the claim. How to get the findings and appeal.',
    glance: [
      { label: 'Group code', value: 'CO (Contractual Obligation)' },
      { label: 'Bill the patient?', value: 'No' },
      { label: 'Usual fix', value: 'Obtain review findings and appeal with records' },
      { label: 'Appeal needed?', value: 'Yes, if records support the service' },
    ],
    intro: [
      'CARC 216 appears when a claim or service line is denied or reduced because of a determination made by an internal or external review organization, such as a Quality Improvement Organization (QIO), Utilization Management/Utilization Review (UM/UR) contractor, Recovery Audit Contractor (RAC), or independent medical review vendor.',
      'Unlike simple clerical denials, CO-216 cannot be fixed just by changing a field and resending the claim. You must read the paired remark code (RARC) and the review organization\'s determination notice first so your appeal addresses the exact clinical or documentation gap cited.',
    ],
    causes: [
      { title: 'Medical necessity determination', text: 'A utilization review or QIO reviewer concluded the level of care, inpatient stay or procedure did not meet clinical criteria.' },
      { title: 'Missing or incomplete documentation', text: 'Requested progress notes, operative reports, imaging results or therapy logs were not received or did not substantiate the billed service.' },
      { title: 'Retrospective or concurrent audit finding', text: 'A post-payment or pre-payment review flagged coding, unit frequency or setting (such as inpatient vs. observation) discrepancies.' },
      { title: 'Unsupported length of stay or level of care', text: 'Continued stay days or higher-intensity visits lacked documented clinical updates supporting continued necessity.' },
    ],
    fix: [
      { title: 'Read the RARC and review notice', text: 'Check the Remittance Advice Remark Code paired with CO-216 and pull the review organization\'s determination letter or portal audit notes.' },
      { title: 'Compare findings against the chart', text: 'Match the reviewer\'s rationale against the complete clinical record to see whether records were missing or whether clinical criteria were actually met.' },
      { title: 'Gather missing records and clinical rationale', text: 'Collect signed notes, test results, orders and payer medical-policy citations that directly answer each point in the review finding.' },
      { title: 'File a timely appeal or reconsideration', text: 'Submit the appeal within the payer or Medicare review deadline, referencing the claim number, audit reference ID and attached documentation.' },
      { title: 'Correct coding if the review finding is valid', text: 'If the audit correctly found a coding or level-of-care error and payer rules allow, submit a corrected claim or post the contractual adjustment.' },
    ],
    appeal: [
      'Appeal whenever the complete chart proves medical necessity, the review organization missed submitted pages, or the cited criteria were misapplied.',
      'Include a concise clinical summary letter pointing to the exact dates, test findings and guideline thresholds inside the attached medical records, and watch shorter QIO/redetermination deadlines.',
    ],
    prevent: [
      'Respond promptly and completely to every payer or review-contractor ADR (Additional Documentation Request) before the deadline.',
      'Ensure clinical notes clearly document medical necessity, severity, prior treatments tried and level-of-care justification.',
      'Audit high-scrutiny services such as inpatient admissions, high-level E/M visits, imaging and specialty therapies regularly.',
      'Verify payer utilization review and prior-authorization criteria before scheduled procedures or continued stays.',
    ],
    faqs: [
      { question: 'What does denial code CO-216 mean?', answer: 'CO-216 means "Based on the findings of a review organization." The payer denied or adjusted the claim after an evaluation or audit by a utilization review, QIO or independent medical review body.' },
      { question: 'Can I bill the patient for a CO-216 denial?', answer: 'No. CO-216 uses the Contractual Obligation (CO) group code, so the provider cannot bill the patient for the denied or reduced amount unless a valid advance beneficiary notice (ABN) or non-coverage agreement applies under payer rules.' },
      { question: 'How do you fix or appeal a CO-216 denial?', answer: 'Obtain the review organization\'s written determination and check any paired RARC codes. If the chart supports medical necessity or records were missing from the review, submit a formal appeal with a cover summary and the supporting clinical documentation.' },
      { question: 'Should I send a corrected claim or an appeal for CO-216?', answer: 'Usually an appeal. Resubmitting the exact same claim with frequency code 7 will not overturn a clinical review determination unless a coding error caused the audit finding or the payer instructs a corrected claim.' },
      { question: 'What is a review organization in CO-216 denials?', answer: 'It refers to an internal payer utilization review team or an external body such as a Medicare Quality Improvement Organization (QIO), Recovery Audit Contractor (RAC), or independent medical review vendor.' },
      { question: 'What is the difference between CO-216 and CO-50?', answer: 'CO-50 is a general medical necessity denial from the payer\'s claim adjudication rules. CO-216 specifically indicates the adjustment resulted from a formal evaluation or audit finding by a review organization.' },
      { question: 'What is PI-216?', answer: 'PI-216 is the same reason code 216 (based on the findings of a review organization) reported with group code PI, payer initiated reduction. Like CO-216, the amount cannot be billed to the patient; get the review findings and appeal if the records support the service.' },
    ],
    relatedCodes: ['co-50', 'co-252', 'co-151'],
  },

  // ------------------------------------------------------------------ CO-204
  {
    slug: 'co-204',
    code: 'CO-204',
    carc: '204',
    group: 'CO',
    name: 'Service not covered under patient benefit plan',
    official: 'This service/equipment/drug is not covered under the patient\'s current benefit plan.',
    definition:
      'Denial code CO-204 (often PR-204) means “This service/equipment/drug is not covered under the patient’s current benefit plan.” First rule out a coding or authorization error; then write it off if the group code is CO, or bill the patient if it is PR-204 and plan rules allow.',
    seoTitle: 'CO-204 Denial Code Description: Not Covered by the Plan',
    seoDescription:
      'CO-204 description: the service, equipment or drug is not covered under the patient’s benefit plan. When to write it off, bill the patient (PR-204) or appeal.',
    glance: [
      { label: 'Group code', value: 'PR or CO (check remittance)' },
      { label: 'Bill the patient?', value: 'If PR and allowed by waiver/contract; no if CO' },
      { label: 'Usual fix', value: 'Verify benefits/coding; rebill or bill patient' },
      { label: 'Appeal needed?', value: 'Only if a covered benefit was misprocessed' },
    ],
    intro: [
      'CARC 204 tells the practice that the specific procedure, piece of durable medical equipment (DME) or medication is excluded under the patient\'s benefit plan design. It appears frequently with Remittance Advice Remark Code N130 (consult plan benefit documents/guidelines) and is often billed under group code PR (Patient Responsibility) rather than CO.',
      'Before moving a 204 balance to patient statements or writing it off, always check two things: whether a coding typo made a covered service look like a non-covered item, and whether the payer processed the claim under an out-of-network or missing-authorization rule.',
    ],
    causes: [
      { title: 'Plan benefit exclusion', text: 'The patient\'s policy excludes the specific service, drug tier or DME item (for example, cosmetic procedures, certain therapies or non-formulary drugs).' },
      { title: 'Incorrect CPT, HCPCS or diagnosis code', text: 'A miscoded procedure, unlisted code or wrong J-code made a covered service appear excluded.' },
      { title: 'Missing prior authorization or referral', text: 'Some plans treat services performed without required authorization as non-covered under the benefit plan.' },
      { title: 'Out-of-network coverage gap', text: 'The provider was out-of-network on a plan without out-of-network benefits for non-emergency care.' },
    ],
    fix: [
      { title: 'Check the group code and RARC', text: 'Confirm whether the remittance reports PR-204 or CO-204 and read any paired remark code (such as N130) to see what policy rule triggered it.' },
      { title: 'Verify coding and modifiers', text: 'Review the CPT, HCPCS and ICD-10-CM codes against the chart. If a wrong code caused the denial, send a corrected claim (frequency code 7).' },
      { title: 'Confirm plan benefits and authorization', text: 'Check the benefit summary for the exact date of service and verify whether a required authorization or secondary insurance plan applies.' },
      { title: 'Bill the patient or write off per group code', text: 'If PR-204 applies and a valid financial waiver or Medicare ABN is on file where required, bill the patient. If CO-204 applies without valid patient liability shift, post the contractual write-off.' },
      { title: 'Appeal covered-benefit errors', text: 'If the plan clearly covers the service under the patient\'s benefits, appeal with the summary of benefits and clinical records.' },
    ],
    appeal: [
      'Appeal when the patient\'s benefit summary explicitly covers the service, or when clinical records prove it met an exception criteria (such as reconstructive vs. cosmetic care).',
      'Do not appeal true benefit exclusions (such as excluded weight-loss or cosmetic items) without a contractual basis.',
    ],
    prevent: [
      'Verify service-specific benefits, carve-outs and network status during eligibility checks before high-cost visits, DME or infusions.',
      'Obtain a signed Advance Beneficiary Notice (ABN) for Original Medicare or a written financial waiver for commercial plans before rendering potentially non-covered services.',
      'Check formulary and step-therapy coverage before administering in-office specialty drugs.',
    ],
    faqs: [
      { question: 'What does denial code CO-204 mean?', answer: 'CO-204 means "This service/equipment/drug is not covered under the patient\'s current benefit plan." The patient\'s insurance policy excludes that specific service, device or medication.' },
      { question: 'Can I bill the patient for CO-204 or PR-204?', answer: 'If the remittance uses group code PR (PR-204), the balance is generally patient responsibility, provided payer rules and any required ABN or financial waiver were followed. If it uses CO (CO-204), contractual rules usually prohibit billing the patient.' },
      { question: 'What is the difference between CO-204 and CO-96?', answer: 'Both relate to non-covered services. CO-96 is the general non-covered charge code, while CO-204 specifically states the service, equipment or drug is not covered under the patient\'s current benefit plan.' },
      { question: 'What is the difference between CO-204 and CO-50?', answer: 'CO-50 means the payer judged the service not medically necessary for the diagnosis billed. CO-204 means the benefit plan itself excludes the service, equipment or drug regardless of medical necessity.' },
      { question: 'Why did a covered service deny with CO-204?', answer: 'Common reasons are a miscoded CPT or HCPCS code, an out-of-network claim on an HMO/EPO plan, or a benefit carve-out (such as behavioral health or vision billed to the medical plan instead of the carve-out payer).' },
      { question: 'Should I send a corrected claim or appeal for CO-204?', answer: 'Send a corrected claim (frequency code 7) if a wrong CPT, HCPCS or modifier caused the exclusion. Appeal only if the benefit plan actually covers the service and the payer processed it incorrectly.' },
    ],
    relatedCodes: ['co-96', 'co-50', 'co-119'],
  },

  // ------------------------------------------------------------------ CO-167
  {
    slug: 'co-167',
    code: 'CO-167',
    carc: '167',
    group: 'CO',
    name: 'Diagnosis is not covered',
    official: 'This (these) diagnosis(es) is (are) not covered. Note: Refer to the 835 Healthcare Policy Identification Segment (loop 2110 Service Payment Information REF), if present.',
    definition:
      'Denial code CO-167 ("This (these) diagnosis(es) is (are) not covered.") means the payer denied the service because the ICD-10-CM diagnosis code billed does not meet coverage rules or is excluded by the plan; check any Loop 2110 policy reference on the 835, review the chart for a more specific supported diagnosis, and submit a corrected claim or appeal with records.',
    seoTitle: 'CO-167 Denial Code: Diagnosis Not Covered & How to Fix It',
    seoDescription:
      'CO-167 means the diagnosis code is not covered for the billed service. How to check Loop 2110 LCD/NCD rules, update ICD-10 specificity, appeal, or bill PR.',
    glance: [
      { label: 'Group code', value: 'Usually CO (sometimes PR)' },
      { label: 'Bill the patient?', value: 'Only if PR applies with valid ABN/waiver' },
      { label: 'Usual fix', value: 'Check LCD/policy, update diagnosis or appeal' },
      { label: 'Appeal needed?', value: 'Yes, if chart supports medical necessity' },
    ],
    intro: [
      'CARC 167 appears when a payer determines the diagnosis code on the claim does not justify coverage for the procedure, test or visit billed, or when the patient\'s plan excludes coverage for that diagnosis. X12 specifically notes to check the 835 Healthcare Policy Identification Segment (Loop 2110 REF), where Medicare and many commercial payers cite the exact Local Coverage Determination (LCD) or National Coverage Determination (NCD) policy ID.',
      'Unlike CO-11 (where diagnosis and procedure conflict structurally, such as gender or age mismatches), CO-167 is a diagnosis coverage rejection. Fixing it means checking whether a more specific ICD-10-CM code was documented in the chart or whether the policy requires clinical records on appeal.',
    ],
    causes: [
      { title: 'Diagnosis omitted from LCD or NCD list', text: 'For labs, imaging, injections or screenings, the billed ICD-10-CM code is not on the payer\'s covered diagnosis list for that CPT code.' },
      { title: 'Unspecified or secondary diagnosis linked first', text: 'An unspecified code (or a routine/history code) was placed as the primary pointer instead of the specific acute or chronic condition documented in the assessment.' },
      { title: 'Benefit plan diagnosis exclusion', text: 'The patient\'s policy excludes treatment tied to that diagnosis category (such as certain lifestyle, cosmetic or routine codes).' },
      { title: 'ICD-10-CM coding typo or diagnosis pointer error', text: 'The wrong ICD-10-CM code or wrong CMS-1500 Item 24E diagnosis pointer linked an unrelated diagnosis to the service line.' },
    ],
    fix: [
      { title: 'Read the 835 Loop 2110 policy reference', text: 'Check the REF segment in Loop 2110 of the ERA and any paired RARC codes to identify the exact LCD, NCD or payer medical policy behind the denial.' },
      { title: 'Audit diagnosis pointers and ICD-10 specificity', text: 'Verify the clinical note to see if the provider documented a more specific diagnosis or symptom that supports the test or procedure.' },
      { title: 'Send a corrected claim if coding was incomplete', text: 'If the chart clearly supports a covered diagnosis or the diagnosis pointer was wrong, send a corrected claim (frequency code 7).' },
      { title: 'Appeal with clinical records if diagnosis is right', text: 'When the documented diagnosis is accurate and the service was medically necessary, submit a formal appeal with progress notes, orders and policy citations.' },
      { title: 'Check ABN / PR-167 rules before billing patient', text: 'Do not bill the patient for CO-167; bill only if PR-167 applies under a signed Advance Beneficiary Notice (ABN) or valid financial policy.' },
    ],
    appeal: [
      'Appeal whenever the clinical record proves the procedure was medically necessary for the patient\'s documented condition, especially when a payer policy lists exceptions.',
      'Include the signed order, relevant progress notes, prior conservative care or test results, and a brief cover note citing the Loop 2110 policy ID.',
    ],
    prevent: [
      'Check Medicare LCDs, NCDs and payer coverage lists for high-volume diagnostic labs, imaging and procedures before submitting claims.',
      'Encourage providers to document specific ICD-10-CM conditions rather than unspecified codes whenever clinical details are known.',
      'Verify CMS-1500 Item 24E diagnosis pointers during claim scrubbing so each CPT line points to its supporting diagnosis first.',
    ],
    faqs: [
      { question: 'What does denial code CO-167 mean?', answer: 'CO-167 means "This (these) diagnosis(es) is (are) not covered." The payer determined the ICD-10-CM diagnosis code billed does not cover the service under its coverage policy or the patient\'s plan.' },
      { question: 'How do I fix a CO-167 denial?', answer: 'Check the 835 Loop 2110 policy reference (LCD/NCD ID) and compare it to the clinical chart. Send a corrected claim (frequency code 7) if a more specific documented diagnosis or diagnosis pointer applies, or appeal with supporting records.' },
      { question: 'Can I bill the patient for a CO-167 denial?', answer: 'No when billed under Contractual Obligation (CO-167), unless a valid Advance Beneficiary Notice (ABN) or non-coverage waiver shifted liability under PR-167 and payer rules.' },
      { question: 'What is the difference between CO-167 and CO-50?', answer: 'CO-50 means the payer judged the service not medically necessary. CO-167 specifically means the diagnosis code(s) submitted are not covered for that service or under that plan, often tied to an LCD/NCD diagnosis list.' },
      { question: 'What is the difference between CO-167 and CO-11?', answer: 'CO-11 means the diagnosis is inconsistent with the procedure (such as an impossible age/gender or specialty mismatch). CO-167 means the diagnosis is not on the covered diagnosis list for the service.' },
      { question: 'Should I change a diagnosis code just to get CO-167 paid?', answer: 'Never change a diagnosis code to one not documented by the clinician. Only update the code via a corrected claim when the medical record already documents a more specific condition or a diagnosis pointer was entered in error.' },
    ],
    relatedCodes: ['co-50', 'co-11', 'co-204'],
  },
  {
    slug: 'co-107',
    code: 'CO-107',
    carc: '107',
    group: 'CO',
    name: 'Related or qualifying service not on the claim',
    official: 'The related or qualifying claim/service was not identified on this claim. Usage: Refer to the 835 Healthcare Policy Identification Segment (loop 2110 Service Payment Information REF), if present.',
    definition:
      'Denial code CO-107 means the payer denied a service because the related or qualifying claim or service it depends on was not identified on the claim, most often an add-on code billed without its primary procedure; bill the primary and add-on together, or show the link, and resubmit.',
    seoTitle: 'CO-107 Denial Code: Related Service Not on Claim & Fix',
    seoDescription:
      'CO-107 means the related or qualifying service was not on the claim, often an add-on code billed without its primary code. How to fix, resubmit and prevent it.',
    glance: [
      { label: 'Group code', value: 'Usually CO' },
      { label: 'Bill the patient?', value: 'No' },
      { label: 'Usual fix', value: 'Bill the primary service with the add-on and resubmit' },
      { label: 'Appeal needed?', value: 'Rarely; a corrected claim usually fixes it' },
    ],
    intro: [
      'Some services can only be paid together with another service. The most common example is a CPT add-on code (shown with a + in the CPT book), which describes additional work and is never reported on its own. When the payer cannot find the primary or qualifying service, it denies the dependent line with CARC 107.',
      'CO-107 is usually a claim construction problem, not a coverage decision. The fix is to show the payer the related service: on the same claim, with the same date of service and provider, or by referencing the claim where it was paid.',
    ],
    causes: [
      { title: 'Add-on code billed without its primary code', text: 'For example, an add-on code for each additional unit or level is sent on a claim that does not include the base procedure it must be reported with.' },
      { title: 'Primary and add-on split across claims', text: 'The primary service went out on one claim and the add-on on another, or the primary was denied or is still pending, so the payer sees the add-on alone.' },
      { title: 'Different provider or date of service', text: 'The add-on line carries a different rendering provider, date of service or place of service than the primary line, so the payer does not link them.' },
      { title: 'Wrong primary code for the add-on', text: 'The add-on is billed with a primary code that is not one of the codes CPT lists as its qualifying service.' },
      { title: 'Qualifying service or claim missing', text: 'A service that only pays after a qualifying visit, test or admission is billed when that qualifying service is not on the claim or on file with the payer.' },
    ],
    fix: [
      { title: 'Read the remark code and policy reference', text: 'Check the RARC on the line and any Loop 2110 REF policy reference on the 835 to see which related service the payer expected.' },
      { title: 'Confirm the add-on and its primary codes', text: 'Check the CPT parenthetical notes for the add-on: they list the primary codes it may be reported with.' },
      { title: 'Put the related services on one claim', text: 'Send a corrected claim (frequency code 7) that reports the primary and add-on together with the same date of service and rendering provider.' },
      { title: 'Fix the primary first if it was denied', text: 'If the primary service itself was denied, resolve that denial first; the add-on follows the primary.' },
      { title: 'Appeal only when the link is already shown', text: 'If the claim did include a valid primary service and the payer still denied the add-on, ask for reprocessing or appeal with the claim details.' },
    ],
    appeal: [
      'Appeal or request reprocessing when the primary or qualifying service was on the same claim, with matching date and provider, and is a valid primary code for the add-on.',
      'Include the claim number of the paid primary service, the CPT guidance for the add-on, and the operative or procedure note showing both services were performed.',
    ],
    prevent: [
      'Add a scrubber edit that stops any add-on code without a valid primary code on the same claim.',
      'Hold add-on charges until the primary charge is entered, so the two are never sent on separate claims.',
      'Check that both lines share the same date of service, rendering provider and place of service before submission.',
    ],
    faqs: [
      { question: 'What does denial code CO-107 mean?', answer: 'CO-107 means "The related or qualifying claim/service was not identified on this claim." The payer denied the line because a service it depends on, usually the primary procedure for an add-on code, was not on the claim.' },
      { question: 'How do I fix a CO-107 denial?', answer: 'Find the primary or qualifying service the line depends on, put it on the same claim with the same date of service and provider, and send a corrected claim. If the primary was denied, fix that denial first.' },
      { question: 'Can I bill the patient for CO-107?', answer: 'No. With group code CO the amount is the provider\'s responsibility. Correct the claim so the payer can process the service.' },
      { question: 'What is an add-on code?', answer: 'An add-on code is a CPT code for additional work that is always performed with a primary procedure. It is marked with a + in the CPT book and is never reported on its own.' },
      { question: 'What is the difference between CO-107 and CO-97?', answer: 'CO-97 means the service is included in another service that was paid (bundled). CO-107 means the opposite problem: the related service the line depends on is missing from the claim.' },
    ],
    relatedCodes: ['co-97', 'co-16', 'co-4'],
  },
  {
    slug: 'co-272',
    code: 'CO-272',
    carc: '272',
    group: 'CO',
    name: 'Coverage or program guidelines not met',
    official: 'Coverage/program guidelines were not met.',
    definition:
      'Denial code CO-272 ("Coverage/program guidelines were not met.") means the service did not meet the payer\'s coverage policy or program rules, such as required documentation, prior steps or criteria; read the remark code to find the rule, then correct the claim or appeal with records that show it was met.',
    seoTitle: 'CO-272 Denial Code: Coverage Guidelines Not Met & Fix',
    seoDescription:
      'CO-272 means coverage or program guidelines were not met. How to find the policy behind it, when to appeal, how it differs from CO-273 and CO-50, and prevention.',
    glance: [
      { label: 'Group code', value: 'Usually CO (PR in some cases)' },
      { label: 'Bill the patient?', value: 'Not when CO' },
      { label: 'Usual fix', value: 'Find the policy rule, then correct or appeal' },
      { label: 'Appeal needed?', value: 'Often, with records showing the criteria were met' },
    ],
    intro: [
      'CARC 272 is a general code: the payer is saying the claim did not meet a coverage policy or program guideline. The specific rule is usually given in a remark code (RARC) or in the policy reference on the 835, so the remark code is the first thing to read.',
      'Its companion code is CARC 273, "Coverage/program guidelines were exceeded," used when a limit was passed. CO-272 means a requirement was not reached: a criterion, a step, a document or a condition the policy asks for.',
    ],
    causes: [
      { title: 'Coverage criteria not documented', text: 'The policy requires specific findings, scores, failed earlier treatments or test results, and the record sent with the claim does not show them.' },
      { title: 'Program rules not followed', text: 'A program such as a care management, therapy or Medicaid program requires an enrollment, plan of care, referral or certification that was missing.' },
      { title: 'Required prior steps skipped', text: 'Step therapy or conservative care that the policy requires before the service was not tried or not documented.' },
      { title: 'Provider or setting requirements not met', text: 'The policy limits the service to certain provider types, credentials or places of service.' },
      { title: 'Diagnosis or coding does not match the policy', text: 'The diagnosis or procedure codes billed do not match the covered indications listed in the policy.' },
    ],
    fix: [
      { title: 'Read the remark code and policy reference', text: 'The RARC and any Loop 2110 REF policy reference on the 835 tell you which guideline the payer applied.' },
      { title: 'Pull the payer policy', text: 'Get the current version of the coverage or program policy and list every criterion it requires.' },
      { title: 'Compare the policy with the chart', text: 'Check whether the documentation already shows each criterion. Often it does, but it was not sent or was not clear.' },
      { title: 'Correct the claim if coding was wrong', text: 'If the diagnosis, procedure or place of service was coded incorrectly, send a corrected claim (frequency code 7) supported by the record.' },
      { title: 'Appeal with the records if criteria were met', text: 'When the record shows the criteria were met, appeal with the notes and a short letter matching each criterion to the page that proves it.' },
    ],
    appeal: [
      'Appeal when the medical record meets the policy criteria that the payer cited, even if they were not visible on the first claim.',
      'Quote the policy, list each criterion, and point to the dated note, test result or treatment history that meets it.',
    ],
    prevent: [
      'Keep a checklist of coverage criteria for high-volume services and confirm them at scheduling or prior authorization.',
      'Build documentation templates that capture the elements payer policies ask for.',
      'Track CO-272 denials by payer and service to find which policy is causing them.',
    ],
    faqs: [
      { question: 'What does denial code CO-272 mean?', answer: 'CO-272 means "Coverage/program guidelines were not met." The service did not meet a coverage policy or program requirement, and the remark code usually names the specific rule.' },
      { question: 'How do I fix a CO-272 denial?', answer: 'Read the remark code and policy reference, get the payer policy, and compare it with the chart. Send a corrected claim if coding was wrong, or appeal with records that show each criterion was met.' },
      { question: 'What is the difference between CO-272 and CO-273?', answer: 'CARC 272 means coverage or program guidelines were not met. CARC 273 means they were exceeded, for example a limit on frequency or quantity was passed.' },
      { question: 'What is the difference between CO-272 and CO-50?', answer: 'CO-50 says the service was not medically necessary. CO-272 is broader: a coverage or program guideline was not met, which can include documentation, provider, setting or program rules as well as clinical criteria.' },
      { question: 'Can I bill the patient for CO-272?', answer: 'Not when the group code is CO. Only when the payer reports it as patient responsibility (PR) and the patient agreed in advance, under the payer\'s and your state\'s rules, can the patient be billed.' },
    ],
    relatedCodes: ['co-50', 'co-197', 'co-167', 'co-273'],
  },
  {
    slug: 'co-299',
    code: 'CO-299',
    carc: '299',
    group: 'CO',
    name: 'Billing provider not eligible for payment',
    official: 'The billing provider is not eligible to receive payment for the service billed.',
    definition:
      'Denial code CO-299 ("The billing provider is not eligible to receive payment for the service billed.") means the payer will not pay the billing provider on the claim for that service, usually because of an enrollment, credentialing, contract or provider-type problem; fix the enrollment or the billing provider details, then resubmit.',
    seoTitle: 'CO-299 Denial Code: Billing Provider Not Eligible & Fix',
    seoDescription:
      'CO-299 means the billing provider is not eligible to be paid for the service. Common enrollment, credentialing and NPI causes, how to fix it and resubmit.',
    glance: [
      { label: 'Group code', value: 'Usually CO' },
      { label: 'Bill the patient?', value: 'No' },
      { label: 'Usual fix', value: 'Fix enrollment or billing provider details, then resubmit' },
      { label: 'Appeal needed?', value: 'Only if enrollment was active on the date of service' },
    ],
    intro: [
      'CARC 299 is about who is billing, not what was done. The payer has decided that the billing provider on the claim (the group or individual in Loop 2010AA, CMS-1500 Item 33) is not eligible to receive payment for that service.',
      'Most CO-299 denials trace back to payer enrollment and credentialing: a provider or group that is not enrolled, not linked to the group, not contracted for that service, or whose enrollment lapsed. Because the cause is administrative, the fix usually starts with the payer\'s enrollment records, not the medical record.',
    ],
    causes: [
      { title: 'Enrollment not complete or not effective', text: 'The billing group or provider was not yet enrolled with the payer on the date of service, or enrollment is still pending.' },
      { title: 'Rendering provider not linked to the group', text: 'A new provider is enrolled individually but not linked (reassigned) to the billing group whose NPI and tax ID are on the claim.' },
      { title: 'Enrollment lapsed or contract ended', text: 'Revalidation was missed, a contract was terminated, or the payer deactivated billing privileges.' },
      { title: 'Provider type not eligible for the service', text: 'The payer does not pay that provider type or specialty for the service billed, or requires a different billing arrangement.' },
      { title: 'Wrong billing NPI, tax ID or address', text: 'The billing provider details on the claim do not match the payer\'s enrollment record, such as a wrong NPI type or an old service location.' },
    ],
    fix: [
      { title: 'Check enrollment for the date of service', text: 'Confirm in the payer portal or with provider services that the billing provider was enrolled and active for that service and date.' },
      { title: 'Verify group linkage', text: 'Make sure the rendering provider is linked to the billing group, and that the effective date covers the date of service.' },
      { title: 'Correct the billing provider details', text: 'If the NPI, tax ID or service location on the claim was wrong, send a corrected claim with the enrolled details.' },
      { title: 'Finish or reactivate enrollment', text: 'Complete pending enrollment or revalidation, and ask whether the payer allows a retroactive effective date.' },
      { title: 'Resubmit within the filing limit', text: 'Once enrollment is fixed, resubmit the held and denied claims before the timely filing deadline.' },
    ],
    appeal: [
      'Appeal when the billing provider was enrolled, linked and active on the date of service and the payer\'s records are wrong.',
      'Include the enrollment approval letter or portal record, effective dates, the NPI and tax ID, and the denied claim numbers.',
    ],
    prevent: [
      'Do not schedule a new provider with a payer until enrollment and group linkage are approved.',
      'Track revalidation and recredentialing dates for every provider and payer.',
      'Match claim billing provider data (NPI, tax ID, address) against payer enrollment records in the scrubber.',
    ],
    faqs: [
      { question: 'What does denial code CO-299 mean?', answer: 'CO-299 means "The billing provider is not eligible to receive payment for the service billed." The payer will not pay the billing provider on the claim for that service, usually because of enrollment, linkage, contract or provider-type issues.' },
      { question: 'How do I fix a CO-299 denial?', answer: 'Check the billing provider\'s enrollment and group linkage for the date of service, correct the NPI, tax ID or location if they were wrong, complete or reactivate enrollment, and resubmit within the filing limit.' },
      { question: 'Can I bill the patient for CO-299?', answer: 'No. CO-299 is an enrollment or eligibility issue on the provider side, so with group code CO the amount cannot be billed to the patient.' },
      { question: 'Is CO-299 a credentialing problem?', answer: 'Often. Most CO-299 denials come from payer enrollment or credentialing gaps, such as a provider not linked to the billing group or enrollment that was not yet effective or had lapsed.' },
      { question: 'What is the difference between CO-299 and CO-16?', answer: 'CO-16 means the claim is missing information or has billing errors. CO-299 means the claim was readable, but the billing provider is not eligible to be paid for the service.' },
    ],
    relatedCodes: ['co-16', 'co-29', 'co-109', 'co-b7'],
  },
  {
    slug: 'pr-31',
    code: 'PR-31',
    carc: '31',
    group: 'PR',
    name: 'Patient cannot be identified as our insured',
    official: 'Patient cannot be identified as our insured.',
    definition:
      'Denial code PR-31 ("Patient cannot be identified as our insured.") means the payer could not match the patient on the claim to a member in its records, usually because the member ID, name or date of birth does not match the card; verify eligibility, correct the patient details and resubmit.',
    seoTitle: 'PR-31 Denial Code: Patient Cannot Be Identified & Fix',
    seoDescription:
      'PR-31 (also CO-31) means the patient cannot be identified as the payer\'s insured. Common ID, name and DOB mismatches, how to fix and resubmit, and prevention.',
    glance: [
      { label: 'Group code', value: 'PR or CO (same reason code 31)' },
      { label: 'Bill the patient?', value: 'Not before eligibility is rechecked' },
      { label: 'Usual fix', value: 'Verify eligibility, correct patient data, resubmit' },
      { label: 'Appeal needed?', value: 'Rarely; a corrected claim usually fixes it' },
    ],
    intro: [
      'CARC 31 is a front-end registration denial. The payer looked for the patient in its member files using the details on the claim and found no match. It does not mean the service was not covered; it means the payer cannot tell who the patient is.',
      'The same reason code appears as PR-31 or CO-31 depending on the payer. Even when the group code is PR, check eligibility before sending a bill: most PR-31 denials are fixed by correcting a member ID, name or date of birth, not by billing the patient.',
    ],
    causes: [
      { title: 'Wrong or old member ID', text: 'The member ID is mistyped, belongs to an old card, or is missing a prefix or suffix the payer needs.' },
      { title: 'Name does not match the card', text: 'A nickname, hyphenated last name, name change or spelling difference means the claim does not match the payer\'s record.' },
      { title: 'Wrong date of birth or gender', text: 'A typo in the date of birth or a mismatch in gender is enough for the payer\'s match to fail.' },
      { title: 'Dependent billed under the subscriber', text: 'A child or spouse is billed with the subscriber\'s details, or the patient relationship code is wrong.' },
      { title: 'Claim sent to the wrong payer', text: 'The patient\'s plan is administered by a different payer, a Medicaid managed care plan or a Medicare Advantage plan, so the payer billed has no record of them.' },
    ],
    fix: [
      { title: 'Run an eligibility check for the date of service', text: 'Use the payer portal or a 270/271 eligibility check to confirm the exact member ID, name and date of birth on file.' },
      { title: 'Compare the claim with the card and the 271 response', text: 'Check the subscriber and patient names, member ID, date of birth, gender and relationship code line by line.' },
      { title: 'Correct the registration, then the claim', text: 'Fix the patient record in the practice management system first so the error does not repeat, then resubmit the claim.' },
      { title: 'Send it to the right payer', text: 'If the patient belongs to another plan, bill that plan within its timely filing limit.' },
      { title: 'Contact the patient if coverage cannot be found', text: 'Ask for a current insurance card. Only if the patient has no coverage for that date, follow your self-pay policy.' },
    ],
    appeal: [
      'Ask for reprocessing or appeal only when the claim details already match the payer\'s eligibility response exactly.',
      'Include a copy of the insurance card and the eligibility response showing active coverage on the date of service.',
    ],
    prevent: [
      'Scan both sides of the insurance card and check photo ID at every visit.',
      'Run real-time eligibility before the visit and copy the member details from the 271 response, not from memory.',
      'Ask patients about plan changes at check-in, especially in January.',
    ],
    faqs: [
      { question: 'What does denial code PR-31 mean?', answer: 'PR-31 means "Patient cannot be identified as our insured." The payer could not match the patient on the claim to a member in its records, usually because of a member ID, name or date of birth mismatch.' },
      { question: 'How do I fix a PR-31 denial?', answer: 'Run an eligibility check for the date of service, compare the claim with the payer\'s member details, correct the registration and resubmit. If the patient has a different plan, bill that plan.' },
      { question: 'Can I bill the patient for PR-31?', answer: 'Not right away. Most PR-31 denials are data errors. Recheck eligibility and ask the patient for current insurance first; bill the patient only if they had no coverage for that date.' },
      { question: 'What is the difference between PR-31 and CO-31?', answer: 'Both use reason code 31, patient cannot be identified as our insured. The group code depends on the payer; the fix is the same: verify eligibility and correct the patient details.' },
      { question: 'What is the difference between PR-31 and CO-27?', answer: 'CO-27 means the payer found the patient but coverage had ended before the date of service. PR-31 means the payer could not find the patient at all.' },
    ],
    relatedCodes: ['co-27', 'co-109', 'co-16'],
  },
  {
    slug: 'co-234',
    code: 'CO-234',
    carc: '234',
    group: 'CO',
    name: 'This procedure is not paid separately',
    official: 'This procedure is not paid separately. At least one Remark Code must be provided (may be comprised of either the NCPDP Reject Reason Code, or Remittance Advice Remark Code that is not an ALERT.)',
    definition:
      'Denial code CO-234 ("This procedure is not paid separately.") means the payer does not make a separate payment for that procedure, because its payment is included in another service or the code is never paid on its own; read the remark code, then write it off or correct the coding.',
    seoTitle: 'CO-234 Denial Code: Procedure Not Paid Separately & Fix',
    seoDescription:
      'CO-234 means this procedure is not paid separately. Why payers bundle it, how it differs from CO-97 and CO-236, when to write it off and when to correct the claim.',
    glance: [
      { label: 'Group code', value: 'Usually CO' },
      { label: 'Bill the patient?', value: 'No' },
      { label: 'Usual fix', value: 'Read the remark code; write off or correct coding' },
      { label: 'Appeal needed?', value: 'Only when the service is separately payable' },
    ],
    intro: [
      'CARC 234 tells you the payer will not pay this procedure as its own line. Payment for it is considered part of another service on the claim, or the payer\'s fee schedule never pays that code separately (for example, codes the Medicare fee schedule marks as always bundled).',
      'X12 requires a remark code with CARC 234, so the remittance should explain which rule applied. With group code CO, the amount is a contractual adjustment and cannot be billed to the patient.',
    ],
    causes: [
      { title: 'Code is always bundled', text: 'The payer\'s fee schedule lists the code as not separately payable, so it is paid only as part of other services.' },
      { title: 'Included in a primary procedure', text: 'The procedure is considered part of a more comprehensive service billed on the same day.' },
      { title: 'Supplies or services included in a visit or procedure', text: 'Routine supplies, simple tests or services that are part of the main service were billed as separate lines.' },
      { title: 'Payer bundling policy', text: 'A commercial payer\'s own reimbursement policy bundles the code, even where Medicare would pay it.' },
    ],
    fix: [
      { title: 'Read the remark code', text: 'The required RARC explains why the procedure is not paid separately.' },
      { title: 'Check the payer fee schedule and policy', text: 'Confirm whether the code is ever separately payable for that payer and setting.' },
      { title: 'Post a write-off when the bundling is correct', text: 'If the service is included in another paid service, post the CO-234 amount as a contractual adjustment.' },
      { title: 'Correct the claim when the coding was wrong', text: 'If a different code or a modifier supported by documentation applies, send a corrected claim (frequency code 7).' },
      { title: 'Appeal only with a policy basis', text: 'When the payer\'s own policy allows separate payment in this situation, appeal with the policy and the record.' },
    ],
    appeal: [
      'Appeal when the payer\'s published policy or your contract allows separate payment for the service in this situation.',
      'Quote the policy, show the documentation of the distinct service, and explain why it is not part of the other procedure.',
    ],
    prevent: [
      'Load payer bundling rules and fee schedule status indicators into the claim scrubber.',
      'Stop always-bundled codes and routine supplies from going out as separate charges.',
      'Review CO-234 trends by code so the charge capture setup can be fixed.',
    ],
    faqs: [
      { question: 'What does denial code CO-234 mean?', answer: 'CO-234 means "This procedure is not paid separately." The payer considers payment for the procedure included in another service, or never pays that code on its own. A remark code is required with it.' },
      { question: 'How do I fix a CO-234 denial?', answer: 'Read the remark code and the payer\'s policy. If the bundling is correct, write the amount off as a contractual adjustment. If the coding was wrong, send a corrected claim.' },
      { question: 'Can I bill the patient for CO-234?', answer: 'No. With group code CO the amount is a contractual adjustment and cannot be billed to the patient.' },
      { question: 'What is the difference between CO-234 and CO-97?', answer: 'Both mean no separate payment. CO-97 says the benefit is included in another service already adjudicated. CO-234 says the procedure itself is not paid separately; the remark code gives the reason.' },
      { question: 'What is the difference between CO-234 and CO-236?', answer: 'CO-236 is used when a procedure or procedure/modifier combination is not compatible with another service on the same day under NCCI or state rules. CO-234 is a broader statement that the procedure is not separately payable.' },
    ],
    relatedCodes: ['co-97', 'co-236', 'co-45'],
  },
  {
    slug: 'co-236',
    code: 'CO-236',
    carc: '236',
    group: 'CO',
    name: 'Procedure or modifier combination not compatible (NCCI)',
    official: 'This procedure or procedure/modifier combination is not compatible with another procedure or procedure/modifier combination provided on the same day according to the National Correct Coding Initiative or workers compensation state regulations/ fee schedule requirements.',
    definition:
      'Denial code CO-236 means a procedure, or a procedure and modifier combination, is not compatible with another service billed for the same day under NCCI edits or workers\' compensation rules; check the NCCI edit, then add a supported modifier or write off the bundled line.',
    seoTitle: 'CO-236 Denial Code: NCCI Procedure Edit Meaning & Fix',
    seoDescription:
      'CO-236 means a procedure or modifier combination is not compatible with another service on the same day under NCCI. How to check the edit, use modifiers and fix it.',
    glance: [
      { label: 'Group code', value: 'Usually CO' },
      { label: 'Bill the patient?', value: 'No' },
      { label: 'Usual fix', value: 'Check the NCCI edit; correct modifier or write off' },
      { label: 'Appeal needed?', value: 'Only if a modifier was valid and documented' },
    ],
    intro: [
      'CARC 236 is linked to the National Correct Coding Initiative (NCCI) procedure-to-procedure edits, or to state workers\' compensation fee schedule rules. Two services billed for the same patient on the same day form a code pair that should not be paid together as billed.',
      'Medicare contractors often send CO-236 with a remark code such as N657 (this procedure/modifier combination is not compatible with another procedure performed on the same day). The fix depends on the edit\'s modifier indicator: some pairs can be paid with a documented modifier, others never.',
    ],
    causes: [
      { title: 'NCCI code pair billed without a modifier', text: 'The column 2 code was billed with its column 1 code on the same day without a modifier showing a separate, distinct service.' },
      { title: 'Modifier not allowed for the pair', text: 'The edit has a modifier indicator of 0, so no modifier can bypass it, yet both codes were billed.' },
      { title: 'Wrong or conflicting modifier', text: 'A modifier on one line conflicts with a modifier or service on another line, such as the wrong anatomic modifier.' },
      { title: 'Workers\' compensation fee schedule rules', text: 'A state workers\' compensation fee schedule does not allow the combination.' },
    ],
    fix: [
      { title: 'Look up the NCCI edit', text: 'Check the CMS NCCI procedure-to-procedure table for the code pair and its modifier indicator for the date of service.' },
      { title: 'Check the documentation', text: 'Confirm whether the record shows a separate session, site, incision or encounter that supports a modifier.' },
      { title: 'Correct the modifier when supported', text: 'If the indicator is 1 and the record supports it, add modifier 59 or the right X modifier (XE, XS, XP, XU) or an anatomic modifier, and send a corrected claim.' },
      { title: 'Write off when the edit applies', text: 'If the services are not distinct or the indicator is 0, post the bundled line as a contractual adjustment.' },
      { title: 'Appeal a valid modifier denial', text: 'If a valid, documented modifier was already on the claim, appeal with the record.' },
    ],
    appeal: [
      'Appeal when the claim already carried a modifier allowed by the edit and the documentation shows a distinct service.',
      'Include the procedure notes for both services and point to the separate site, session or encounter.',
    ],
    prevent: [
      'Run NCCI procedure-to-procedure edits in the claim scrubber with the current quarterly tables.',
      'Train coders and providers on when modifier 59 and the X modifiers are supported.',
      'Audit modifier 59 use regularly; payers review it closely.',
    ],
    faqs: [
      { question: 'What does denial code CO-236 mean?', answer: 'CO-236 means the procedure, or procedure and modifier combination, is not compatible with another procedure provided on the same day according to NCCI or workers\' compensation rules.' },
      { question: 'How do I fix a CO-236 denial?', answer: 'Look up the NCCI edit for the code pair. If its modifier indicator allows it and the record shows a distinct service, add the right modifier and send a corrected claim. Otherwise, write the line off.' },
      { question: 'Can I bill the patient for CO-236?', answer: 'No. CO-236 is a coding edit under group code CO, so the amount cannot be billed to the patient.' },
      { question: 'What remark code comes with CO-236?', answer: 'Medicare contractors often send N657: this procedure/modifier combination is not compatible with another procedure performed on the same day.' },
      { question: 'What is the difference between CO-236 and CO-97?', answer: 'CO-97 means the service is included in another service already paid. CO-236 is specific to same-day code pair and modifier combinations under NCCI or workers\' compensation rules.' },
    ],
    relatedCodes: ['co-97', 'co-4', 'co-234'],
  },
  {
    slug: 'co-226',
    code: 'CO-226',
    carc: '226',
    group: 'CO',
    name: 'Information requested from the provider not provided',
    official: 'Information requested from the Billing/Rendering Provider was not provided or not provided timely or was insufficient/incomplete. At least one Remark Code must be provided (may be comprised of either the NCPDP Reject Reason Code, or Remittance Advice Remark Code that is not an ALERT.)',
    definition:
      'Denial code CO-226 means the payer asked the billing or rendering provider for information, such as medical records or provider details, and it was not sent, was late or was incomplete; read the remark code, send the requested information and ask for reprocessing or appeal.',
    seoTitle: 'CO-226 Denial Code: Requested Information Not Provided',
    seoDescription:
      'CO-226 means information the payer requested from the provider was not sent, was late or incomplete. How to find the request, send it and get the claim reprocessed.',
    glance: [
      { label: 'Group code', value: 'Usually CO' },
      { label: 'Bill the patient?', value: 'No' },
      { label: 'Usual fix', value: 'Send the requested information and ask for reprocessing' },
      { label: 'Appeal needed?', value: 'Sometimes, depending on the payer process' },
    ],
    intro: [
      'CARC 226 means the payer asked the provider for something before deciding the claim and did not get it in time, or got something incomplete. The request may have been a records request letter, a portal message or a development request.',
      'A remark code is required with CARC 226 and usually names what was missing. Its partner code is CARC 227, which is used when the information was requested from the patient, insured or responsible party instead of the provider.',
    ],
    causes: [
      { title: 'Records request missed', text: 'A letter asking for medical records was sent to an old address, to a provider who left, or sat unanswered past the deadline.' },
      { title: 'Incomplete records sent', text: 'Records were sent but were missing the note for the date of service, signatures, orders or the pages the payer asked for.' },
      { title: 'Provider data missing', text: 'The payer asked for provider details, such as enrollment, affiliation or revalidation information, that were not completed.' },
      { title: 'Late response', text: 'The information was sent after the payer\'s deadline, so the claim was denied first.' },
    ],
    fix: [
      { title: 'Read the remark code', text: 'The required RARC tells you what information the payer expected.' },
      { title: 'Find the original request', text: 'Check the portal, mail and correspondence for the request letter and its deadline.' },
      { title: 'Send complete information', text: 'Send exactly what was asked for, with the claim number on every page, through the channel the payer named.' },
      { title: 'Ask for reprocessing or appeal', text: 'Follow the payer\'s process: some reopen the claim when the records arrive, others need a formal appeal.' },
      { title: 'Fix provider data at the source', text: 'If the request was for enrollment or affiliation details, complete them with the payer, then resubmit.' },
    ],
    appeal: [
      'Appeal when the requested information was sent on time and complete, or when the payer\'s process requires an appeal to review records.',
      'Include the payer\'s request letter, proof of the date sent, and the full set of records requested.',
    ],
    prevent: [
      'Route all payer correspondence to one work queue with deadlines tracked daily.',
      'Keep provider addresses and contacts current with every payer.',
      'Use a records-request checklist so every response includes the date-of-service note, signatures and orders.',
    ],
    faqs: [
      { question: 'What does denial code CO-226 mean?', answer: 'CO-226 means information requested from the billing or rendering provider was not provided, not provided on time, or was incomplete. A remark code explains what was missing.' },
      { question: 'How do I fix a CO-226 denial?', answer: 'Read the remark code, find the original request, send the complete information through the payer\'s channel with the claim number, and ask for reprocessing or appeal as the payer requires.' },
      { question: 'Can I bill the patient for CO-226?', answer: 'No. CO-226 is a provider-side documentation issue under group code CO, so the patient cannot be billed.' },
      { question: 'What is the difference between CO-226 and PR-227?', answer: 'CARC 226 is used when the information was requested from the provider. CARC 227 is used when it was requested from the patient, insured or responsible party.' },
      { question: 'What is the difference between CO-226 and CO-252?', answer: 'CO-252 means an attachment or other documentation is required to adjudicate the claim. CO-226 means the payer already asked the provider for information and did not receive it in time or in full.' },
    ],
    relatedCodes: ['co-252', 'co-16', 'co-50'],
  },
  {
    slug: 'co-129',
    code: 'CO-129',
    carc: '129',
    group: 'CO',
    name: 'Prior processing information appears incorrect',
    official: 'Prior processing information appears incorrect. At least one Remark Code must be provided (may be comprised of either the NCPDP Reject Reason Code, or Remittance Advice Remark Code that is not an ALERT.)',
    definition:
      'Denial code CO-129 ("Prior processing information appears incorrect.") means the payer believes the information about how an earlier payer processed the claim is wrong or does not match, most often on a secondary claim; check the primary payer\'s remittance, correct the prior payment data and resubmit.',
    seoTitle: 'CO-129 Denial Code: Prior Processing Info Incorrect & Fix',
    seoDescription:
      'CO-129 means prior processing information appears incorrect, usually primary payer data on a secondary claim. How to match the primary EOB, correct it and resubmit.',
    glance: [
      { label: 'Group code', value: 'Usually CO' },
      { label: 'Bill the patient?', value: 'No' },
      { label: 'Usual fix', value: 'Match the primary remittance and resubmit' },
      { label: 'Appeal needed?', value: 'Rarely; a corrected claim usually fixes it' },
    ],
    intro: [
      'CARC 129 is a coordination of benefits code. When a claim goes to a secondary or tertiary payer, it must carry what the earlier payer allowed, paid and adjusted. CO-129 says that information looks wrong to the payer: amounts that do not add up, adjustments that do not match the primary remittance, or a prior payer that should not be there.',
      'A remark code is required with CARC 129 and points to the data element in question. The fix is to rebuild the secondary claim from the primary payer\'s remittance, line by line.',
    ],
    causes: [
      { title: 'Primary payment amounts do not balance', text: 'The billed amount does not equal the primary paid amount plus all adjustments on the claim or line.' },
      { title: 'Adjustment group or reason codes changed', text: 'The primary payer\'s CAS segments were re-keyed with different group codes, reason codes or amounts.' },
      { title: 'Line-level data does not match', text: 'Lines were split, combined or reordered, so the prior payment data no longer lines up with the services.' },
      { title: 'Wrong or missing prior payer', text: 'The claim lists a primary payer that is not on file for the patient, or the primary payer\'s ID or adjudication date is wrong.' },
    ],
    fix: [
      { title: 'Read the remark code', text: 'The RARC tells you which prior processing field the payer questioned.' },
      { title: 'Pull the primary remittance', text: 'Get the primary ERA or EOB for the same dates of service and lines.' },
      { title: 'Rebuild the COB data', text: 'Enter the primary allowed, paid and each adjustment exactly as reported, and check that every line balances.' },
      { title: 'Confirm the order of payers', text: 'Verify coordination of benefits with both payers so the secondary has the same primary on file.' },
      { title: 'Resubmit the secondary claim', text: 'Send the corrected claim within the secondary payer\'s filing limit.' },
    ],
    appeal: [
      'Ask for reprocessing or appeal when the prior payment data on the claim already matches the primary remittance exactly.',
      'Include the primary payer\'s remittance and the claim showing the matching amounts.',
    ],
    prevent: [
      'Send secondary claims electronically from the primary ERA so COB data is not re-keyed by hand.',
      'Add a scrubber edit that checks each line balances before a secondary claim is sent.',
      'Update coordination of benefits at every visit.',
    ],
    faqs: [
      { question: 'What does denial code CO-129 mean?', answer: 'CO-129 means "Prior processing information appears incorrect." The payer thinks the data about how an earlier payer processed the claim is wrong, usually on a secondary claim.' },
      { question: 'How do I fix a CO-129 denial?', answer: 'Read the remark code, pull the primary payer\'s remittance, re-enter the primary allowed, paid and adjustment amounts exactly, check that every line balances, and resubmit the secondary claim.' },
      { question: 'Can I bill the patient for CO-129?', answer: 'No. It is a claim data issue under group code CO. Correct the claim so the secondary payer can process it.' },
      { question: 'What is the difference between CO-129 and CO-22?', answer: 'CO-22 says the care may be covered by another payer under coordination of benefits. CO-129 says the claim does show prior payer information, but that information appears incorrect.' },
      { question: 'Why does a secondary claim need to balance?', answer: 'Payers check that the billed amount equals the prior payer\'s payment plus all adjustments. If it does not, they cannot tell what the secondary owes and deny the claim.' },
    ],
    relatedCodes: ['co-22', 'co-23', 'co-16'],
  },
  {
    slug: 'co-131',
    code: 'CO-131',
    carc: '131',
    group: 'CO',
    name: 'Claim specific negotiated discount',
    official: 'Claim specific negotiated discount.',
    definition:
      'Denial code CO-131 ("Claim specific negotiated discount.") means the payment was reduced by a discount negotiated for this particular claim, such as a single-case agreement or a repricing network agreement; confirm the agreement and rate, then post the amount as a contractual adjustment.',
    seoTitle: 'CO-131 Denial Code: Claim Specific Negotiated Discount',
    seoDescription:
      'CO-131 means a claim-specific negotiated discount was applied, such as a single-case agreement or repricing. How to verify it, post it and dispute an unagreed discount.',
    glance: [
      { label: 'Group code', value: 'Usually CO' },
      { label: 'Bill the patient?', value: 'No' },
      { label: 'Usual fix', value: 'Verify the agreement, then post as an adjustment' },
      { label: 'Appeal needed?', value: 'Only if no discount was agreed' },
    ],
    intro: [
      'CARC 131 is a reduction, not a denial. It tells you the payer applied a discount that was negotiated for this specific claim, rather than the standard contract rate that CO-45 reflects.',
      'It is common with single-case agreements for out-of-network services and with third-party repricing networks. Post it only after checking that a discount was actually agreed, and at that amount.',
    ],
    causes: [
      { title: 'Single-case agreement', text: 'The practice agreed to a rate for one patient or episode of care, often for an out-of-network service.' },
      { title: 'Repricing or rental network', text: 'A third-party network repriced the claim under an agreement the practice signed, or one the payer believes applies.' },
      { title: 'Prompt-pay or negotiated settlement', text: 'A discount was agreed in exchange for faster payment or to settle a disputed claim.' },
    ],
    fix: [
      { title: 'Find the agreement', text: 'Locate the single-case agreement, network contract or settlement the payer applied.' },
      { title: 'Check the math', text: 'Confirm the paid amount matches the agreed rate or discount for each line.' },
      { title: 'Post the adjustment', text: 'If the discount matches what was agreed, post the CO-131 amount as a contractual adjustment.' },
      { title: 'Dispute an unagreed discount', text: 'If no agreement exists, or the rate is wrong, ask the payer or repricer to identify the contract and reprocess.' },
    ],
    appeal: [
      'Dispute or appeal when the practice never agreed to the discount, or the payer applied the wrong rate.',
      'Include the signed agreement (or a statement that none exists), the expected rate, and the remittance.',
    ],
    prevent: [
      'Keep every single-case agreement in the payer file with the claim, rate and dates it covers.',
      'Review which repricing networks your contracts allow, and track any you have not agreed to.',
      'Compare payments with agreed rates during payment posting, not months later.',
    ],
    faqs: [
      { question: 'What does denial code CO-131 mean?', answer: 'CO-131 means "Claim specific negotiated discount." The payer reduced the payment by a discount negotiated for this particular claim, such as a single-case agreement.' },
      { question: 'Is CO-131 a denial?', answer: 'No. It is a payment reduction. If the discount was agreed, post it as a contractual adjustment.' },
      { question: 'Can I bill the patient for CO-131?', answer: 'No. With group code CO the discount is a contractual adjustment and cannot be billed to the patient.' },
      { question: 'What is the difference between CO-131 and CO-45?', answer: 'CO-45 reflects the standard contracted or fee schedule amount. CO-131 is a discount negotiated for a specific claim, such as a single-case agreement or repricing.' },
      { question: 'What if I never agreed to the discount?', answer: 'Ask the payer or repricing network which agreement it applied. If there is none, dispute the reduction and ask for reprocessing at the correct rate.' },
    ],
    relatedCodes: ['co-45', 'co-24', 'co-242'],
  },
  {
    slug: 'co-150',
    code: 'CO-150',
    carc: '150',
    group: 'CO',
    name: 'Information does not support this level of service',
    official: 'Payer deems the information submitted does not support this level of service.',
    definition:
      'Denial code CO-150 ("Payer deems the information submitted does not support this level of service.") means the payer reviewed the claim or records and decided they do not support the level billed, most often a high-level E/M visit; compare the documentation with the level, then accept a lower level or appeal with the record.',
    seoTitle: 'CO-150 Denial Code: Level of Service Not Supported & Fix',
    seoDescription:
      'CO-150 means the payer deems the information does not support the level of service billed, often an E/M level. How to review documentation, rebill or appeal.',
    glance: [
      { label: 'Group code', value: 'Usually CO' },
      { label: 'Bill the patient?', value: 'No' },
      { label: 'Usual fix', value: 'Review the note; rebill a supported level or appeal' },
      { label: 'Appeal needed?', value: 'Yes, if the record supports the level billed' },
    ],
    intro: [
      'CARC 150 is a level-of-service decision. The payer is not saying the service was not performed; it is saying the documentation does not support the level billed. It is most common on office and hospital E/M visits at levels 4 and 5, critical care and other services billed by level.',
      'Its companion code CARC 151 is used when the payer says the information does not support the number or frequency of services, rather than the level.',
    ],
    causes: [
      { title: 'Medical decision making not documented', text: 'The note does not show the problems, data and risk needed for the level billed.' },
      { title: 'Time not documented', text: 'A time-based level was billed, but the total time on the date of the encounter is not recorded.' },
      { title: 'Payer audit or downcoding program', text: 'The payer reviews high-level visits by algorithm or audit and reduces those it thinks are not supported.' },
      { title: 'Cloned or template notes', text: 'Copied text makes visits look alike and does not show what was done for this patient on this date.' },
    ],
    fix: [
      { title: 'Read the remark code and payer letter', text: 'Check whether the payer denied the line or paid it at a lower level.' },
      { title: 'Review the note against the level', text: 'Score medical decision making or total time using the current CPT E/M guidelines.' },
      { title: 'Rebill if the level was too high', text: 'If the record supports a lower level, send a corrected claim at that level.' },
      { title: 'Appeal if the record supports the level', text: 'Send the note with a short summary of the problems, data, risk or time that meet the level billed.' },
    ],
    appeal: [
      'Appeal when the documentation meets the level billed under the current CPT E/M guidelines.',
      'Include the full note and a short table matching each element of medical decision making, or the documented time, to the level.',
    ],
    prevent: [
      'Audit a sample of high-level visits for each provider every quarter.',
      'Train providers on documenting medical decision making and total time.',
      'Avoid cloned notes; document what is specific to the visit.',
    ],
    faqs: [
      { question: 'What does denial code CO-150 mean?', answer: 'CO-150 means "Payer deems the information submitted does not support this level of service." The payer decided the documentation does not support the level billed, often an E/M level.' },
      { question: 'How do I fix a CO-150 denial?', answer: 'Review the note against the level billed. If it supports a lower level, send a corrected claim. If it supports the level billed, appeal with the record and a summary of how it meets the level.' },
      { question: 'Can I bill the patient for CO-150?', answer: 'No. With group code CO the reduction is the provider\'s responsibility.' },
      { question: 'What is the difference between CO-150 and CO-151?', answer: 'CO-150 is about the level of service. CO-151 is about the number or frequency of services, such as units above a limit.' },
      { question: 'Is CO-150 the same as downcoding?', answer: 'It is often how a payer reports downcoding: the claim is paid or denied based on a lower level than billed because the payer thinks the record does not support it.' },
    ],
    relatedCodes: ['co-151', 'co-50', 'co-11'],
  },
  {
    slug: 'co-242',
    code: 'CO-242',
    carc: '242',
    group: 'CO',
    name: 'Services not provided by network or primary care providers',
    official: 'Services not provided by network/primary care providers.',
    definition:
      'Denial code CO-242 ("Services not provided by network/primary care providers.") means the patient\'s plan pays only when the service is provided by an in-network or designated primary care provider, and the provider on the claim is not one; check network status and the patient\'s plan, then correct, appeal or ask about out-of-network rules.',
    seoTitle: 'CO-242 Denial Code: Out-of-Network Provider Meaning & Fix',
    seoDescription:
      'CO-242 means services were not provided by network or primary care providers. How to check network status, PCP assignment and referrals, and fix or appeal it.',
    glance: [
      { label: 'Group code', value: 'Usually CO (PR in some cases)' },
      { label: 'Bill the patient?', value: 'Only if the group code is PR and rules allow' },
      { label: 'Usual fix', value: 'Check network status and PCP; correct or appeal' },
      { label: 'Appeal needed?', value: 'Yes, if the provider was in network' },
    ],
    intro: [
      'CARC 242 is a network rule. HMO, EPO and some Medicaid and Medicare Advantage plans pay only for services from network providers, or from the patient\'s assigned primary care provider (PCP). When the payer does not see the provider as in network or as the PCP, it uses CARC 242.',
      'CARC 242 and its companion 243 (services not authorized by network/primary care providers) replaced the older CARC 38. Network denials are often fixable when the provider is in fact contracted, or when an exception applies.',
    ],
    causes: [
      { title: 'Provider not in the plan\'s network', text: 'The practice is contracted with the payer, but not for the patient\'s specific plan or product.' },
      { title: 'Rendering provider not credentialed', text: 'The group is in network, but the individual provider is not yet credentialed or linked.' },
      { title: 'Patient assigned to a different PCP', text: 'The plan requires visits with the assigned primary care provider, and the claim came from another provider.' },
      { title: 'Wrong plan or payer on the claim', text: 'The patient changed plans, and the claim went to a plan where the provider is not in network.' },
    ],
    fix: [
      { title: 'Check network status for the date of service', text: 'Confirm the group and the rendering provider are in network for the patient\'s specific plan.' },
      { title: 'Check the PCP assignment', text: 'If the plan requires a PCP, confirm who is assigned and whether a referral was needed.' },
      { title: 'Correct the claim data', text: 'If the wrong NPI, tax ID or plan was billed, correct it and resubmit.' },
      { title: 'Appeal with proof of participation', text: 'If the provider was in network, appeal with the contract or credentialing approval and effective date.' },
      { title: 'Ask about exceptions', text: 'Emergency care, continuity of care and network adequacy gaps can allow payment; request the exception in writing.' },
    ],
    appeal: [
      'Appeal when the provider was contracted and credentialed for the patient\'s plan on the date of service.',
      'Include the participation agreement or approval letter with effective dates, or the emergency or continuity-of-care documentation.',
    ],
    prevent: [
      'Verify network status for the patient\'s exact plan, not just the payer, before scheduling.',
      'Check PCP assignment and referral rules for HMO and Medicaid plans at intake.',
      'Do not schedule a new provider with a plan until credentialing and linkage are approved.',
    ],
    faqs: [
      { question: 'What does denial code CO-242 mean?', answer: 'CO-242 means "Services not provided by network/primary care providers." The plan pays only for in-network or designated primary care providers, and the provider on the claim is not one of them.' },
      { question: 'How do I fix a CO-242 denial?', answer: 'Confirm the group and rendering provider were in network for the patient\'s plan on the date of service, check PCP and referral rules, correct any claim data errors, and appeal with proof of participation if the provider was in network.' },
      { question: 'Can I bill the patient for CO-242?', answer: 'Not when the group code is CO. Only when the payer assigns it as patient responsibility (PR), and federal and state rules such as the No Surprises Act allow, can the patient be billed.' },
      { question: 'What is the difference between CO-242 and CO-243?', answer: 'CARC 242 means the services were not provided by network or primary care providers. CARC 243 means they were not authorized by network or primary care providers.' },
      { question: 'Does CO-242 apply to emergency care?', answer: 'Emergency services usually have special protections. If emergency care was denied with CO-242, appeal with the emergency documentation and check the No Surprises Act and plan rules.' },
    ],
    relatedCodes: ['co-256', 'co-197', 'co-109'],
  },
  {
    slug: 'co-a1',
    code: 'CO-A1',
    carc: 'A1',
    group: 'CO',
    name: 'Claim or service denied (see remark code)',
    official: 'Claim/Service denied. At least one Remark Code must be provided (may be comprised of either the NCPDP Reject Reason Code, or Remittance Advice Remark Code that is not an ALERT.)',
    definition:
      'Denial code CO-A1 ("Claim/Service denied.") is a general denial: the reason is given only in the remark code (RARC) or NCPDP reject code sent with it; read that remark code, fix what it names and resubmit or appeal.',
    seoTitle: 'CO-A1 Denial Code: Claim/Service Denied Meaning & Fix',
    seoDescription:
      'CO-A1 means claim or service denied, with the real reason in the remark code. How to read the RARC, fix the claim, and when to call the payer or appeal.',
    glance: [
      { label: 'Group code', value: 'Usually CO' },
      { label: 'Bill the patient?', value: 'Not when CO' },
      { label: 'Usual fix', value: 'Read the remark code and fix what it names' },
      { label: 'Appeal needed?', value: 'Depends on the remark code' },
    ],
    intro: [
      'CARC A1 is one of the most general reason codes. It says only that the claim or service was denied. X12 requires at least one remark code with it, and that remark code is where the actual reason is.',
      'Treat CO-A1 as a pointer: the next step is always the remark code. If no remark code came with it, call the payer and ask for the specific reason before changing anything on the claim.',
    ],
    causes: [
      { title: 'Payer-specific edit', text: 'The payer applied an internal rule that has no dedicated CARC, and explained it in a remark code.' },
      { title: 'Missing or invalid claim data', text: 'The remark code points to a missing or invalid field, such as an identifier or code.' },
      { title: 'Coverage or policy rule', text: 'The remark code points to a policy, benefit limit or documentation requirement.' },
      { title: 'Remark code missing or unclear', text: 'The remittance carries A1 without a remark code, or with one that does not explain the denial.' },
    ],
    fix: [
      { title: 'Read every remark code on the line', text: 'Look up each RARC or NCPDP reject code; it names what to fix.' },
      { title: 'Check the claim against it', text: 'Compare the field, policy or document the remark code names with the claim and the record.' },
      { title: 'Correct and resubmit', text: 'If the claim was wrong, send a corrected claim (frequency code 7).' },
      { title: 'Appeal when the claim was right', text: 'If the claim met the rule the remark code names, appeal with the supporting records.' },
      { title: 'Call the payer if no reason is given', text: 'Ask for the specific denial reason and note the call reference number.' },
    ],
    appeal: [
      'Appeal when the remark code names a rule the claim already met, or when the denial reason is wrong.',
      'Include the records and policy that answer the remark code, and the call reference if the payer explained the denial by phone.',
    ],
    prevent: [
      'Track CO-A1 denials by payer and remark code to find the underlying edit.',
      'Turn repeated remark codes into claim scrubber rules.',
      'Keep payer bulletins and policy updates where billers can find them.',
    ],
    faqs: [
      { question: 'What does denial code CO-A1 mean?', answer: 'CO-A1 means "Claim/Service denied." It is a general denial, and the specific reason is in the remark code (RARC) or NCPDP reject code sent with it.' },
      { question: 'How do I fix a CO-A1 denial?', answer: 'Read the remark code on the line, fix the claim data, coding or documentation it names, and resubmit or appeal. If there is no remark code, call the payer for the reason.' },
      { question: 'Can I bill the patient for CO-A1?', answer: 'Not when the group code is CO. The amount is the provider\'s responsibility unless the payer assigns it to the patient with group code PR.' },
      { question: 'Why does CO-A1 need a remark code?', answer: 'Because A1 does not say why the claim was denied. X12 requires at least one remark code with it so the provider knows what to fix.' },
      { question: 'What is the difference between CO-A1 and CO-16?', answer: 'CO-16 means the claim lacks information or has submission or billing errors. CO-A1 is a general denial whose reason can be anything the remark code names.' },
    ],
    relatedCodes: ['co-16', 'co-96', 'co-50'],
  },
  {
    slug: 'co-256',
    code: 'CO-256',
    carc: '256',
    group: 'CO',
    name: 'Service not payable per managed care contract',
    official: 'Service not payable per managed care contract.',
    definition:
      'Denial code CO-256 ("Service not payable per managed care contract.") means the payer will not pay the service under the terms of the managed care contract, for example because it is excluded, carved out, covered by capitation or needs authorization; check the contract and remark code, then write off, rebill the right entity or appeal.',
    seoTitle: 'CO-256 Denial Code: Not Payable Per Managed Care Contract',
    seoDescription:
      'CO-256 means the service is not payable per the managed care contract. Common carve-outs, capitation and authorization causes, and how to fix, rebill or appeal.',
    glance: [
      { label: 'Group code', value: 'Usually CO' },
      { label: 'Bill the patient?', value: 'No' },
      { label: 'Usual fix', value: 'Check the contract; write off, rebill or appeal' },
      { label: 'Appeal needed?', value: 'Yes, if the contract allows payment' },
    ],
    intro: [
      'CARC 256 is a contract decision. Under a managed care contract (HMO, Medicaid managed care, Medicare Advantage or a delegated group), the payer has decided the service is not payable as billed. With group code CO, the provider agreed to these terms and cannot bill the patient.',
      'The common reasons are a service the contract excludes, a service carved out to another entity (such as behavioral health or lab vendors), a service included in capitation, or a missing authorization the contract requires.',
    ],
    causes: [
      { title: 'Service carved out', text: 'The plan sends certain services, such as lab, imaging or behavioral health, to a different vendor or entity.' },
      { title: 'Included in capitation', text: 'The service is covered by a capitation payment to the practice or a delegated group, not paid per claim.' },
      { title: 'Excluded by the contract', text: 'The contract does not include the service for that plan or provider type.' },
      { title: 'Authorization required by the contract', text: 'The contract requires an authorization or referral that was not on file.' },
    ],
    fix: [
      { title: 'Read the remark code', text: 'It often names the specific contract rule or carve-out.' },
      { title: 'Check the managed care contract', text: 'Review covered services, carve-outs, capitation and authorization terms for the plan.' },
      { title: 'Rebill the right entity', text: 'If the service is carved out, bill the vendor or delegated group responsible for it.' },
      { title: 'Post a write-off when the contract applies', text: 'If the service is excluded or included in capitation, post the amount as a contractual adjustment.' },
      { title: 'Appeal when the contract allows payment', text: 'Quote the contract section that covers the service and include any authorization.' },
    ],
    appeal: [
      'Appeal when the contract covers the service for that plan and any required authorization was in place.',
      'Include the relevant contract section, the authorization or referral, and the claim details.',
    ],
    prevent: [
      'Keep a carve-out and capitation list for each managed care contract where schedulers and billers can see it.',
      'Check authorization and referral rules for managed care plans before scheduling.',
      'Review CO-256 trends by plan to catch contract changes early.',
    ],
    faqs: [
      { question: 'What does denial code CO-256 mean?', answer: 'CO-256 means "Service not payable per managed care contract." The payer will not pay the service under the terms of the managed care contract.' },
      { question: 'How do I fix a CO-256 denial?', answer: 'Read the remark code and review the contract. Rebill the responsible entity if the service is carved out, write it off if it is excluded or capitated, or appeal with the contract if it allows payment.' },
      { question: 'Can I bill the patient for CO-256?', answer: 'No. With group code CO the provider agreed to the contract terms and cannot bill the patient.' },
      { question: 'What is the difference between CO-256 and CO-24?', answer: 'CO-24 says the charges are covered under a capitation agreement or managed care plan. CO-256 is broader: the service is not payable under the managed care contract for any reason, including carve-outs and exclusions.' },
      { question: 'What is a carve-out?', answer: 'A carve-out is a service the plan pays through a separate vendor or entity, such as a lab, radiology or behavioral health company, instead of through the main contract.' },
    ],
    relatedCodes: ['co-24', 'co-242', 'co-197'],
  },
  {
    slug: 'co-b7',
    code: 'CO-B7',
    carc: 'B7',
    group: 'CO',
    name: 'Provider not certified or eligible on this date of service',
    official: 'This provider was not certified/eligible to be paid for this procedure/service on this date of service. Usage: Refer to the 835 Healthcare Policy Identification Segment (loop 2110 Service Payment Information REF), if present.',
    definition:
      'Denial code B7 ("This provider was not certified/eligible to be paid for this procedure/service on this date of service.") means the payer\'s records show the provider was not enrolled, certified or eligible for that service on the date it was performed; check enrollment dates, certifications such as CLIA, and the provider\'s scope, then fix the record and resubmit.',
    seoTitle: 'B7 Denial Code (CO-B7): Provider Not Certified & How to Fix',
    seoDescription:
      'Denial code B7 means the provider was not certified or eligible for the service on the date of service. Enrollment dates, CLIA and scope causes, and how to fix it.',
    glance: [
      { label: 'Group code', value: 'Usually CO' },
      { label: 'Bill the patient?', value: 'No' },
      { label: 'Usual fix', value: 'Fix enrollment or certification, then resubmit' },
      { label: 'Appeal needed?', value: 'Only if the provider was eligible on that date' },
    ],
    intro: [
      'CARC B7 is about the provider on the date of service. The payer is saying that, on that date, the provider was not enrolled, not certified for that kind of service, or not allowed to bill it. Medicare contractors use it when the date of service is before the provider\'s effective date or after a termination date, and when a procedure is outside the provider\'s scope.',
      'Laboratory services are a common case: a test billed under a CLIA certificate that does not cover that test, or a CLIA number that is missing or expired on the date of service.',
    ],
    causes: [
      { title: 'Service before the enrollment effective date', text: 'The provider saw patients before the payer\'s effective date for enrollment.' },
      { title: 'Enrollment terminated or deactivated', text: 'Revalidation was missed or the enrollment ended, and claims continued.' },
      { title: 'CLIA certificate does not cover the test', text: 'The lab\'s CLIA certificate type (for example a certificate of waiver) does not allow the test billed, or the CLIA number is missing.' },
      { title: 'Service outside the provider\'s scope', text: 'The provider type or license is not allowed to bill that service with this payer.' },
    ],
    fix: [
      { title: 'Check the provider\'s enrollment dates', text: 'Confirm effective and termination dates with the payer for the date of service.' },
      { title: 'Check certifications', text: 'For labs, confirm the CLIA number on the claim and that the certificate covers the test; for facilities, confirm the certification.' },
      { title: 'Correct the claim', text: 'If the wrong NPI, CLIA number or provider was billed, send a corrected claim.' },
      { title: 'Fix enrollment and ask about retro dates', text: 'Complete or reactivate enrollment and ask whether a retroactive effective date is allowed.' },
      { title: 'Resubmit within the filing limit', text: 'Once fixed, resubmit held and denied claims before the timely filing deadline.' },
    ],
    appeal: [
      'Appeal when the provider was enrolled and certified for the service on the date of service and the payer\'s file is wrong.',
      'Include the enrollment approval, effective dates, CLIA certificate and the claim numbers.',
    ],
    prevent: [
      'Do not bill a new provider\'s services until enrollment is approved with an effective date.',
      'Track revalidation and CLIA renewal dates.',
      'Check that lab tests match the CLIA certificate type before billing.',
    ],
    faqs: [
      { question: 'What does denial code B7 mean?', answer: 'B7 means "This provider was not certified/eligible to be paid for this procedure/service on this date of service." The payer\'s records show the provider was not eligible for that service on that date.' },
      { question: 'How do I fix a CO-B7 denial?', answer: 'Check the provider\'s enrollment effective and termination dates, CLIA or other certifications, and scope for the service. Correct the claim or the enrollment, then resubmit within the filing limit.' },
      { question: 'Can I bill the patient for CO-B7?', answer: 'No. With group code CO it is a provider enrollment or certification issue and cannot be billed to the patient.' },
      { question: 'Why do lab claims deny with B7?', answer: 'Often because the CLIA number is missing or invalid, or the lab\'s CLIA certificate does not cover the test billed on that date.' },
      { question: 'What is the difference between B7 and CO-299?', answer: 'CO-299 says the billing provider is not eligible to receive payment for the service. B7 focuses on the provider not being certified or eligible for the service on that date of service.' },
    ],
    relatedCodes: ['co-299', 'co-242', 'co-16'],
  },
  {
    slug: 'co-55',
    code: 'CO-55',
    carc: '55',
    group: 'CO',
    name: 'Experimental or investigational service',
    official: 'Procedure/treatment/drug is deemed experimental/investigational by the payer. Usage: Refer to the 835 Healthcare Policy Identification Segment (loop 2110 Service Payment Information REF), if present.',
    definition:
      'Denial code CO-55 ("Procedure/treatment/drug is deemed experimental/investigational by the payer.") means the payer\'s policy treats the service, treatment or drug as experimental or investigational, so it is not covered; check the policy cited on the 835, and appeal with clinical evidence and guidelines if the service is accepted care for this patient.',
    seoTitle: 'CO-55 Denial Code: Experimental/Investigational & Appeal',
    seoDescription:
      'CO-55 means the payer deems the procedure, treatment or drug experimental or investigational. How to find the policy, appeal with evidence, and prevent it.',
    glance: [
      { label: 'Group code', value: 'Usually CO (PR with advance agreement)' },
      { label: 'Bill the patient?', value: 'Only with a signed advance agreement' },
      { label: 'Usual fix', value: 'Check the payer policy; appeal with clinical evidence' },
      { label: 'Appeal needed?', value: 'Yes, when evidence supports the service' },
    ],
    intro: [
      'CARC 55 is a coverage decision based on the payer\'s medical policy. The payer considers the procedure, treatment or drug not proven effective for the use billed. The policy ID is often in the 835 Healthcare Policy Identification Segment.',
      'CO-55 is common with new technology, Category III CPT codes, off-label drug use and newer genetic tests. Payers update these policies often, so a service denied last year may be covered now.',
    ],
    causes: [
      { title: 'Payer medical policy excludes the service', text: 'The payer\'s policy lists the service as experimental or investigational for the diagnosis billed.' },
      { title: 'Category III or new technology code', text: 'Emerging technology codes are often not covered until evidence and policy catch up.' },
      { title: 'Off-label drug use', text: 'A drug was given for a use outside its approval, and the payer does not accept the compendia support.' },
      { title: 'Diagnosis not in the covered indications', text: 'The service is covered for some conditions, but not the one billed.' },
    ],
    fix: [
      { title: 'Find the policy', text: 'Read the 835 policy reference and pull the payer\'s current medical policy for the service.' },
      { title: 'Check the diagnosis and coding', text: 'Confirm the diagnosis and code billed match what the policy covers; correct them if the record supports a covered indication.' },
      { title: 'Gather clinical evidence', text: 'Collect peer-reviewed studies, specialty society guidelines or compendia listings that support the service.' },
      { title: 'Appeal with a letter of medical necessity', text: 'Have the provider explain why the service is accepted care for this patient, citing the evidence.' },
      { title: 'Check for a signed agreement', text: 'If the patient signed an advance agreement accepting financial responsibility, bill under the payer\'s and state\'s rules.' },
    ],
    appeal: [
      'Appeal when published evidence or guidelines support the service for the patient\'s condition, or the payer\'s policy has changed.',
      'Include the letter of medical necessity, the clinical notes and the evidence cited.',
    ],
    prevent: [
      'Check medical policies before scheduling new technology, Category III and off-label services.',
      'Request a pre-service review or predetermination when the payer offers one.',
      'Get a signed advance agreement when coverage is uncertain.',
    ],
    faqs: [
      { question: 'What does denial code CO-55 mean?', answer: 'CO-55 means "Procedure/treatment/drug is deemed experimental/investigational by the payer." The payer\'s medical policy does not cover the service as billed.' },
      { question: 'How do I fix a CO-55 denial?', answer: 'Pull the payer\'s medical policy, check the diagnosis and coding, and appeal with a letter of medical necessity and clinical evidence if the service is accepted care for the patient.' },
      { question: 'Can I bill the patient for CO-55?', answer: 'Not when the group code is CO, unless the patient signed an advance agreement and payer and state rules allow it.' },
      { question: 'Can a CO-55 denial be overturned?', answer: 'Yes, sometimes. Appeals succeed when guidelines or published evidence support the service for the patient\'s condition, or when the payer\'s policy has changed.' },
      { question: 'What is the difference between CO-55 and CO-50?', answer: 'CO-50 means the service was not medically necessary for this patient. CO-55 means the payer considers the service itself experimental or investigational.' },
    ],
    relatedCodes: ['co-50', 'co-96', 'co-204'],
  },
  {
    slug: 'co-8',
    code: 'CO-8',
    carc: '8',
    group: 'CO',
    name: 'Procedure inconsistent with provider type or specialty',
    official: 'The procedure code is inconsistent with the provider type/specialty (taxonomy). Usage: Refer to the 835 Healthcare Policy Identification Segment (loop 2110 Service Payment Information REF), if present.',
    definition:
      'Denial code CO-8 ("The procedure code is inconsistent with the provider type/specialty (taxonomy).") means the payer does not allow that provider type or specialty to bill the procedure, often because of the taxonomy code on the claim; check the taxonomy and enrollment specialty, then correct the claim or the provider record.',
    seoTitle: 'CO-8 Denial Code: Procedure vs Provider Specialty & Fix',
    seoDescription:
      'CO-8 means the procedure code is inconsistent with the provider type or specialty (taxonomy). How to check taxonomy, enrollment and fix the claim.',
    glance: [
      { label: 'Group code', value: 'Usually CO' },
      { label: 'Bill the patient?', value: 'No' },
      { label: 'Usual fix', value: 'Fix the taxonomy or enrollment specialty, then resubmit' },
      { label: 'Appeal needed?', value: 'Only if the provider may bill the service' },
    ],
    intro: [
      'CARC 8 compares the procedure with who billed it. Payers restrict some services to certain provider types or specialties, and they read the specialty from the taxonomy code on the claim and from enrollment records. Remark code N95 (this provider type/provider specialty may not bill this service) often comes with it.',
      'Most CO-8 denials are data problems: the wrong taxonomy on the claim, or an enrollment specialty that does not match the provider\'s actual specialty.',
    ],
    causes: [
      { title: 'Wrong taxonomy on the claim', text: 'The claim carries the group\'s taxonomy, or an old taxonomy, instead of the rendering provider\'s.' },
      { title: 'Enrollment specialty does not match', text: 'The payer has the provider enrolled under a different specialty than the one they practice.' },
      { title: 'Service limited to certain provider types', text: 'The payer allows the service only for specific specialties or license types.' },
      { title: 'Wrong rendering provider', text: 'The claim lists a different provider than the one who performed the service.' },
    ],
    fix: [
      { title: 'Read the remark code', text: 'Look for N95 or another remark code that names the provider type issue.' },
      { title: 'Check taxonomy in NPPES and on the claim', text: 'Confirm the rendering provider\'s taxonomy matches NPPES and the specialty enrolled with the payer.' },
      { title: 'Correct the claim', text: 'Fix the taxonomy or rendering provider and send a corrected claim.' },
      { title: 'Update enrollment if needed', text: 'If the payer has the wrong specialty on file, update it with the payer.' },
      { title: 'Appeal when the provider may bill it', text: 'If the provider\'s license and the payer\'s policy allow the service, appeal with proof.' },
    ],
    appeal: [
      'Appeal when the provider\'s license, specialty and the payer\'s policy allow the service and the claim data was correct.',
      'Include the provider\'s license, specialty certification, enrollment record and the payer policy.',
    ],
    prevent: [
      'Keep taxonomy codes in NPPES, the billing system and payer enrollment in sync.',
      'Send the rendering provider\'s taxonomy on every claim where the payer requires it.',
      'Check payer restrictions before adding new services to a provider\'s schedule.',
    ],
    faqs: [
      { question: 'What does denial code CO-8 mean?', answer: 'CO-8 means "The procedure code is inconsistent with the provider type/specialty (taxonomy)." The payer does not allow that provider type or specialty to bill the procedure.' },
      { question: 'How do I fix a CO-8 denial?', answer: 'Check the taxonomy code on the claim against NPPES and the payer\'s enrollment record, correct the claim or the enrollment, and resubmit.' },
      { question: 'Can I bill the patient for CO-8?', answer: 'No. With group code CO it is a provider data or eligibility issue and cannot be billed to the patient.' },
      { question: 'What remark code comes with CO-8?', answer: 'N95 (this provider type/provider specialty may not bill this service) is common with CO-8.' },
      { question: 'What is a taxonomy code?', answer: 'A taxonomy code is a 10-character code that identifies a provider\'s type and specialty. It is listed in NPPES and sent on claims.' },
    ],
    relatedCodes: ['co-4', 'co-299', 'co-16'],
  },
  {
    slug: 'co-198',
    code: 'CO-198',
    carc: '198',
    group: 'CO',
    name: 'Authorization exceeded',
    official: 'Precertification/notification/authorization/pre-treatment exceeded.',
    definition:
      'Denial code CO-198 ("Precertification/notification/authorization/pre-treatment exceeded.") means an authorization existed but the service went beyond it, such as more units, visits or days, or dates outside the approved range; ask the payer to extend or update the authorization, then resubmit or appeal.',
    seoTitle: 'CO-198 Denial Code: Authorization Exceeded & How to Fix',
    seoDescription:
      'CO-198 means the precertification or authorization was exceeded: more units, visits or days than approved. How to extend it, resubmit or appeal.',
    glance: [
      { label: 'Group code', value: 'Usually CO' },
      { label: 'Bill the patient?', value: 'No' },
      { label: 'Usual fix', value: 'Extend or update the authorization, then resubmit' },
      { label: 'Appeal needed?', value: 'If the payer will not extend it' },
    ],
    intro: [
      'CARC 198 is the "too much" version of an authorization denial. The payer approved the service, but what was billed goes past the approval: extra therapy visits, more units of a drug, more inpatient days, or dates after the authorization expired.',
      'It differs from CO-197, which means no authorization was obtained at all. With CO-198 the starting point is the existing authorization and what it covered.',
    ],
    causes: [
      { title: 'Visits or units above the approved number', text: 'Therapy, behavioral health or infusion services continued after the approved count was used.' },
      { title: 'Service after the authorization end date', text: 'The authorization expired before the service was performed.' },
      { title: 'Different code or level than approved', text: 'The service billed does not match the code, units or level that was authorized.' },
      { title: 'Authorization not updated after a change', text: 'The plan of care changed, but the authorization was not updated.' },
    ],
    fix: [
      { title: 'Compare the authorization with the claim', text: 'Check approved codes, units, visits and dates against what was billed.' },
      { title: 'Ask for an extension or update', text: 'Many payers allow a short window to extend or update an authorization with clinical notes.' },
      { title: 'Correct the claim if billing was wrong', text: 'If units, codes or dates were entered incorrectly, send a corrected claim.' },
      { title: 'Appeal with medical necessity', text: 'If the payer will not extend, appeal with the records that show the extra services were needed.' },
    ],
    appeal: [
      'Appeal when the extra services were medically necessary and the payer will not update the authorization.',
      'Include the original authorization, the clinical notes and the plan of care.',
    ],
    prevent: [
      'Track remaining units, visits and end dates on every authorization.',
      'Request extensions before the approved count runs out.',
      'Match scheduled services to the authorized codes and dates.',
    ],
    faqs: [
      { question: 'What does denial code CO-198 mean?', answer: 'CO-198 means "Precertification/notification/authorization/pre-treatment exceeded." An authorization existed, but the service went beyond what it approved.' },
      { question: 'How do I fix a CO-198 denial?', answer: 'Compare the authorization with the claim, ask the payer to extend or update it, correct any billing errors, and resubmit or appeal with clinical notes.' },
      { question: 'Can I bill the patient for CO-198?', answer: 'No. With group code CO the provider is responsible for getting the authorization extended.' },
      { question: 'What is the difference between CO-198 and CO-197?', answer: 'CO-197 means no authorization was obtained. CO-198 means an authorization was obtained but exceeded.' },
      { question: 'Can an authorization be extended after the service?', answer: 'Some payers allow a short retroactive window to extend or update an authorization. Check the payer\'s rules and ask as soon as the denial arrives.' },
    ],
    relatedCodes: ['co-197', 'co-151', 'co-119'],
  },
  {
    slug: 'co-222',
    code: 'CO-222',
    carc: '222',
    group: 'CO',
    name: 'Contracted maximum hours, days or units exceeded',
    official: 'Exceeds the contracted maximum number of hours/days/units by this provider for this period. This is not patient specific. Usage: Refer to the 835 Healthcare Policy Identification Segment (loop 2110 Service Payment Information REF), if present.',
    definition:
      'Denial code CO-222 means the provider has billed more hours, days or units than its contract with the payer allows for the period, a limit on the provider, not the patient; check the contract limit and the units billed, then correct the claim or ask the payer about the cap.',
    seoTitle: 'CO-222 Denial Code: Contracted Maximum Units Exceeded',
    seoDescription:
      'CO-222 means the provider exceeded the contracted maximum hours, days or units for the period. How it differs from patient limits, and how to fix it.',
    glance: [
      { label: 'Group code', value: 'Usually CO' },
      { label: 'Bill the patient?', value: 'No' },
      { label: 'Usual fix', value: 'Check the contract cap and units; correct or dispute' },
      { label: 'Appeal needed?', value: 'If the cap was applied wrongly' },
    ],
    intro: [
      'CARC 222 is about the provider\'s contract, not the patient\'s benefits. Some contracts, especially in Medicaid, home and community-based services, behavioral health and home health, limit how many hours, days or units a provider can bill in a period. X12 notes that this limit "is not patient specific".',
      'Remark code N362 (days or units exceed the payer\'s acceptable maximum) can come with it. Because the limit is contractual, the amount is a write-off unless the cap was applied in error.',
    ],
    causes: [
      { title: 'Provider cap reached', text: 'The provider billed past the total hours, days or units its contract allows in the period.' },
      { title: 'Units entered incorrectly', text: 'Time was converted to units incorrectly, or units were keyed wrong.' },
      { title: 'Wrong period applied', text: 'Services from different periods were counted together.' },
      { title: 'Contract amendment not loaded', text: 'A higher cap was agreed, but the payer has not updated its system.' },
    ],
    fix: [
      { title: 'Check the contract cap', text: 'Confirm the maximum hours, days or units and the period in the provider contract.' },
      { title: 'Check the units billed', text: 'Recount units for the period and check time-to-unit conversions.' },
      { title: 'Correct the claim', text: 'If units were wrong, send a corrected claim.' },
      { title: 'Dispute a wrong cap', text: 'If the payer applied an old or wrong cap, send the contract or amendment and ask for reprocessing.' },
      { title: 'Write off a valid cap', text: 'If the cap was applied correctly, post the excess as a contractual adjustment.' },
    ],
    appeal: [
      'Appeal or dispute when the payer applied the wrong cap, the wrong period, or counted units in error.',
      'Include the contract or amendment, the unit count for the period and the claims involved.',
    ],
    prevent: [
      'Track units billed against each contract cap during the period.',
      'Check time-to-unit conversions in the billing system.',
      'Ask for a cap increase before demand passes it.',
    ],
    faqs: [
      { question: 'What does denial code CO-222 mean?', answer: 'CO-222 means "Exceeds the contracted maximum number of hours/days/units by this provider for this period. This is not patient specific." The provider billed more than its contract allows for the period.' },
      { question: 'How do I fix a CO-222 denial?', answer: 'Check the contract cap and the units billed for the period, correct any unit errors, dispute a wrong cap with the contract, or write off a valid excess.' },
      { question: 'Can I bill the patient for CO-222?', answer: 'No. The limit is in the provider\'s contract and is not patient specific, so the patient cannot be billed.' },
      { question: 'What is the difference between CO-222 and CO-119?', answer: 'CO-119 means the patient\'s benefit maximum was reached. CO-222 means the provider\'s contracted maximum was exceeded, regardless of the patient.' },
      { question: 'What is the difference between CO-222 and CO-151?', answer: 'CO-151 says the information does not support the number or frequency of services for the patient. CO-222 is a provider-level contract cap.' },
    ],
    relatedCodes: ['co-151', 'co-119', 'co-198'],
  },
  {
    slug: 'co-288',
    code: 'CO-288',
    carc: '288',
    group: 'CO',
    name: 'Referral absent',
    official: 'Referral absent.',
    definition:
      'Denial code CO-288 ("Referral absent.") means the patient\'s plan requires a referral for the service and none was on file with the payer; get the referral from the primary care provider, ask the payer about retro referrals, then resubmit or appeal.',
    seoTitle: 'CO-288 Denial Code: Referral Absent Meaning & How to Fix',
    seoDescription:
      'CO-288 means referral absent: the plan required a referral that was not on file. How to get a retro referral, resubmit, and prevent it.',
    glance: [
      { label: 'Group code', value: 'Usually CO (PR in some plans)' },
      { label: 'Bill the patient?', value: 'Not when CO' },
      { label: 'Usual fix', value: 'Get the referral on file, then resubmit' },
      { label: 'Appeal needed?', value: 'If a valid referral existed' },
    ],
    intro: [
      'CARC 288 is used when a referral is required and missing. HMO, POS and many Medicaid managed care plans require the primary care provider to refer the patient before specialist visits and some services. If the payer has no referral on file for the date of service, it denies with 288.',
      'A referral is different from a prior authorization: a referral comes from the patient\'s PCP, while an authorization is approved by the payer. Missing authorizations use CO-197.',
    ],
    causes: [
      { title: 'No referral requested', text: 'The patient was seen without a referral from their PCP.' },
      { title: 'Referral not sent to the payer', text: 'The PCP wrote a referral but did not submit it to the plan.' },
      { title: 'Referral expired or used up', text: 'The referral covered fewer visits or an earlier date range.' },
      { title: 'Referral number missing on the claim', text: 'The referral was on file, but the claim did not carry the referral number or referring provider.' },
    ],
    fix: [
      { title: 'Check the payer portal for a referral', text: 'Confirm whether a referral exists for the date of service and how many visits it covers.' },
      { title: 'Ask the PCP for the referral', text: 'Request it from the primary care office, including a retro referral if the plan allows.' },
      { title: 'Add referral data to the claim', text: 'Include the referral number and referring provider NPI where the payer requires them.' },
      { title: 'Resubmit or appeal', text: 'Resubmit once the referral is on file, or appeal with the referral if it already existed.' },
    ],
    appeal: [
      'Appeal when a valid referral was on file for the date of service, or the service did not require one.',
      'Include the referral record, its dates and visit count, and the plan\'s referral rules.',
    ],
    prevent: [
      'Check referral requirements and remaining visits at scheduling.',
      'Keep a referral tracker for HMO and Medicaid patients.',
      'Send the referral number and referring NPI on every claim that needs them.',
    ],
    faqs: [
      { question: 'What does denial code CO-288 mean?', answer: 'CO-288 means "Referral absent." The patient\'s plan requires a referral for the service and none was on file.' },
      { question: 'How do I fix a CO-288 denial?', answer: 'Check the payer portal for a referral, get one from the PCP (a retro referral if the plan allows), add the referral data to the claim and resubmit, or appeal if a valid referral already existed.' },
      { question: 'Can I bill the patient for CO-288?', answer: 'Not when the group code is CO. Some plans assign it as patient responsibility (PR); follow the plan\'s and your state\'s rules.' },
      { question: 'What is the difference between a referral and a prior authorization?', answer: 'A referral comes from the patient\'s primary care provider. A prior authorization is approved by the payer. Missing authorizations are denied with CO-197, missing referrals with CO-288.' },
      { question: 'Do all plans require referrals?', answer: 'No. HMO, POS and many Medicaid managed care plans do; PPO plans usually do not. Check the patient\'s plan.' },
    ],
    relatedCodes: ['co-197', 'co-242', 'co-256', 'co-95'],
  },
  {
    slug: 'co-5',
    code: 'CO-5',
    carc: '5',
    group: 'CO',
    name: 'Procedure code or bill type inconsistent with place of service',
    official: 'The procedure code/type of bill is inconsistent with the place of service. Usage: Refer to the 835 Healthcare Policy Identification Segment (loop 2110 Service Payment Information REF), if present.',
    definition:
      'Denial code CO-5 ("The procedure code/type of bill is inconsistent with the place of service.") means the procedure or bill type on the claim does not fit the place of service code billed; confirm where the service happened, correct the place of service or code, and resubmit.',
    seoTitle: 'CO-5 Denial Code: Place of Service Inconsistent & How to Fix',
    seoDescription:
      'CO-5 means the procedure code or type of bill is inconsistent with the place of service. Common POS errors, how to correct them, and how CO-5 differs from CO-58.',
    glance: [
      { label: 'Group code', value: 'Usually CO' },
      { label: 'Bill the patient?', value: 'No' },
      { label: 'Usual fix', value: 'Correct the place of service or code and resubmit' },
      { label: 'Appeal needed?', value: 'Rarely' },
    ],
    intro: [
      'CARC 5 is a mismatch between what was done and where the claim says it was done. Payers check procedure codes against place of service (POS) codes on professional claims, and type of bill against services on institutional claims.',
      'It is usually a data error: a wrong POS on the claim or a code that only makes sense in another setting, such as a facility-only code billed with an office POS, or the wrong telehealth POS.',
    ],
    causes: [
      { title: 'Wrong POS code', text: 'The claim shows office (11) when the service was in a hospital outpatient department (19 or 22), or the reverse.' },
      { title: 'Telehealth POS errors', text: 'POS 02 or 10 was used incorrectly, or a telehealth service was billed with an in-person POS.' },
      { title: 'Setting-specific code', text: 'A code that is valid only in a certain setting, such as inpatient or nursing facility visits, was billed with another POS.' },
      { title: 'Wrong type of bill', text: 'On an institutional claim, the type of bill does not match the services.' },
    ],
    fix: [
      { title: 'Confirm where the service happened', text: 'Check the record for the setting and the patient\'s status (inpatient, outpatient, office, home, telehealth).' },
      { title: 'Check the code\'s allowed settings', text: 'Confirm the procedure code is valid for that place of service.' },
      { title: 'Correct the POS or code', text: 'Fix the place of service or the procedure code to match the record.' },
      { title: 'Resubmit', text: 'Send a corrected claim (frequency code 7).' },
    ],
    appeal: [
      'Appeal only when the place of service and code on the claim were correct for the setting documented.',
      'Include the record showing the setting and the payer\'s POS guidance.',
    ],
    prevent: [
      'Set default POS codes per location and visit type in the billing system.',
      'Add scrubber edits for setting-specific codes.',
      'Review telehealth POS rules with each payer.',
    ],
    faqs: [
      { question: 'What does denial code CO-5 mean?', answer: 'CO-5 means "The procedure code/type of bill is inconsistent with the place of service." The service billed does not fit the place of service on the claim.' },
      { question: 'How do I fix a CO-5 denial?', answer: 'Confirm where the service happened, check that the code is valid for that setting, correct the place of service or code, and send a corrected claim.' },
      { question: 'Can I bill the patient for CO-5?', answer: 'No. It is a claim data error under group code CO.' },
      { question: 'What is the difference between CO-5 and CO-58?', answer: 'CO-5 means the code and place of service do not match on the claim. CO-58 means the payer considers the place of service itself inappropriate or invalid for the treatment.' },
      { question: 'Which POS codes are used for telehealth?', answer: 'Medicare uses POS 02 (telehealth provided other than in the patient\'s home) and POS 10 (telehealth in the patient\'s home). Payer rules vary, so check each payer.' },
    ],
    relatedCodes: ['co-58', 'co-4', 'co-16'],
  },
  {
    slug: 'co-58',
    code: 'CO-58',
    carc: '58',
    group: 'CO',
    name: 'Treatment in an inappropriate or invalid place of service',
    official: 'Treatment was deemed by the payer to have been rendered in an inappropriate or invalid place of service. Usage: Refer to the 835 Healthcare Policy Identification Segment (loop 2110 Service Payment Information REF), if present.',
    definition:
      'Denial code CO-58 ("Treatment was deemed by the payer to have been rendered in an inappropriate or invalid place of service.") means the payer decided the service should not have been provided, or billed, in that setting; check whether the POS was entered wrong, then correct the claim or appeal with records that justify the setting.',
    seoTitle: 'CO-58 Denial Code: Invalid Place of Service & How to Fix',
    seoDescription:
      'CO-58 means the payer deemed the treatment was rendered in an inappropriate or invalid place of service. How to correct the POS or appeal the setting.',
    glance: [
      { label: 'Group code', value: 'Usually CO' },
      { label: 'Bill the patient?', value: 'No' },
      { label: 'Usual fix', value: 'Correct the POS, or appeal with the reason for the setting' },
      { label: 'Appeal needed?', value: 'Yes, if the setting was right' },
    ],
    intro: [
      'CARC 58 goes further than CO-5. Instead of a coding mismatch, the payer is questioning the setting itself: it believes the treatment should have been given in a different place of service, or that the POS billed is not valid for that service under its policy.',
      'Start by checking whether the POS on the claim was simply wrong. If it was right, the appeal must explain why the patient needed care in that setting.',
    ],
    causes: [
      { title: 'POS entered wrong', text: 'The claim carries a POS that does not match where the service was performed.' },
      { title: 'Payer site-of-care policy', text: 'The payer requires certain services, such as infusions or imaging, in a lower-cost setting.' },
      { title: 'Invalid POS for the service', text: 'The POS is not valid for that procedure under the payer\'s rules.' },
      { title: 'Telehealth not covered in that setting', text: 'The payer does not cover the service by telehealth, or not with the POS billed.' },
    ],
    fix: [
      { title: 'Verify the setting in the record', text: 'Confirm where the service was actually performed.' },
      { title: 'Correct the POS if it was wrong', text: 'Send a corrected claim with the right place of service.' },
      { title: 'Check site-of-care policies', text: 'Read the payer policy for the service and the settings it allows.' },
      { title: 'Appeal with clinical reasons', text: 'If the setting was right, explain why the patient needed it, such as safety, monitoring or no access to a lower-cost site.' },
    ],
    appeal: [
      'Appeal when the POS was correct and the patient\'s condition required that setting.',
      'Include the notes that explain the setting and the payer\'s site-of-care policy.',
    ],
    prevent: [
      'Check site-of-care rules before scheduling infusions, imaging and surgeries.',
      'Set location-based POS defaults in the billing system.',
      'Get an authorization that names the setting when the payer requires it.',
    ],
    faqs: [
      { question: 'What does denial code CO-58 mean?', answer: 'CO-58 means "Treatment was deemed by the payer to have been rendered in an inappropriate or invalid place of service." The payer does not accept the setting billed for the service.' },
      { question: 'How do I fix a CO-58 denial?', answer: 'Check the record for where the service was performed. Correct the POS if it was entered wrong, or appeal with the clinical reasons for the setting if it was right.' },
      { question: 'Can I bill the patient for CO-58?', answer: 'No. With group code CO the amount cannot be billed to the patient.' },
      { question: 'What is the difference between CO-58 and CO-5?', answer: 'CO-5 is a mismatch between the code and the place of service on the claim. CO-58 means the payer considers the place of service inappropriate or invalid for the treatment.' },
      { question: 'What is a site-of-care policy?', answer: 'A payer rule that requires some services, such as infusions or imaging, to be provided in a specific, often lower-cost, setting unless there is a clinical reason.' },
    ],
    relatedCodes: ['co-5', 'co-50', 'co-197'],
  },
  {
    slug: 'co-231',
    code: 'CO-231',
    carc: '231',
    group: 'CO',
    name: 'Mutually exclusive procedures',
    official: 'Mutually exclusive procedures cannot be done in the same day/setting. Usage: Refer to the 835 Healthcare Policy Identification Segment (loop 2110 Service Payment Information REF), if present.',
    definition:
      'Denial code CO-231 ("Mutually exclusive procedures cannot be done in the same day/setting.") means the payer considers two procedures on the claim impossible or unlikely to be done together on the same day or in the same session, usually under an NCCI or payer edit; check the edit, the documentation and whether a modifier is allowed, then correct the claim or appeal.',
    seoTitle: 'CO-231 Denial Code: Mutually Exclusive Procedures & Fix',
    seoDescription:
      'CO-231 means mutually exclusive procedures cannot be done in the same day or setting. How NCCI edits work, when modifiers apply, and how to fix it.',
    glance: [
      { label: 'Group code', value: 'Usually CO' },
      { label: 'Bill the patient?', value: 'No' },
      { label: 'Usual fix', value: 'Check the edit; correct the code or add a modifier if allowed' },
      { label: 'Appeal needed?', value: 'When both services were distinct and documented' },
    ],
    intro: [
      'CARC 231 is used when two procedures on the same claim are treated as mutually exclusive: by definition or by anatomy they would not normally be done together in the same session. Medicare and Medicaid use National Correct Coding Initiative (NCCI) edits for this, and commercial payers use NCCI or their own edits.',
      'Each NCCI pair has a modifier indicator. If the indicator allows it and the services were truly distinct (a different session, site or encounter), modifier 59 or an X modifier can bypass the edit. If it does not, only one code can be paid.',
    ],
    causes: [
      { title: 'NCCI mutually exclusive pair', text: 'Both codes in an NCCI pair were billed without an allowed modifier.' },
      { title: 'Wrong code chosen', text: 'One code describes the service better, and the other should not have been billed.' },
      { title: 'Distinct services not shown', text: 'The services were on different sites or at different sessions, but the claim did not show it.' },
      { title: 'Payer-specific edit', text: 'The payer applies its own edit that is stricter than NCCI.' },
    ],
    fix: [
      { title: 'Find the edit', text: 'Look up the code pair in the NCCI procedure-to-procedure tables or the payer\'s edit tool, including the modifier indicator.' },
      { title: 'Review the record', text: 'Check whether the services were done at separate sites, sessions or encounters.' },
      { title: 'Correct the claim', text: 'If only one code applies, remove the other. If the modifier indicator allows it and the record supports it, add 59 or XE, XS, XP or XU.' },
      { title: 'Resubmit or appeal', text: 'Send a corrected claim, or appeal with the notes when the payer\'s edit was applied wrongly.' },
    ],
    appeal: [
      'Appeal when the modifier indicator allows a bypass and the record clearly shows distinct services.',
      'Include the procedure notes showing separate sites, sessions or encounters.',
    ],
    prevent: [
      'Run NCCI and payer edits in the claim scrubber before submission.',
      'Teach providers to document site and session for each procedure.',
      'Use X modifiers instead of 59 where the payer prefers them.',
    ],
    faqs: [
      { question: 'What does denial code CO-231 mean?', answer: 'CO-231 means "Mutually exclusive procedures cannot be done in the same day/setting." The payer treats two procedures on the claim as ones that are not normally done together.' },
      { question: 'How do I fix a CO-231 denial?', answer: 'Look up the code pair in the NCCI or payer edits, check the documentation, and either remove the code that should not be billed or add modifier 59 or an X modifier if the edit allows it and the services were distinct.' },
      { question: 'Can I bill the patient for CO-231?', answer: 'No. With group code CO the amount is a provider adjustment.' },
      { question: 'What is the difference between CO-231 and CO-97?', answer: 'CO-97 means a service is included in another service that was paid (bundling). CO-231 means the two procedures are considered mutually exclusive and should not both be performed in the same session.' },
      { question: 'When can modifier 59 be used for CO-231?', answer: 'Only when the NCCI modifier indicator for the pair is 1 and the record shows the services were distinct, for example on a different site, in a different session or at a different encounter.' },
    ],
    relatedCodes: ['co-97', 'co-4', 'co-59'],
  },
  {
    slug: 'co-273',
    code: 'CO-273',
    carc: '273',
    group: 'CO',
    name: 'Coverage or program guidelines exceeded',
    official: 'Coverage/program guidelines were exceeded.',
    definition:
      'Denial code CO-273 ("Coverage/program guidelines were exceeded.") means the service went beyond a limit in the patient\'s coverage or program rules, such as a visit, unit, frequency or dollar limit; find which limit was reached, then correct the claim, ask for an exception, or appeal with medical necessity records.',
    seoTitle: 'CO-273 Denial Code: Coverage Guidelines Exceeded & Fix',
    seoDescription:
      'CO-273 means coverage or program guidelines were exceeded: a visit, unit or frequency limit was passed. How to find the limit, appeal and prevent it.',
    glance: [
      { label: 'Group code', value: 'CO or PR' },
      { label: 'Bill the patient?', value: 'Only when PR, or with a signed agreement' },
      { label: 'Usual fix', value: 'Find the limit; ask for an exception or appeal' },
      { label: 'Appeal needed?', value: 'When the extra services were medically necessary' },
    ],
    intro: [
      'CARC 273 tells you a coverage or program limit was passed. It differs from CO-272 (the service is not covered by the coverage or program guidelines at all): with CO-273 the service is covered, but the patient went over a limit such as visits per year, units per day or a frequency rule.',
      'Medicaid programs and managed care plans use it often. The group code matters: with CO the provider writes it off unless an exception is approved; with PR the excess may be billed to the patient.',
    ],
    causes: [
      { title: 'Visit or unit limit passed', text: 'Therapy, behavioral health or home health visits went past the program\'s yearly or monthly limit.' },
      { title: 'Frequency limit passed', text: 'A test or service was repeated sooner than the program allows.' },
      { title: 'Program rules changed', text: 'A new benefit year or program update lowered the limit.' },
      { title: 'Units entered incorrectly', text: 'Units on the claim were higher than the services given.' },
    ],
    fix: [
      { title: 'Find the limit', text: 'Read the remark code and the program or plan guidelines to see which limit was passed.' },
      { title: 'Check the units and dates', text: 'Confirm the units and service dates match the record.' },
      { title: 'Ask for an exception', text: 'Many Medicaid programs and plans allow an exception or extension with medical necessity documentation.' },
      { title: 'Appeal or adjust', text: 'Appeal with records if the services were needed; otherwise post the adjustment under the group code.' },
    ],
    appeal: [
      'Appeal when the extra services were medically necessary and the program allows exceptions.',
      'Include progress notes, the plan of care and the reason the limit should not apply.',
    ],
    prevent: [
      'Track visits and units used against program limits.',
      'Request extensions before the limit is reached.',
      'Check program updates at the start of each benefit year.',
    ],
    faqs: [
      { question: 'What does denial code CO-273 mean?', answer: 'CO-273 means "Coverage/program guidelines were exceeded." The service went beyond a limit in the patient\'s coverage or program, such as a visit or unit limit.' },
      { question: 'How do I fix a CO-273 denial?', answer: 'Find which limit was passed, check the units and dates, ask the payer for an exception if the program allows one, and appeal with medical necessity records.' },
      { question: 'Can I bill the patient for CO-273?', answer: 'Not when the group code is CO. When the group code is PR, the excess may be the patient\'s responsibility under the plan and state rules.' },
      { question: 'What is the difference between CO-273 and CO-272?', answer: 'CO-272 means the service is not covered under the coverage or program guidelines. CO-273 means the service is covered but a limit was exceeded.' },
      { question: 'What is the difference between CO-273 and CO-119?', answer: 'CO-119 means a benefit maximum for the period was reached. CO-273 is a broader code for any coverage or program guideline that was exceeded.' },
    ],
    relatedCodes: ['co-272', 'co-119', 'co-151'],
  },
  {
    slug: 'co-193',
    code: 'CO-193',
    carc: '193',
    group: 'CO',
    name: 'Original payment decision maintained',
    official: 'Original payment decision is being maintained. Upon review, it was determined that this claim was processed properly.',
    definition:
      'Denial code CO-193 ("Original payment decision is being maintained. Upon review, it was determined that this claim was processed properly.") means the payer reviewed a reconsideration, corrected claim or appeal and kept its first decision; read the original denial reason, and move to the next appeal level only with new information.',
    seoTitle: 'CO-193 Denial Code: Original Decision Maintained & Next Steps',
    seoDescription:
      'CO-193 means the payer reviewed the claim and kept its original payment decision. What it means after an appeal, and how to decide the next step.',
    glance: [
      { label: 'Group code', value: 'Usually CO' },
      { label: 'Bill the patient?', value: 'No (unless the original adjustment was PR)' },
      { label: 'Usual fix', value: 'Review the original denial; escalate only with new evidence' },
      { label: 'Appeal needed?', value: 'Next level, if new information exists' },
    ],
    intro: [
      'CARC 193 is a review result, not a new denial reason. It shows up after a reconsideration, corrected claim or appeal, and tells you the payer looked again and found the claim was processed correctly the first time.',
      'To act on it, go back to the original remittance: the first denial reason (for example CO-50, CO-97 or CO-16) is what still needs to be fixed or argued.',
    ],
    causes: [
      { title: 'Appeal did not address the original reason', text: 'The appeal argued a different point than the denial reason on the first remittance.' },
      { title: 'No new information sent', text: 'The reconsideration repeated the original claim without new records.' },
      { title: 'Original decision was correct', text: 'The service really was bundled, not covered or billed incorrectly.' },
      { title: 'Duplicate resubmission', text: 'The same claim was resent instead of a corrected claim or a formal appeal.' },
    ],
    fix: [
      { title: 'Pull the original remittance', text: 'Find the first denial reason and remark codes.' },
      { title: 'Decide if the decision is right', text: 'Compare the reason with the record, the payer policy and the contract.' },
      { title: 'Gather new information', text: 'Collect what was missing: records, a letter of medical necessity, policy citations or a corrected claim.' },
      { title: 'Escalate or close', text: 'File the next appeal level within its deadline, or post the adjustment if the decision was correct.' },
    ],
    appeal: [
      'Escalate when you have new evidence or the payer misapplied its policy or contract.',
      'For Medicare, the next level after a redetermination is a reconsideration by a Qualified Independent Contractor (QIC).',
    ],
    prevent: [
      'Address the exact denial reason in every appeal.',
      'Send a corrected claim, not a duplicate, when the claim itself was wrong.',
      'Track appeal levels and deadlines for each payer.',
    ],
    faqs: [
      { question: 'What does denial code CO-193 mean?', answer: 'CO-193 means "Original payment decision is being maintained. Upon review, it was determined that this claim was processed properly." The payer reviewed the claim again and kept its first decision.' },
      { question: 'How do I respond to a CO-193?', answer: 'Pull the original denial reason, decide whether the decision was correct, and either file the next appeal level with new information or post the adjustment.' },
      { question: 'Can I bill the patient for CO-193?', answer: 'Not for a CO adjustment. Only amounts originally assigned to the patient (group code PR) can be billed to them.' },
      { question: 'When does CO-193 appear?', answer: 'After a reconsideration, appeal or corrected claim, when the payer finds the original processing was correct.' },
      { question: 'Should I appeal a CO-193 again?', answer: 'Only if you have new information or the payer misapplied its policy. Repeating the same appeal usually gets the same result.' },
    ],
    relatedCodes: ['co-50', 'co-97', 'co-29'],
  },
  {
    slug: 'co-246',
    code: 'CO-246',
    carc: '246',
    group: 'CO',
    name: 'Non-payable code for required reporting',
    official: 'This non-payable code is for required reporting only.',
    definition:
      'Denial code CO-246 ("This non-payable code is for required reporting only.") means the line was billed with a code the payer accepts only for reporting, such as a quality or tracking code, so it pays $0; no action is needed unless a payable service was coded as a reporting code by mistake.',
    seoTitle: 'CO-246 Denial Code: Non-Payable Reporting Code Meaning',
    seoDescription:
      'CO-246 means the code billed is non-payable and for required reporting only. When it is expected, when it is a coding error, and what to do.',
    glance: [
      { label: 'Group code', value: 'Usually CO' },
      { label: 'Bill the patient?', value: 'No' },
      { label: 'Usual fix', value: 'Usually none; correct the code if a payable service was miscoded' },
      { label: 'Appeal needed?', value: 'Rarely' },
    ],
    intro: [
      'CARC 246 is used for lines that exist only to report information. Examples include quality reporting codes (CPT Category II codes and HCPCS G codes for quality measures) and codes some payers or programs require for tracking. These lines are expected to pay $0.',
      'A CO-246 is usually not a problem. It matters only when the code on that line should have been a payable service code, or when the payer is wrongly treating a payable code as reporting-only.',
    ],
    causes: [
      { title: 'Quality or tracking code billed', text: 'A CPT Category II or quality G code was reported, as intended, and adjusted to $0.' },
      { title: 'Payable service coded as a reporting code', text: 'A reporting code was used where a billable CPT or HCPCS code belonged.' },
      { title: 'Charge on a reporting line', text: 'A charge was put on a reporting-only line, creating a balance that is then adjusted.' },
      { title: 'Payer setup error', text: 'The payer\'s system treats a payable code as reporting-only.' },
    ],
    fix: [
      { title: 'Check the line', text: 'Confirm whether the code is a reporting code or a billable service.' },
      { title: 'Post the adjustment if expected', text: 'For quality and tracking codes, post the $0 line and move on.' },
      { title: 'Correct a miscoded service', text: 'If a payable service was coded wrong, send a corrected claim with the right code.' },
      { title: 'Contact the payer', text: 'If a payable code is being treated as reporting-only, ask the payer to fix its setup and reprocess.' },
    ],
    appeal: [
      'Appeal or call the payer only when a payable code was adjusted as reporting-only.',
      'Include the code definition and the payer\'s fee schedule showing the code is payable.',
    ],
    prevent: [
      'Use a $0.00 or nominal charge on reporting-only lines, as the payer instructs.',
      'Keep quality codes separate from billable service codes in charge entry.',
      'Review CO-246 lines monthly to catch miscoded services.',
    ],
    faqs: [
      { question: 'What does denial code CO-246 mean?', answer: 'CO-246 means "This non-payable code is for required reporting only." The line was reported for information and does not pay.' },
      { question: 'Do I need to fix a CO-246?', answer: 'Usually not. Quality and tracking codes are expected to pay $0. Fix it only if a payable service was coded as a reporting code.' },
      { question: 'Can I bill the patient for CO-246?', answer: 'No. Reporting-only lines are not billable to the patient.' },
      { question: 'Which codes get CO-246?', answer: 'Most often CPT Category II codes and HCPCS G codes used for quality reporting, plus codes a payer or program requires only for tracking.' },
      { question: 'Why is there a balance on a reporting line?', answer: 'A charge was entered on a reporting-only line. Many payers ask for a $0.00 or nominal charge on these lines to avoid adjustments.' },
    ],
    relatedCodes: ['co-97', 'co-16', 'co-4'],
  },
  {
    slug: 'co-95',
    code: 'CO-95',
    carc: '95',
    group: 'CO',
    name: 'Plan procedures not followed',
    official: 'Plan procedures not followed.',
    definition:
      'Denial code CO-95 ("Plan procedures not followed.") means a required plan procedure was not followed for the claim, such as notification, a referral, a required form or a submission rule; read the remark code to find which procedure, complete it if the plan allows, and resubmit or appeal.',
    seoTitle: 'CO-95 Denial Code: Plan Procedures Not Followed & Fix',
    seoDescription:
      'CO-95 means plan procedures were not followed, such as notification, referral or submission rules. How to find the missed step, fix it and prevent it.',
    glance: [
      { label: 'Group code', value: 'Usually CO' },
      { label: 'Bill the patient?', value: 'No' },
      { label: 'Usual fix', value: 'Find the missed procedure, complete it, resubmit' },
      { label: 'Appeal needed?', value: 'When the procedure was followed' },
    ],
    intro: [
      'CARC 95 is a general code for not following one of the plan\'s procedures. The plan does not dispute that the service happened or was needed; it says a process step was skipped. Common examples are missed admission or notification deadlines, a missing referral, missing required forms, or a claim sent to the wrong place.',
      'Because the code is broad, the remark code and the plan\'s provider manual are the key to finding what was missed.',
    ],
    causes: [
      { title: 'Missed notification', text: 'An admission, procedure or service was not reported to the plan within its deadline.' },
      { title: 'Referral or authorization steps', text: 'A required referral or authorization step was not completed or recorded.' },
      { title: 'Required form missing', text: 'A plan-specific form (such as a consent, sterilization or hysterectomy form for Medicaid) was not sent.' },
      { title: 'Submission rules', text: 'The claim went to the wrong address or system, or did not follow the plan\'s submission rules.' },
    ],
    fix: [
      { title: 'Read the remark code and manual', text: 'Find the exact procedure the plan says was not followed.' },
      { title: 'Complete the missed step', text: 'Send the notification, referral, form or record, if the plan allows it late.' },
      { title: 'Resubmit correctly', text: 'Send the claim with the required items through the right channel.' },
      { title: 'Appeal with proof', text: 'If the procedure was followed, appeal with confirmation numbers, fax receipts or portal records.' },
    ],
    appeal: [
      'Appeal when you can prove the procedure was followed, or the delay was outside the practice\'s control.',
      'Include confirmation numbers, timestamps and the plan\'s rule.',
    ],
    prevent: [
      'Keep a payer rules sheet with notification deadlines and required forms.',
      'Save confirmation numbers for every notification and authorization.',
      'Check the plan\'s claim submission rules when contracting.',
    ],
    faqs: [
      { question: 'What does denial code CO-95 mean?', answer: 'CO-95 means "Plan procedures not followed." A process step required by the plan, such as notification or a required form, was not completed.' },
      { question: 'How do I fix a CO-95 denial?', answer: 'Read the remark code and the plan\'s provider manual to find the missed procedure, complete it if allowed, and resubmit, or appeal with proof that it was followed.' },
      { question: 'Can I bill the patient for CO-95?', answer: 'No. With group code CO, a missed plan procedure is the provider\'s responsibility.' },
      { question: 'What is the difference between CO-95 and CO-197?', answer: 'CO-197 is specifically about a missing precertification, authorization or notification. CO-95 is broader and covers any plan procedure that was not followed.' },
      { question: 'What is the difference between CO-95 and CO-288?', answer: 'CO-288 means a required referral is missing. CO-95 can include referral steps but also covers other plan procedures such as forms and submission rules.' },
    ],
    relatedCodes: ['co-197', 'co-288', 'co-16'],
  },
]

/** Codes summarised on the hub that do not have their own page yet (meaning paraphrased, plus the usual next step). */
export const otherCodes: { code: string; meaning: string; action: string }[] = [
  { code: 'OA-133', meaning: 'The service line is pending further review.', action: 'No action yet. Wait for the final decision; resubmitting now creates a duplicate.' },
]

export const DENIAL_HUB_PATH = '/denial-codes'

/**
 * Per-code example scenario (illustrative, not a client case) and the
 * specialty pages where the code is common (internal-link map, plan 24 Nov).
 */
export const denialCodeExtras: Record<string, { example: string; specialties: { label: string; path: string }[]; guide?: { label: string; path: string } }> = {
  'co-23': {
    example: 'An allowed amount of $200 is paid $160 by the primary plan, with $40 left as coinsurance. The secondary plan pays $40 and adjusts the rest with OA-23. The biller matches both remittances, posts the OA-23 adjustment, and the patient owes nothing.',
    specialties: [{ label: 'Internal medicine billing', path: '/specialties/internal-medicine' }, { label: 'Cardiology billing', path: '/specialties/cardiology' }],
  },
  'co-27': {
    example: 'A patient changed jobs in March and kept using the old card. An April visit is denied CO-27. An eligibility check for the date of service shows a new plan effective April 1, so the practice updates the registration and bills the new plan.',
    specialties: [{ label: 'Internal medicine billing', path: '/specialties/internal-medicine' }, { label: 'Pediatric billing', path: '/specialties/pediatrics' }],
  },
  'co-119': {
    example: 'A patient\u2019s plan covers 20 physical therapy visits a year. Visit 21 is denied PR-119. The practice confirms the count in the portal, bills the patient under the signed financial policy, and from now on checks remaining visits when a plan of care is set up.',
    specialties: [{ label: 'Mental health billing', path: '/specialties/mental-health-counseling' }, { label: 'Dental billing', path: '/specialties/dental-billing' }],
  },
  'co-16': {
    example: 'A secondary claim is sent to the second insurer without the primary payer\'s payment information. The remittance shows CO-16 with remark MA04. The biller adds the primary remittance data to the claim and resubmits, and the secondary pays.',
    specialties: [{ label: 'Internal medicine billing', path: '/specialties/internal-medicine' }, { label: 'Radiology billing', path: '/specialties/radiology' }],
    guide: { label: 'rendering vs. referring provider NPIs', path: '/blog/rendering-vs-referring-provider' },
  },
  'co-97': {
    example: 'A patient gets a knee injection and an office visit on the same day, and the visit line is denied CO-97. The note documents a separate problem that was evaluated and managed. The biller adds modifier 25 to the visit and sends a corrected claim.',
    specialties: [{ label: 'Orthopedic billing', path: '/specialties/orthopedics' }, { label: 'Pain management billing', path: '/specialties/pain-management' }],
    guide: { label: 'modifier 25 in medical billing', path: '/blog/modifier-25-in-medical-billing' },
  },
  'co-45': {
    example: 'A practice bills $250 for an office visit and the payer allows $142, adjusting $108 with CO-45. The biller posts $108 as a contractual write-off and checks that $142 matches the contracted rate for that code.',
    specialties: [{ label: 'Dermatology billing', path: '/specialties/dermatology' }, { label: 'Internal medicine billing', path: '/specialties/internal-medicine' }],
    guide: { label: 'reading an ERA or EOB', path: '/blog/era-vs-eob-how-to-read-a-remittance' },
  },
  'pr-1': {
    example: 'In January, a patient with a high-deductible plan has an MRI read. The payer allows the professional fee and applies all of it to the deductible as PR-1. The practice bills the patient, after confirming there is no secondary coverage.',
    specialties: [{ label: 'Radiology billing', path: '/specialties/radiology' }, { label: 'Dermatology billing', path: '/specialties/dermatology' }],
  },
  'co-4': {
    example: 'A radiologist reads a CT scan performed on hospital equipment, but the claim goes out without modifier 26. The line is denied CO-4. The biller adds modifier 26 and sends a corrected claim for the professional component only.',
    specialties: [{ label: 'Radiology billing', path: '/specialties/radiology' }, { label: 'Orthopedic billing', path: '/specialties/orthopedics' }],
    guide: { label: 'medical billing modifiers (24, 51, 95, KX, XU and more)', path: '/modifiers' },
  },
  'co-11': {
    example: 'A urine drug screen is billed with a diagnosis for low back pain only, and the payer denies it CO-11 because its policy requires a monitoring diagnosis. The record documents long-term opioid therapy, so the biller adds the supported diagnosis and resubmits.',
    specialties: [{ label: 'Pain management billing', path: '/specialties/pain-management' }, { label: 'Psychiatry billing', path: '/specialties/psychiatry' }],
  },
  'co-18': {
    example: 'A claim shows "pending" in the portal, so a staff member sends it again. The second claim comes back OA-18. The biller confirms the first claim is processing, closes the duplicate and adds a rule to check status before resubmitting.',
    specialties: [{ label: 'Internal medicine billing', path: '/specialties/internal-medicine' }, { label: 'Mental health billing', path: '/specialties/mental-health-counseling' }],
    guide: { label: 'voiding and replacing a claim', path: '/blog/what-is-void-claim-in-medical-billing' },
  },
  'co-22': {
    example: 'A 67-year-old patient who still works is billed to Medicare first, and Medicare denies with CO-22 because the employer plan is primary. The front desk completes the Medicare Secondary Payer questionnaire, the claim goes to the employer plan, and Medicare is billed second.',
    specialties: [{ label: 'Orthopedic billing', path: '/specialties/orthopedics' }, { label: 'Cardiology billing', path: '/specialties/cardiology' }],
    guide: { label: 'coordination of benefits: primary vs. secondary insurance', path: '/blog/coordination-of-benefits-primary-vs-secondary-insurance' },
  },
  'co-29': {
    example: 'A batch of claims was rejected at the clearinghouse and never corrected, and months later the payer denies them CO-29. There is no acceptance report inside the filing limit, so the claims are written off and rejections are now worked every day.',
    specialties: [{ label: 'Mental health billing', path: '/specialties/mental-health-counseling' }, { label: 'Gastroenterology billing', path: '/specialties/gastroenterology' }],
    guide: { label: 'timely filing limits by payer', path: '/blog/timely-filing-limits-in-medical-billing' },
  },
  'co-50': {
    example: 'A repeat epidural steroid injection is denied CO-50 because the coverage policy requires documented relief from the earlier injection. The note does document the relief and the functional improvement, so the practice appeals with that record and the policy criteria.',
    specialties: [{ label: 'Pain management billing', path: '/specialties/pain-management' }, { label: 'Dermatology billing', path: '/specialties/dermatology' }],
  },
  'co-109': {
    example: 'A patient switched from Original Medicare to a Medicare Advantage plan in January, but the visit is billed to Medicare and denied CO-109. An eligibility check shows the new plan, so the claim is sent to the Medicare Advantage plan within its filing limit.',
    specialties: [{ label: 'Internal medicine billing', path: '/specialties/internal-medicine' }, { label: 'Orthopedic billing', path: '/specialties/orthopedics' }],
  },
  'co-197': {
    example: 'An MRI is scheduled without checking the payer\'s authorization list, and the claim is denied CO-197. The payer does not allow retro-authorization for this service, so the practice adds an authorization check at scheduling for all advanced imaging.',
    specialties: [{ label: 'Radiology billing', path: '/specialties/radiology' }, { label: 'Rheumatology billing', path: '/specialties/rheumatology' }],
    guide: { label: 'prior authorization in medical billing', path: '/blog/what-is-authorization-in-medical-billing' },
  },
  'pr-2': {
    example: 'After the deductible is met, a Medicare patient has an office visit. Medicare pays its share and reports the remaining 20% of the approved amount as PR-2. The claim crosses over to the patient\'s Medigap plan, which pays the coinsurance, so no statement goes to the patient.',
    specialties: [{ label: 'Cardiology billing', path: '/specialties/cardiology' }, { label: 'Hematology and oncology billing', path: '/specialties/hematology-oncology' }],
  },
  'pr-3': {
    example: 'A patient with a $40 specialist copay checks in for a follow-up visit and pays the copay at the front desk. The remittance shows $40 as PR-3. The biller applies the payment collected at check-in, so the visit balance is zero.',
    specialties: [{ label: 'Dermatology billing', path: '/specialties/dermatology' }, { label: 'Allergy and immunology billing', path: '/specialties/allergy-immunology' }],
  },
  'co-24': {
    example: 'A primary care practice is paid a monthly capitation amount for its HMO members. It submits a claim for a routine visit, and the line is adjusted to zero with CO-24. The biller confirms the visit is included in the capitation and posts the adjustment, while the claim still counts as encounter data.',
    specialties: [{ label: 'Internal medicine billing', path: '/specialties/internal-medicine' }, { label: 'Pediatrics billing', path: '/specialties/pediatrics' }],
  },
  'co-59': {
    example: 'A surgeon performs two procedures in the same session. The payer pays the higher-valued procedure in full and reduces the second, reporting the reduction with CO-59. The biller checks the fee-schedule indicators, confirms the ranking is correct and posts the reduction as contractual.',
    specialties: [{ label: 'General surgery billing', path: '/specialties/general-surgery' }, { label: 'Anesthesiology billing', path: '/specialties/anesthesiology' }],
  },
  'co-96': {
    example: 'A patient asks for a cosmetic procedure, and the claim is denied CO-96 with remark N130 because the plan excludes cosmetic services. The practice had not collected a signed waiver, so the line is written off, and the practice now gets a signed financial agreement before elective cosmetic work.',
    specialties: [{ label: 'Plastic surgery billing', path: '/specialties/plastic-surgery' }, { label: 'Dermatology billing', path: '/specialties/dermatology' }],
  },
  'co-151': {
    example: 'An infusion clinic bills a drug in milligrams instead of the HCPCS billing unit, so the units on the claim are far above the limit and the line is denied CO-151. The biller converts the dose to the correct units and sends a corrected claim.',
    specialties: [{ label: 'Hematology and oncology billing', path: '/specialties/hematology-oncology' }, { label: 'Rheumatology billing', path: '/specialties/rheumatology' }],
  },
  'co-252': {
    example: 'A surgeon bills an unlisted procedure code, and the payer denies it CO-252 with remark M127. The biller uploads the operative report and a short description of the procedure through the payer portal with the claim number, and the claim is reprocessed.',
    specialties: [{ label: 'General surgery billing', path: '/specialties/general-surgery' }, { label: 'Gastroenterology billing', path: '/specialties/gastroenterology' }],
  },
  'co-253': {
    example: 'Medicare allows $100 for an office visit after the deductible is met. The patient owes 20% coinsurance ($20), so Medicare\'s share is $80. The 2% sequestration reduction is $1.60, shown as CO-253, and Medicare pays $78.40. The biller posts $1.60 as a sequestration adjustment and bills the $20 coinsurance to the patient or their secondary plan.',
    specialties: [{ label: 'Internal medicine billing', path: '/specialties/internal-medicine' }, { label: 'Cardiology billing', path: '/specialties/cardiology' }],
  },
  'co-216': {
    example: 'An inpatient hospital claim is downgraded and adjusted with CO-216 after a utilization review contractor flags missing daily progress notes for two stay days. The billing team pulls the determination letter, compiles the signed physician progress notes and lab trends showing ongoing acute care need, and wins reversal on appeal.',
    specialties: [{ label: 'Internal medicine billing', path: '/specialties/internal-medicine' }, { label: 'General surgery billing', path: '/specialties/general-surgery' }],
  },
  'co-204': {
    example: 'A dermatology clinic bills a benign lesion removal without documented medical necessity symptoms, and the commercial payer returns PR-204 with remark N130. Because the practice checked benefits beforehand and had a signed patient financial agreement on file for the elective removal, the balance transfers cleanly to the patient.',
    specialties: [{ label: 'Dermatology billing', path: '/specialties/dermatology' }, { label: 'Orthopedic billing', path: '/specialties/orthopedics' }],
  },
  'co-107': {
    example: 'A procedure with an add-on code is entered in two batches, and the add-on line goes out on its own claim. The payer denies it CO-107 because the primary procedure is not on that claim. The biller sends one corrected claim with both lines and adds a scrubber edit for add-on codes.',
    specialties: [{ label: 'General surgery billing', path: '/specialties/general-surgery' }, { label: 'Dermatology billing', path: '/specialties/dermatology' }],
  },
  'co-272': {
    example: 'A therapy service is denied CO-272 with a remark code pointing to the payer policy. The policy requires a documented plan of care, which exists in the chart but was not sent. The practice appeals with the plan of care and a letter matching each policy criterion to the record.',
    specialties: [{ label: 'Mental health billing', path: '/specialties/mental-health-counseling' }, { label: 'Pain management billing', path: '/specialties/pain-management' }],
    guide: { label: 'prior authorization in medical billing', path: '/blog/what-is-authorization-in-medical-billing' },
  },
  'co-299': {
    example: 'A new physician joins a group and starts seeing patients before the payer links them to the group. Claims billed under the group NPI deny CO-299. The credentialing team completes the linkage, confirms the effective date, and the held claims are resubmitted within the filing limit.',
    specialties: [{ label: 'Internal medicine billing', path: '/specialties/internal-medicine' }, { label: 'Mental health billing', path: '/specialties/mental-health-counseling' }],
    guide: { label: 'NPI Type 1 vs Type 2', path: '/blog/npi-type-1-vs-type-2' },
  },
  'pr-31': {
    example: 'A patient checks in with a new card, but the front desk keeps the old member ID on file. The claim comes back PR-31. An eligibility check shows the new ID, the registration is updated and the claim is resubmitted the same day.',
    specialties: [{ label: 'Internal medicine billing', path: '/specialties/internal-medicine' }, { label: 'Pediatrics billing', path: '/specialties/pediatrics' }],
  },
  'co-234': {
    example: 'A practice bills a routine supply on its own line next to the procedure it was used for. The payer denies the supply CO-234 with a remark code saying payment is included in the procedure. The biller posts a contractual adjustment and removes the supply from the charge template.',
    specialties: [{ label: 'Dermatology billing', path: '/specialties/dermatology' }, { label: 'Orthopedic billing', path: '/specialties/orthopedics' }],
  },
  'co-236': {
    example: 'Two procedures on different areas of the body are billed for the same day, and the second line is denied CO-236 with remark N657. The NCCI edit allows a modifier and the note documents separate sites, so the biller adds modifier XS and sends a corrected claim.',
    specialties: [{ label: 'Orthopedic billing', path: '/specialties/orthopedics' }, { label: 'Pain management billing', path: '/specialties/pain-management' }],
    guide: { label: 'modifier 59 vs. XE, XS, XP and XU', path: '/blog/modifier-59-vs-x-modifiers' },
  },
  'co-226': {
    example: 'A payer mails a records request to a therapist who has left the practice, and the claim is denied CO-226 after the deadline. The practice finds the letter, sends the full notes with the claim number, and asks for reprocessing. Payer mail now goes to one tracked queue.',
    specialties: [{ label: 'Mental health billing', path: '/specialties/mental-health-counseling' }, { label: 'Internal medicine billing', path: '/specialties/internal-medicine' }],
  },
  'co-129': {
    example: 'A secondary claim is keyed by hand from a paper EOB, and the coinsurance adjustment is entered on the wrong line. The secondary payer denies it CO-129 because the lines do not balance. The biller rebuilds the claim from the primary ERA and it is paid.',
    specialties: [{ label: 'Internal medicine billing', path: '/specialties/internal-medicine' }, { label: 'Cardiology billing', path: '/specialties/cardiology' }],
    guide: { label: 'coordination of benefits: primary vs. secondary insurance', path: '/blog/coordination-of-benefits-primary-vs-secondary-insurance' },
  },
  'co-131': {
    example: 'An out-of-network surgeon signs a single-case agreement for one patient. The payment arrives below billed charges with CO-131. The biller checks the agreement, confirms the paid amount matches the agreed rate and posts the discount as a contractual adjustment.',
    specialties: [{ label: 'General surgery billing', path: '/specialties/general-surgery' }, { label: 'Orthopedic billing', path: '/specialties/orthopedics' }],
  },
  'co-150': {
    example: 'A level 5 office visit is paid as a level 4 with CO-150. The coder reviews the note: the problems and data support moderate, not high, medical decision making. The practice accepts the lower level and adds level 5 visits to its quarterly audit.',
    specialties: [{ label: 'Internal medicine billing', path: '/specialties/internal-medicine' }, { label: 'Cardiology billing', path: '/specialties/cardiology' }],
  },
  'co-242': {
    example: 'A new physician sees an HMO patient before being credentialed for that plan, and the claim is denied CO-242. The group is in network, so the credentialing team completes the individual enrollment and the practice holds similar visits until the effective date.',
    specialties: [{ label: 'Pediatrics billing', path: '/specialties/pediatrics' }, { label: 'Mental health billing', path: '/specialties/mental-health-counseling' }],
  },
  'co-a1': {
    example: 'A claim line is denied CO-A1 with a remark code saying the service requires a specific modifier under the payer\'s policy. The biller checks the record, adds the documented modifier and sends a corrected claim, then adds the rule to the scrubber.',
    specialties: [{ label: 'Internal medicine billing', path: '/specialties/internal-medicine' }, { label: 'Radiology billing', path: '/specialties/radiology' }],
  },
  'co-256': {
    example: 'A practice bills an in-office lab test for a Medicaid managed care patient, and it is denied CO-256 because the plan carves out lab services to a contracted lab. The practice writes off the line and now sends those specimens to the plan\'s lab vendor.',
    specialties: [{ label: 'Internal medicine billing', path: '/specialties/internal-medicine' }, { label: 'Pediatrics billing', path: '/specialties/pediatrics' }],
  },
  'co-b7': {
    example: 'A lab runs a test that needs a higher CLIA certificate than the one it holds, and the claim is denied B7. The lab manager confirms the certificate type, stops billing that test in-house and sends it to a reference lab.',
    specialties: [{ label: 'Laboratory billing', path: '/specialties/laboratory-billing' }, { label: 'Internal medicine billing', path: '/specialties/internal-medicine' }],
  },
  'co-55': {
    example: 'A newer genetic test is denied CO-55 under the payer\'s medical policy. The ordering physician writes a letter of medical necessity citing the specialty society guideline that supports the test for the patient\'s condition, and the practice appeals with the notes.',
    specialties: [{ label: 'Hematology and oncology billing', path: '/specialties/hematology-oncology' }, { label: 'Neurology billing', path: '/specialties/neurology' }],
  },
  'co-8': {
    example: 'A nurse practitioner\'s claims go out with the group\'s taxonomy code, and a service the payer limits by specialty is denied CO-8 with N95. The biller adds the NP\'s individual taxonomy to the claim and updates the billing system so it is sent every time.',
    specialties: [{ label: 'Nurse practitioner billing', path: '/specialties/nurse-practitioner' }, { label: 'Mental health billing', path: '/specialties/mental-health-counseling' }],
  },
  'co-198': {
    example: 'A physical therapy plan is authorized for 12 visits, and visits 13 and 14 are denied CO-198. The therapist sends updated progress notes, the payer extends the authorization, and the two visits are resubmitted.',
    specialties: [{ label: 'Orthopedic billing', path: '/specialties/orthopedics' }, { label: 'Physical therapy billing', path: '/specialties/physical-therapy' }],
  },
  'co-222': {
    example: 'A home care agency\'s Medicaid contract caps monthly hours, and claims at the end of the month are denied CO-222. The billing team finds the cap was reached because time was rounded up to units incorrectly, fixes the conversion and corrects the claims.',
    specialties: [{ label: 'Mental health billing', path: '/specialties/mental-health-counseling' }, { label: 'Internal medicine billing', path: '/specialties/internal-medicine' }],
  },
  'co-288': {
    example: 'An HMO patient books a dermatology visit directly, and the claim is denied CO-288. The office asks the patient\'s PCP for a referral; the plan allows a retro referral within its window, and the claim is resubmitted with the referral number.',
    specialties: [{ label: 'Dermatology billing', path: '/specialties/dermatology' }, { label: 'Allergy and immunology billing', path: '/specialties/allergy-immunology' }],
  },
  'co-5': {
    example: 'A physician sees a patient in the hospital outpatient department, but the claim goes out with office POS 11, and it is denied CO-5. The biller changes the POS to 22 and sends a corrected claim.',
    specialties: [{ label: 'Urgent care billing', path: '/specialties/urgent-care' }, { label: 'Cardiology billing', path: '/specialties/cardiology' }],
  },
  'co-58': {
    example: 'An infusion is given in a hospital outpatient department, and the payer denies it CO-58 under its site-of-care policy. The record shows the patient needed monitoring after an earlier reaction, so the practice appeals with that documentation.',
    specialties: [{ label: 'Rheumatology billing', path: '/specialties/rheumatology' }, { label: 'Hematology and oncology billing', path: '/specialties/hematology-oncology' }],
  },
  'co-231': {
    example: 'Two procedures on the same knee are billed together, and the second line is denied CO-231 under an NCCI mutually exclusive edit. The modifier indicator is 0, so no modifier can bypass it; the coder keeps the code that matches the operative note and removes the other.',
    specialties: [{ label: 'Orthopedic billing', path: '/specialties/orthopedics' }, { label: 'General surgery billing', path: '/specialties/general-surgery' }],
  },
  'co-273': {
    example: 'A Medicaid patient reaches the program\'s yearly limit on therapy visits, and the next visits are denied CO-273. The therapist sends progress notes with an exception request, and the program approves more visits.',
    specialties: [{ label: 'Physical therapy billing', path: '/specialties/physical-therapy' }, { label: 'Mental health billing', path: '/specialties/mental-health-counseling' }],
  },
  'co-193': {
    example: 'An appeal for a bundled procedure comes back CO-193. The biller sees the appeal only resent the claim; the next-level appeal includes the procedure note showing a separate site, and the payer reverses the decision.',
    specialties: [{ label: 'General surgery billing', path: '/specialties/general-surgery' }, { label: 'Dermatology billing', path: '/specialties/dermatology' }],
  },
  'co-246': {
    example: 'A practice reports a blood pressure quality code with a $25 charge, and the line is adjusted CO-246. The billing team changes the charge on quality codes to $0.00 so no balance is left on reporting lines.',
    specialties: [{ label: 'Internal medicine billing', path: '/specialties/internal-medicine' }, { label: 'Cardiology billing', path: '/specialties/cardiology' }],
  },
  'co-95': {
    example: 'A Medicaid hysterectomy claim is denied CO-95 because the required consent form was not sent. The practice sends the signed form with a corrected claim, and the claim is paid.',
    specialties: [{ label: 'OB-GYN billing', path: '/specialties/gynecology-obstetrics' }, { label: 'Urology billing', path: '/specialties/urology' }],
  },
  'co-167': {
    example: 'A screening lab panel is billed with an unspecified fatigue diagnosis instead of the preventive or specific condition documented in the visit note, triggering CO-167 against a Medicare LCD. The coder verifies the documented diagnosis in the provider assessment, updates the diagnosis pointer and submits a corrected claim (frequency code 7).',
    specialties: [{ label: 'Internal medicine billing', path: '/specialties/internal-medicine' }, { label: 'Gastroenterology billing', path: '/specialties/gastroenterology' }],
  },
}
