// One page per Remittance Advice Remark Code (RARC), rendered by
// src/pages/RemarkCodePage.tsx at /remark-codes/<slug> and listed on the
// /remark-codes hub. Official descriptions follow the X12 RARC list (checked
// against CMS and Medicare contractor guidance, 24 Dec 2026); re-check them
// when X12 publishes its periodic code-list updates.
//
// Editorial rule: explain codes and fixes only. No statistics, client results
// or payer-specific promises.

export interface RemarkCode {
  slug: string
  /** Display code, e.g. "N130" */
  code: string
  /** Short name used in cards and the hub table */
  name: string
  /** X12 RARC description */
  official: string
  /** One-sentence definition shown first (quotable by search and AI answers) */
  definition: string
  seoTitle: string
  seoDescription: string
  glance: { label: string; value: string }[]
  intro: string[]
  /** Denial code pages (slugs under /denial-codes) this remark is commonly paired with */
  pairedCarcs: { slug: string; why: string }[]
  causes: { title: string; text: string }[]
  fix: { title: string; text: string }[]
  prevent: string[]
  faqs: { question: string; answer: string }[]
  relatedRemarks: string[]
}

export const REMARK_HUB_PATH = '/remark-codes'

const X12_RARC = { label: 'X12: Remittance Advice Remark Codes (RARC)', url: 'https://x12.org/codes/remittance-advice-remark-codes' }
const X12_CARC = { label: 'X12: Claim Adjustment Reason Codes (CARC)', url: 'https://x12.org/codes/claim-adjustment-reason-codes' }
const CMS_MCD = { label: 'CMS: Medicare Coverage Database (LCDs and NCDs)', url: 'https://www.cms.gov/medicare-coverage-database/search.aspx' }
const CMS_NCCI = { label: 'CMS: National Correct Coding Initiative (NCCI) edits', url: 'https://www.cms.gov/medicare/coding-billing/national-correct-coding-initiative-ncci-edits' }
const CMS_MANUAL = { label: 'CMS: Medicare Claims Processing Manual (Pub. 100-04)', url: 'https://www.cms.gov/regulations-and-guidance/guidance/manuals/internet-only-manuals-ioms-items/cms018912' }

export const remarkCodeSources: Record<string, { label: string; url: string }[]> = {
  n130: [X12_RARC, X12_CARC],
  m127: [X12_RARC, X12_CARC, CMS_MANUAL],
  n115: [X12_RARC, CMS_MCD],
  m15: [X12_RARC, CMS_NCCI],
  ma130: [X12_RARC, CMS_MANUAL],
  n290: [X12_RARC, CMS_MANUAL],
}

export const remarkCodes: RemarkCode[] = [
  {
    slug: 'n130',
    code: 'N130',
    name: 'Consult plan benefit documents for restrictions',
    official: 'Consult plan benefit documents/guidelines for information about restrictions for this service.',
    definition:
      'Remark code N130 ("Consult plan benefit documents/guidelines for information about restrictions for this service.") means the payer limited or denied the service because of a rule in the patient\'s plan benefits, such as an exclusion, frequency limit or authorization rule; read the reason code it came with, check the plan\'s benefit rules and correct, appeal or bill the patient as the group code allows.',
    seoTitle: 'N130 Remark Code: Meaning, Common Pairings & How to Fix',
    seoDescription:
      'N130 remark code means consult plan benefit documents for restrictions on the service. What it means with CO-96, CO-204 and CO-50, and how to fix or appeal it.',
    glance: [
      { label: 'Type', value: 'Remittance Advice Remark Code (RARC)' },
      { label: 'Usually paired with', value: 'CARC 96, 204, 50 or 119' },
      { label: 'Usual fix', value: 'Check the plan benefits, then correct, appeal or bill per group code' },
      { label: 'Who decides liability?', value: 'The group code (CO or PR) on the line' },
    ],
    intro: [
      'N130 is a pointer, not a reason on its own. It tells you the answer is in the patient\'s benefit documents: the service is limited, excluded or restricted under the plan. The claim adjustment reason code (CARC) next to it says what kind of restriction applied.',
      'Because N130 is about the plan, not the coding, the first step is a benefits check for the date of service. The group code decides whether the amount is a write-off (CO) or can be billed to the patient (PR).',
    ],
    pairedCarcs: [
      { slug: 'co-96', why: 'Non-covered charge under the plan' },
      { slug: 'co-204', why: 'Service not covered under the patient\'s current benefit plan' },
      { slug: 'co-50', why: 'Not medically necessary under the plan\'s criteria' },
      { slug: 'co-119', why: 'Benefit maximum reached for the period' },
    ],
    causes: [
      { title: 'Plan exclusion', text: 'The plan excludes the service, such as cosmetic, experimental or certain elective services.' },
      { title: 'Frequency or quantity limit', text: 'The plan allows the service only a set number of times in a period, and the limit was reached.' },
      { title: 'Authorization or referral rule', text: 'The plan requires a prior authorization or referral for the service, and none was on file.' },
      { title: 'Benefit not included in this plan', text: 'The service is covered by some of the payer\'s plans, but not by the patient\'s plan.' },
    ],
    fix: [
      { title: 'Read the CARC and group code', text: 'The reason code tells you the type of restriction; the group code tells you who is liable.' },
      { title: 'Check the plan benefits for the date of service', text: 'Use the payer portal or call the payer to confirm the exclusion, limit or authorization rule.' },
      { title: 'Correct the claim if coding caused it', text: 'If a different, documented code or diagnosis applies, send a corrected claim (frequency code 7).' },
      { title: 'Appeal when the plan rules were met', text: 'If the patient\'s benefits cover the service, or an authorization was in place, appeal with the proof.' },
      { title: 'Bill the patient only when allowed', text: 'With group code PR and a signed advance notice or financial agreement, bill the patient under your policy. With CO, write it off.' },
    ],
    prevent: [
      'Verify benefits, limits and authorization rules before scheduling high-cost or limited services.',
      'Get a signed advance notice or financial agreement before services the plan may not cover.',
      'Track visit and frequency counts for therapy, imaging and preventive services.',
    ],
    faqs: [
      { question: 'What does remark code N130 mean?', answer: 'N130 means "Consult plan benefit documents/guidelines for information about restrictions for this service." The payer applied a plan benefit restriction, such as an exclusion, frequency limit or authorization rule.' },
      { question: 'How do I fix an N130 denial?', answer: 'Read the reason code and group code, check the patient\'s benefits for the date of service, and then correct the claim, appeal with proof the rules were met, or bill the patient if the group code is PR and the patient agreed in advance.' },
      { question: 'What does CO-96 with N130 mean?', answer: 'CO-96 with N130 means the charge is not covered under the patient\'s plan benefits, and the provider is liable under group code CO. Check whether a signed waiver or a coding error changes that.' },
      { question: 'Can I bill the patient for N130?', answer: 'It depends on the group code. With PR, and a signed advance notice where required, the patient can be billed. With CO, the amount is the provider\'s responsibility.' },
      { question: 'Is N130 a denial code?', answer: 'N130 is a remark code (RARC), not a reason code. It adds detail to the claim adjustment reason code (CARC) on the same line, which is the actual reason for the denial or reduction.' },
    ],
    relatedRemarks: ['n115', 'm127', 'm15'],
  },
  {
    slug: 'm127',
    code: 'M127',
    name: 'Missing patient medical record for this service',
    official: 'Missing patient medical record for this service.',
    definition:
      'Remark code M127 ("Missing patient medical record for this service.") means the payer needed the medical record for the service to process the claim and did not receive it; send the complete record for the date of service, with the claim number, and ask the payer to reprocess or follow its appeal process.',
    seoTitle: 'M127 Remark Code: Missing Medical Record & How to Fix',
    seoDescription:
      'M127 remark code means the patient medical record for the service is missing. Which reason codes it comes with, what to send and how to get the claim reprocessed.',
    glance: [
      { label: 'Type', value: 'Remittance Advice Remark Code (RARC)' },
      { label: 'Usually paired with', value: 'CARC 16, 252, 226 or 50' },
      { label: 'Usual fix', value: 'Send the complete record and ask for reprocessing' },
      { label: 'Bill the patient?', value: 'No, it is a documentation issue' },
    ],
    intro: [
      'M127 tells you the payer could not review the service without the medical record. It is common on services that need documentation review: high-level visits, procedures with modifiers, unlisted codes, and claims selected for review.',
      'The fix is almost always to send the right record. What matters is sending the complete note for the date of service, through the channel the payer asks for, before its deadline.',
    ],
    pairedCarcs: [
      { slug: 'co-16', why: 'Claim lacks information needed for adjudication' },
      { slug: 'co-252', why: 'An attachment or other documentation is required' },
      { slug: 'co-226', why: 'Information requested from the provider was not provided' },
      { slug: 'co-50', why: 'Medical necessity could not be confirmed without records' },
    ],
    causes: [
      { title: 'Records request not answered', text: 'The payer asked for records and the request was missed or answered late.' },
      { title: 'Wrong or partial record sent', text: 'The note for another date, or a record without the signed note, order or results, was sent.' },
      { title: 'Attachment not linked to the claim', text: 'The records were sent but not linked to the claim, for example without the claim number or attachment control number.' },
      { title: 'Service always needs records', text: 'Unlisted codes, some modifiers and certain services need records with the first claim.' },
    ],
    fix: [
      { title: 'Find what the payer asked for', text: 'Check the remittance, portal and correspondence for the records request and its deadline.' },
      { title: 'Pull the complete record', text: 'Include the signed note for the date of service, orders, results and any operative or procedure report.' },
      { title: 'Send it the way the payer wants', text: 'Use the payer portal, fax or electronic attachment (with the attachment control number), with the claim number on every page.' },
      { title: 'Ask for reprocessing or appeal', text: 'Some payers reopen the claim when records arrive; others need a formal appeal. Follow the payer\'s process.' },
    ],
    prevent: [
      'Send records with the first claim for unlisted codes and services that payers always review.',
      'Route payer records requests to one tracked queue with deadlines.',
      'Use a checklist so every response includes the signed note, orders and results.',
    ],
    faqs: [
      { question: 'What does remark code M127 mean?', answer: 'M127 means "Missing patient medical record for this service." The payer needed the medical record to process the service and did not receive it.' },
      { question: 'How do I fix an M127 denial?', answer: 'Send the complete medical record for the date of service through the channel the payer names, with the claim number, and ask for reprocessing or appeal as the payer requires.' },
      { question: 'What reason codes come with M127?', answer: 'M127 is often paired with CARC 16 (claim lacks information), 252 (attachment required), 226 (information requested from the provider not provided) or 50 (medical necessity).' },
      { question: 'Can I bill the patient for M127?', answer: 'No. M127 is a documentation issue on the provider side, so the patient should not be billed.' },
      { question: 'What should the medical record include?', answer: 'The signed and dated note for the date of service, plus any orders, test results and procedure or operative reports that support what was billed.' },
    ],
    relatedRemarks: ['ma130', 'n115', 'n130'],
  },
  {
    slug: 'n115',
    code: 'N115',
    name: 'Decision based on a Local Coverage Determination (LCD)',
    official: 'This decision was based on a Local Coverage Determination (LCD). An LCD provides a guide to assist in determining whether a particular item or service is covered. A copy of this policy is available at www.cms.gov/mcd, or if you do not have web access, you may contact the contractor to request a copy of the LCD.',
    definition:
      'Remark code N115 means the Medicare contractor based its decision on a Local Coverage Determination (LCD), the coverage policy that lists covered diagnoses, criteria and documentation for a service; look up the LCD, compare it with the claim and the record, then correct the claim or appeal.',
    seoTitle: 'N115 Remark Code: LCD Coverage Decision & How to Fix It',
    seoDescription:
      'N115 remark code means the decision was based on a Local Coverage Determination (LCD). How to find the LCD, check diagnoses and documentation, and fix or appeal.',
    glance: [
      { label: 'Type', value: 'Remittance Advice Remark Code (RARC)' },
      { label: 'Usually paired with', value: 'CARC 50, 167 or 96' },
      { label: 'Usual fix', value: 'Check the LCD; correct the claim or appeal' },
      { label: 'Bill the patient?', value: 'Only with a valid ABN' },
    ],
    intro: [
      'Medicare Administrative Contractors (MACs) publish Local Coverage Determinations: policies that set when a service is reasonable and necessary in their region. N115 says the LCD was the basis for the decision, usually because a covered diagnosis, a required criterion or documentation was missing.',
      'LCDs and their billing articles are in the CMS Medicare Coverage Database. The billing article often lists the ICD-10-CM codes that support coverage and any required modifiers.',
    ],
    pairedCarcs: [
      { slug: 'co-50', why: 'Not reasonable and necessary under the LCD' },
      { slug: 'co-167', why: 'Diagnosis not covered under the LCD' },
      { slug: 'co-96', why: 'Non-covered under the coverage policy' },
    ],
    causes: [
      { title: 'Diagnosis not on the LCD list', text: 'The ICD-10-CM code billed is not one the LCD billing article lists as supporting coverage.' },
      { title: 'Coverage criteria not documented', text: 'The LCD requires specific findings, tests or failed treatments that the record does not show.' },
      { title: 'Frequency limits in the LCD', text: 'The service was performed more often than the LCD allows.' },
      { title: 'Required modifier missing', text: 'The LCD or its billing article requires a modifier (for example, a KX attestation) that was not on the claim.' },
    ],
    fix: [
      { title: 'Find the LCD and billing article', text: 'Search the Medicare Coverage Database for the procedure code and your MAC jurisdiction.' },
      { title: 'Compare diagnoses and criteria', text: 'Check whether the documented diagnosis and findings meet the LCD; look for a more specific documented diagnosis.' },
      { title: 'Correct the claim if coding was incomplete', text: 'If the record supports a covered diagnosis or a required modifier, send a corrected claim.' },
      { title: 'Appeal when the criteria were met', text: 'Request a redetermination with the record and a letter matching each LCD criterion to the documentation.' },
      { title: 'Check for an ABN', text: 'If a valid Advance Beneficiary Notice was signed, the patient may be billed; without one, the provider is usually liable.' },
    ],
    prevent: [
      'Check LCD diagnosis lists for high-volume tests and procedures before the claim goes out.',
      'Get a valid ABN when a service may not meet LCD criteria.',
      'Build LCD documentation elements into templates for the services you perform most.',
    ],
    faqs: [
      { question: 'What does remark code N115 mean?', answer: 'N115 means the decision was based on a Local Coverage Determination (LCD), the Medicare contractor\'s coverage policy for the service. The claim did not meet the LCD as billed.' },
      { question: 'How do I fix an N115 denial?', answer: 'Find the LCD and its billing article in the Medicare Coverage Database, compare the diagnosis, criteria and modifiers with the claim and the record, then send a corrected claim or request a redetermination.' },
      { question: 'What is an LCD?', answer: 'A Local Coverage Determination is a coverage policy published by a Medicare Administrative Contractor. It explains when an item or service is reasonable and necessary in that contractor\'s region.' },
      { question: 'Can I bill the patient for N115?', answer: 'Only if a valid Advance Beneficiary Notice (ABN) was signed before the service. Without one, the provider is usually liable.' },
      { question: 'What is the difference between N115 and N386?', answer: 'N115 points to a Local Coverage Determination (LCD). N386 points to a National Coverage Determination (NCD), which applies nationwide.' },
    ],
    relatedRemarks: ['n130', 'm127', 'm15'],
  },
  {
    slug: 'm15',
    code: 'M15',
    name: 'Separately billed services bundled into one procedure',
    official: 'Separately billed services/tests have been bundled as they are considered components of the same procedure. Separate payment is not allowed.',
    definition:
      'Remark code M15 means the payer bundled services or tests billed on separate lines because it considers them parts of the same procedure, so no separate payment is made; check the NCCI edit or payer policy, then write off the bundled line or correct the claim with a supported modifier.',
    seoTitle: 'M15 Remark Code: Bundled Services Meaning & How to Fix',
    seoDescription:
      'M15 remark code means separately billed services were bundled as components of the same procedure. How to check NCCI edits, when a modifier applies, and how to fix it.',
    glance: [
      { label: 'Type', value: 'Remittance Advice Remark Code (RARC)' },
      { label: 'Usually paired with', value: 'CARC 97, 234 or 236' },
      { label: 'Usual fix', value: 'Check the edit; write off or add a supported modifier' },
      { label: 'Bill the patient?', value: 'No' },
    ],
    intro: [
      'M15 explains a bundling decision. The payer treats the denied line as a component of another procedure on the same claim, so its payment is included in that procedure. It is most often paired with CO-97.',
      'For Medicare and many other payers, the bundling logic comes from NCCI procedure-to-procedure edits. Some pairs can be paid separately with a modifier when the services were truly distinct; others never can.',
    ],
    pairedCarcs: [
      { slug: 'co-97', why: 'Benefit included in another service already adjudicated' },
      { slug: 'co-234', why: 'Procedure is not paid separately' },
      { slug: 'co-236', why: 'Procedure or modifier combination not compatible under NCCI' },
    ],
    causes: [
      { title: 'Component billed with the comprehensive code', text: 'A service that is part of a larger procedure was billed on its own line.' },
      { title: 'Missing modifier for a distinct service', text: 'The services were separate (different site, session or encounter), but no modifier showed it.' },
      { title: 'Unbundling in charge entry', text: 'A procedure was entered as several component codes instead of one comprehensive code.' },
      { title: 'Lab or test panel components', text: 'Individual tests were billed when a panel or comprehensive test code applies.' },
    ],
    fix: [
      { title: 'Look up the code pair', text: 'Check the NCCI procedure-to-procedure edit or the payer\'s bundling policy and its modifier indicator.' },
      { title: 'Review the documentation', text: 'Confirm whether the record shows a separate site, session, incision or encounter.' },
      { title: 'Add a supported modifier', text: 'If the edit allows it and the record supports it, add modifier 59 or the right X modifier and send a corrected claim.' },
      { title: 'Write off a correct bundle', text: 'If the service was a component of the procedure, post it as a contractual adjustment.' },
    ],
    prevent: [
      'Run current NCCI edits in the claim scrubber.',
      'Code the comprehensive procedure instead of its components.',
      'Use modifier 59 and X modifiers only when the record documents a distinct service.',
    ],
    faqs: [
      { question: 'What does remark code M15 mean?', answer: 'M15 means "Separately billed services/tests have been bundled as they are considered components of the same procedure. Separate payment is not allowed."' },
      { question: 'How do I fix an M15 denial?', answer: 'Check the NCCI edit or payer policy for the code pair. If the services were distinct and the edit allows a modifier, add it and send a corrected claim; otherwise write off the bundled line.' },
      { question: 'What does CO-97 with M15 mean?', answer: 'CO-97 with M15 means the service is included in another procedure on the claim and is not paid separately. The provider cannot bill the patient for it.' },
      { question: 'Can a modifier fix M15?', answer: 'Sometimes. If the NCCI edit\'s modifier indicator allows it and the record shows a separate site, session or encounter, modifier 59 or an X modifier (XE, XS, XP, XU) can apply.' },
      { question: 'Can I bill the patient for M15?', answer: 'No. A bundled service is a contractual adjustment and cannot be billed to the patient.' },
    ],
    relatedRemarks: ['n115', 'n130', 'ma130'],
  },
  {
    slug: 'ma130',
    code: 'MA130',
    name: 'Claim unprocessable: incomplete or invalid information',
    official: 'Your claim contains incomplete and/or invalid information, and no appeal rights are afforded because the claim is unprocessable. Please submit a new claim with the complete/correct information.',
    definition:
      'Remark code MA130 means the claim could not be processed because information was missing or invalid, so there are no appeal rights; find the field named by the other remark codes on the line, correct it and submit a new claim, not an appeal.',
    seoTitle: 'MA130 Remark Code: Unprocessable Claim & How to Fix It',
    seoDescription:
      'MA130 remark code means the claim is unprocessable due to incomplete or invalid information, with no appeal rights. How to find the error and submit a new claim.',
    glance: [
      { label: 'Type', value: 'Remittance Advice Remark Code (RARC)' },
      { label: 'Usually paired with', value: 'CARC 16 plus another RARC' },
      { label: 'Usual fix', value: 'Correct the field and submit a new claim' },
      { label: 'Appeal?', value: 'No appeal rights; resubmit instead' },
    ],
    intro: [
      'MA130 marks a claim, or a line, as unprocessable. Medicare uses it for claims that are returned rather than denied: the payer did not make a coverage decision because it could not read the claim.',
      'MA130 almost always comes with CO-16 and a second remark code that names the missing or invalid field, such as N290 for the rendering provider identifier. That second code is what you fix.',
    ],
    pairedCarcs: [
      { slug: 'co-16', why: 'Claim lacks information or has submission or billing errors' },
    ],
    causes: [
      { title: 'Missing or invalid provider identifiers', text: 'A rendering, referring or ordering provider NPI is missing or not valid.' },
      { title: 'Patient data errors', text: 'The member ID, name or date of birth is missing or invalid.' },
      { title: 'Invalid codes', text: 'A procedure, diagnosis, modifier or place of service code is missing, deleted or invalid for the date of service.' },
      { title: 'Missing required claim data', text: 'Dates, units, charges or other required fields are blank or inconsistent.' },
    ],
    fix: [
      { title: 'Read every remark code on the line', text: 'The other RARC with MA130 names the field to fix.' },
      { title: 'Correct the field at the source', text: 'Fix the registration, provider file or charge so the error does not repeat.' },
      { title: 'Submit a new claim', text: 'Send a new, corrected claim. Do not appeal; an unprocessable claim has no appeal rights.' },
      { title: 'Watch the filing limit', text: 'The new claim must reach the payer within the timely filing limit for the date of service.' },
    ],
    prevent: [
      'Run front-end claim edits for required fields and valid codes before submission.',
      'Keep provider NPIs, taxonomy codes and addresses current in the billing system.',
      'Work clearinghouse rejections daily so errors are fixed before payer review.',
    ],
    faqs: [
      { question: 'What does remark code MA130 mean?', answer: 'MA130 means the claim contains incomplete or invalid information and is unprocessable, so no appeal rights apply. The payer asks for a new claim with the complete and correct information.' },
      { question: 'Can I appeal an MA130 denial?', answer: 'No. MA130 claims are unprocessable, so there are no appeal rights. Correct the information and submit a new claim.' },
      { question: 'How do I find what is wrong with an MA130 claim?', answer: 'Read the other remark codes on the same line. MA130 is usually paired with CO-16 and a remark code that names the missing or invalid field.' },
      { question: 'What is the difference between MA130 and a denial?', answer: 'A denial is a decision on the service and can be appealed. MA130 means the payer could not process the claim, so the fix is a new, corrected claim.' },
      { question: 'Does MA130 stop the timely filing clock?', answer: 'No. The corrected claim still has to reach the payer within the timely filing limit for the date of service.' },
    ],
    relatedRemarks: ['n290', 'm127', 'n130'],
  },
  {
    slug: 'n290',
    code: 'N290',
    name: 'Missing or invalid rendering provider identifier',
    official: 'Missing/incomplete/invalid rendering provider primary identifier.',
    definition:
      'Remark code N290 ("Missing/incomplete/invalid rendering provider primary identifier.") means the rendering provider\'s NPI on the claim is missing, incomplete or not valid for the payer; correct the rendering NPI (CMS-1500 Item 24J or 837P loop 2310B) and submit a corrected or new claim.',
    seoTitle: 'N290 Remark Code: Rendering Provider NPI Missing & Fix',
    seoDescription:
      'N290 remark code means the rendering provider primary identifier (NPI) is missing or invalid. Where the NPI goes on the claim, common causes and how to fix it.',
    glance: [
      { label: 'Type', value: 'Remittance Advice Remark Code (RARC)' },
      { label: 'Usually paired with', value: 'CARC 16, often with MA130' },
      { label: 'Usual fix', value: 'Correct the rendering NPI and resubmit' },
      { label: 'Where it goes', value: 'CMS-1500 Item 24J / 837P loop 2310B' },
    ],
    intro: [
      'The rendering provider is the clinician who performed the service. N290 means the payer could not find a valid rendering provider NPI on the claim, or the NPI did not match its enrollment records.',
      'N290 usually comes with CO-16, and on Medicare claims often with MA130 (unprocessable claim). Fix the identifier and send the claim again. Our guide to [rendering vs referring provider](/blog/rendering-vs-referring-provider) explains where each NPI goes.',
    ],
    pairedCarcs: [
      { slug: 'co-16', why: 'Claim lacks information or has submission or billing errors' },
      { slug: 'co-299', why: 'Billing provider not eligible when enrollment is the root cause' },
    ],
    causes: [
      { title: 'Rendering NPI left blank', text: 'Item 24J or loop 2310B was empty when the rendering provider differs from the billing provider.' },
      { title: 'Group NPI used as rendering NPI', text: 'The organization (Type 2) NPI was entered where the individual (Type 1) NPI belongs.' },
      { title: 'Provider not enrolled or linked', text: 'The rendering provider is not enrolled with the payer or not linked to the billing group.' },
      { title: 'Typo or wrong taxonomy', text: 'A digit is wrong, or the taxonomy code needed by the payer is missing.' },
    ],
    fix: [
      { title: 'Check the NPI in NPPES', text: 'Confirm the rendering provider\'s individual NPI and taxonomy in the NPPES registry.' },
      { title: 'Check payer enrollment', text: 'Confirm the provider is enrolled with the payer and linked to the billing group for the date of service.' },
      { title: 'Correct the claim fields', text: 'Put the individual NPI in Item 24J (837P loop 2310B) and the group NPI in Item 33a.' },
      { title: 'Resubmit', text: 'Send a corrected claim, or a new claim if it was returned as unprocessable (MA130).' },
    ],
    prevent: [
      'Set the rendering provider on every charge in the practice management system.',
      'Add a scrubber edit that rejects a Type 2 NPI in the rendering field.',
      'Do not bill a new provider\'s services until payer enrollment and group linkage are approved.',
    ],
    faqs: [
      { question: 'What does remark code N290 mean?', answer: 'N290 means "Missing/incomplete/invalid rendering provider primary identifier." The rendering provider\'s NPI on the claim is missing, incomplete or not valid for the payer.' },
      { question: 'How do I fix an N290 denial?', answer: 'Check the rendering provider\'s individual NPI in NPPES and their enrollment with the payer, put the NPI in CMS-1500 Item 24J (837P loop 2310B), and resubmit.' },
      { question: 'Where does the rendering provider NPI go?', answer: 'On the CMS-1500 it goes in Item 24J; on the 837P it goes in loop 2310B. The billing provider\'s NPI goes in Item 33a.' },
      { question: 'What is the difference between N290 and N265?', answer: 'N290 is about the rendering provider identifier. N265 is about the ordering provider identifier.' },
      { question: 'Can I bill the patient for N290?', answer: 'No. N290 is a claim data error on the provider side, so the patient should not be billed.' },
    ],
    relatedRemarks: ['ma130', 'm127', 'n130'],
  },
]
