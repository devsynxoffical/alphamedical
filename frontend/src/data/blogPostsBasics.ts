// Billing basics articles (keyword research 24 Dec 2026: CAQH ProView 14,800,
// advance beneficiary notice 14,800, coinsurance vs copay 9,900, superbill
// 2,900-5,400 US searches a month).
// Facts follow CAQH and CMS sources, checked 28 Dec 2026. No dollar amounts
// (deductibles and limits change every year) and no client results.
import type { BlogPost } from './blogPosts'

const CAQH_GUIDE = { label: 'CAQH: Provider Data Portal (ProView) provider user guide', url: 'https://www.caqh.org/hubfs/43908627/drupal/solutions/proview/guide/provider-user-guide.pdf' }
const CAQH_FAQ = { label: 'CAQH: ProView FAQs', url: 'https://www.caqh.org/solutions/caqh-proview-faqs' }
const CMS_ABN_FORM = { label: 'CMS: Form CMS-R-131, Advance Beneficiary Notice of Non-coverage', url: 'https://www.cms.gov/medicare/cms-forms/cms-forms/cms-forms-items/cms012932' }
const CMS_ABN_MLN = { label: 'CMS MLN006266: Medicare advance written notices of non-coverage', url: 'https://www.cms.gov/files/document/mln006266-medicare-advance-written-notices-non-coverage.pdf' }
const CMS_CH30 = { label: 'CMS: Medicare Claims Processing Manual, Chapter 30 (financial liability protections)', url: 'https://www.cms.gov/medicare/medicare-general-information/bni/downloads/abn-cms-manual-instructions.pdf' }
const CMS_NSA = { label: 'CMS: No Surprises Act', url: 'https://www.cms.gov/nosurprises' }
const X12_CARC = { label: 'X12: Claim Adjustment Reason Codes (CARC)', url: 'https://x12.org/codes/claim-adjustment-reason-codes' }
const CMS_CH26 = { label: 'CMS: Medicare Claims Processing Manual, Chapter 26 (completing the CMS-1500)', url: 'https://www.cms.gov/regulations-and-guidance/guidance/manuals/downloads/clm104c26.pdf' }

export const basicsPosts: BlogPost[] = [
  {
    slug: 'what-is-caqh-proview',
    category: 'Credentialing',
    datePublished: '2026-12-28',
    title: 'What Is CAQH ProView? Setup, Re-Attestation and Common Mistakes',
    seoTitle: 'What Is CAQH ProView? Setup & 120-Day Re-Attestation',
    seoDescription:
      'CAQH ProView explained: what it is, who uses it, how to set up a profile, the 120-day re-attestation rule and the mistakes that delay credentialing.',
    excerpt:
      'What CAQH ProView is, how to build a complete profile, why you must re-attest every 120 days and how an expired profile delays payer enrollment.',
    references: [CAQH_GUIDE, CAQH_FAQ],
    intro: [
      'Short answer: CAQH ProView (now part of the CAQH Provider Data Portal) is a free online profile where providers enter their credentialing information once (licenses, education, work history, malpractice coverage and practice locations) and authorize health plans to view it, instead of filling out a separate credentialing application for every payer. Providers must re-attest that the profile is accurate every 120 days (180 days in Illinois) or it expires.',
      'Most commercial health plans and many Medicaid managed care plans pull credentialing data from CAQH. An incomplete or expired profile is one of the most common reasons payer credentialing stalls, which delays the date a new provider can bill in network.',
    ],
    sections: [
      {
        heading: 'Who uses CAQH ProView',
        bullets: [
          'Physicians, nurse practitioners, physician assistants and other licensed clinicians who join commercial or managed care networks.',
          'Behavioral health clinicians, therapists and many other allied professionals, depending on the plan.',
          'Health plans, which use the data to credential and re-credential providers and to keep their provider directories current.',
          'Practice managers and credentialing companies, who can maintain profiles on a provider\'s behalf with the provider\'s permission.',
          'Medicare does not use CAQH. Medicare enrollment is done in PECOS, separately.',
        ],
      },
      {
        heading: 'How to set up a CAQH ProView profile',
        bullets: [
          'Get a CAQH Provider ID. A health plan can send you an invitation with an ID, or you can self-register on the CAQH portal.',
          'Complete every section: personal information, professional IDs (NPI, state licenses, DEA, board certification), education and training, work history with explanations for gaps, hospital affiliations, practice locations, malpractice coverage and claims history, and disclosure questions.',
          'Upload supporting documents, such as your license, DEA certificate, board certificate, malpractice insurance face sheet and CV. Documents that are expired, unreadable or missing are the most common reason a profile is incomplete.',
          'Sign and upload the authorization and release (attestation) form. CAQH will not accept a signed form dated more than 120 days earlier.',
          'Authorize the health plans that may view your profile. You can allow all plans or choose plans one by one.',
          'Attest that the information is correct. Your profile is ready for plans to use only after it is complete and attested.',
        ],
      },
      {
        heading: 'The 120-day re-attestation rule',
        paragraphs: [
          'CAQH requires providers to review and re-attest their profile every 120 days (180 days for Illinois providers). CAQH emails reminders before the due date. If you miss it, the profile status changes to expired, and health plans may stop or delay credentialing and re-credentialing until you attest again.',
          'Re-attesting is also the moment to update anything that changed: a renewed license or malpractice policy, a new practice location or a new hospital affiliation. CAQH also asks providers to confirm directory information more often, but that does not replace the 120-day attestation.',
        ],
        table: {
          caption: 'CAQH ProView at a glance',
          head: ['Item', 'What to know'],
          rows: [
            ['Cost to providers', 'Free'],
            ['Re-attestation', 'Every 120 days (180 days in Illinois)'],
            ['If you miss it', 'Profile status becomes expired; plans may pause credentialing'],
            ['Signed authorization form', 'Must be uploaded within 120 days of the signature date'],
            ['Who can see the data', 'Only the plans the provider authorizes'],
            ['Medicare', 'Not used; Medicare enrollment is through PECOS'],
          ],
        },
      },
      {
        heading: 'Common CAQH mistakes that delay credentialing',
        bullets: [
          'Letting the profile expire between 120-day attestations.',
          'Uploading a malpractice face sheet or license that has since expired.',
          'Gaps in work history of six months or more with no explanation.',
          'Practice locations, tax ID or group NPI that do not match the payer application.',
          'Not authorizing the health plan you are applying to, so the plan cannot see the profile.',
          'Answering a disclosure question "yes" without the required explanation.',
        ],
      },
      {
        heading: 'How CAQH fits into payer enrollment',
        paragraphs: [
          'A complete CAQH profile is only one part of joining a network. Each plan still has its own application, contract and effective date, and many plans will not start credentialing until the CAQH profile is complete and attested. See [how long medical credentialing takes](/blog/how-long-does-medical-credentialing-take) for realistic timelines, and our [medical credentialing services](/medical-credentialing-service) if you want the profile and applications handled for you.',
          'Claims for a provider who is not yet credentialed or linked to the group are often denied. See [CO-B7](/denial-codes/co-b7) for the denial that appears when a provider is not certified for the service or date.',
        ],
      },
    ],
    related: [
      { label: 'Medical credentialing services', path: '/medical-credentialing-service' },
      { label: 'How long does medical credentialing take?', path: '/blog/how-long-does-medical-credentialing-take' },
      { label: 'NPI type 1 vs type 2', path: '/blog/npi-type-1-vs-type-2' },
      { label: 'CO-B7 denial: provider not certified', path: '/denial-codes/co-b7' },
    ],
    faqs: [
      { question: 'What is CAQH ProView?', answer: 'CAQH ProView is a free online profile where providers enter their credentialing information once and authorize health plans to use it for credentialing, re-credentialing and provider directories.' },
      { question: 'How often do I need to re-attest in CAQH?', answer: 'Every 120 days, or every 180 days for providers in Illinois. If you miss the date, the profile status becomes expired until you attest again.' },
      { question: 'Does CAQH cost money?', answer: 'No. CAQH ProView is free for providers. Health plans pay for the service.' },
      { question: 'How do I get a CAQH ID?', answer: 'A health plan can send you an invitation that includes a CAQH Provider ID, or you can self-register on the CAQH Provider Data Portal.' },
      { question: 'Does Medicare use CAQH?', answer: 'No. Medicare enrollment is done in PECOS. Commercial plans and many Medicaid managed care plans use CAQH.' },
      { question: 'Can someone else manage my CAQH profile?', answer: 'Yes. A practice manager or credentialing company can maintain the profile with your permission, but you remain responsible for the accuracy of the information you attest to.' },
    ],
    closing: [
      'Treat the CAQH profile as a living record: put the 120-day attestation date and every license and policy expiry on a calendar, and update the profile when anything changes. It keeps new providers moving through credentialing and existing providers in network.',
    ],
  },
  {
    slug: 'advance-beneficiary-notice-abn-medicare',
    category: 'Claims & A/R',
    datePublished: '2026-12-28',
    title: 'Advance Beneficiary Notice (ABN): When to Use It and the GA, GZ, GX and GY Modifiers',
    seoTitle: 'Advance Beneficiary Notice (ABN): Rules & GA, GZ Modifiers',
    seoDescription:
      'Medicare ABN (form CMS-R-131) explained: when it is required, how to fill it out, the GA, GZ, GX and GY modifiers and why a missing ABN means you cannot bill the patient.',
    excerpt:
      'When Original Medicare requires an Advance Beneficiary Notice, how to complete form CMS-R-131 correctly, and which modifier goes on the claim.',
    references: [CMS_ABN_FORM, CMS_ABN_MLN, CMS_CH30],
    intro: [
      'Short answer: an Advance Beneficiary Notice of Non-coverage (ABN, form CMS-R-131) is a written notice a provider gives an Original Medicare patient before a service that Medicare may not pay for, usually because it may not be considered medically necessary. If the patient signs it and chooses to get the service, the provider can bill the patient when Medicare denies the claim. Without a valid ABN, the provider usually cannot.',
      'The ABN protects both sides: the patient decides with a cost estimate in hand, and the practice keeps the right to collect. Getting it wrong, by giving it too late, leaving out the reason or using an old form, makes it invalid.',
    ],
    sections: [
      {
        heading: 'When an ABN is required',
        bullets: [
          'The patient has Original Medicare (Part A or Part B).',
          'You expect Medicare to deny the item or service as not reasonable and necessary, for example because the diagnosis does not meet a coverage policy or because a frequency limit has been reached.',
          'The ABN is also used for custodial care and some hospice situations described in the CMS instructions.',
          'It must be given before the service, early enough that the patient can make a real decision, and not during an emergency or under pressure.',
        ],
      },
      {
        heading: 'When an ABN is not used',
        bullets: [
          'Medicare Advantage plans: the ABN is an Original Medicare form. For Medicare Advantage members, follow the plan\'s pre-service (organization determination) process instead.',
          'Services Medicare never covers by law (statutory exclusions), such as routine physicals or most cosmetic surgery. An ABN is not required, but you may give one voluntarily so the patient knows they will pay.',
          'Routine or blanket use: an ABN given to every patient, or one that does not explain why this service may not be covered for this patient, is not valid.',
        ],
      },
      {
        heading: 'How to complete the ABN correctly',
        bullets: [
          'Use the current OMB-approved version of form CMS-R-131 from the CMS website. An expired version is not valid.',
          'Fill in the specific items or services that may not be covered, not just a code.',
          'State the reason Medicare may not pay, in plain words the patient can understand.',
          'Give a good-faith estimated cost for each item or service.',
          'Have the patient choose one option and sign and date the form: option 1 (get the service and Medicare is billed), option 2 (get the service and Medicare is not billed) or option 3 (do not get the service).',
          'Give the patient a copy and keep the original on file. If the patient refuses to sign, document the refusal.',
          'One ABN can cover a series of repetitive services for up to one year if the information on it stays the same.',
        ],
      },
      {
        heading: 'ABN modifiers: GA, GZ, GX and GY',
        table: {
          caption: 'Medicare liability modifiers',
          head: ['Modifier', 'Meaning', 'Who pays if Medicare denies'],
          rows: [
            ['GA', 'A required ABN was issued and is on file', 'Patient (if they chose option 1)'],
            ['GZ', 'You expect a medical necessity denial but no ABN was issued', 'Provider; the patient cannot be billed'],
            ['GX', 'A voluntary ABN was issued for a non-covered service (for example a statutory exclusion)', 'Patient'],
            ['GY', 'The item or service is statutorily excluded or not a Medicare benefit', 'Patient; the claim is denied automatically'],
          ],
        },
        paragraphs: [
          'The modifier tells Medicare and the patient\'s remittance who is liable. A claim with GA that Medicare denies shows the amount as patient responsibility; a claim with GZ shows it as a provider write-off.',
        ],
      },
      {
        heading: 'What happens on the remittance',
        paragraphs: [
          'When Medicare denies a line for medical necessity and a valid ABN was on file (GA), the denial comes back with group code PR, so you can bill the patient. Without a valid ABN, the same denial comes back as CO (contractual obligation), and the amount is written off. See [CO-50](/denial-codes/co-50) for the medical necessity denial and our [guide to reading an ERA](/blog/era-vs-eob-how-to-read-a-remittance) for the group codes.',
        ],
      },
    ],
    related: [
      { label: 'CO-50 denial: not medically necessary', path: '/denial-codes/co-50' },
      { label: 'ERA vs EOB: how to read a remittance', path: '/blog/era-vs-eob-how-to-read-a-remittance' },
      { label: 'Annual Wellness Visit G0438/G0439', path: '/cpt-codes/g0438-g0439-annual-wellness-visit' },
      { label: 'Denial management services', path: '/denial-management-services' },
    ],
    faqs: [
      { question: 'What is an ABN in medical billing?', answer: 'An Advance Beneficiary Notice of Non-coverage (form CMS-R-131) is a written notice given to an Original Medicare patient before a service Medicare may not pay for. It lets the patient decide whether to get the service and lets the provider bill the patient if Medicare denies it.' },
      { question: 'When is an ABN required?', answer: 'When the provider expects Original Medicare to deny an item or service as not reasonable and necessary, and in some custodial care and hospice situations. It must be given before the service.' },
      { question: 'Can I use an ABN for Medicare Advantage patients?', answer: 'No. The ABN is an Original Medicare form. Medicare Advantage plans have their own pre-service determination process.' },
      { question: 'What is the difference between the GA and GZ modifiers?', answer: 'GA means a required ABN was issued and is on file, so the patient can be billed if Medicare denies. GZ means a denial is expected but no ABN was issued, so the provider cannot bill the patient.' },
      { question: 'Is an ABN needed for services Medicare never covers?', answer: 'No. For statutory exclusions an ABN is voluntary. If you give one, report modifier GX; GY shows the service is excluded.' },
      { question: 'How long is an ABN valid?', answer: 'An ABN covers the service it describes. For a series of repetitive services, one ABN can be used for up to one year as long as the information on it does not change.' },
    ],
    closing: [
      'Build the ABN into scheduling: flag services with frequency limits or coverage policies, check the diagnosis before the visit, and give the notice at check-in rather than after the service. The right modifier then follows from what is on file.',
    ],
  },
  {
    slug: 'coinsurance-vs-copay',
    category: 'Payment posting',
    datePublished: '2026-12-28',
    title: 'Coinsurance vs Copay vs Deductible: What Patients Owe and How Practices Collect It',
    seoTitle: 'Coinsurance vs Copay vs Deductible: The Difference',
    seoDescription:
      'Coinsurance vs copay vs deductible explained with examples: how each works, the out-of-pocket maximum, how they show on the ERA (PR-1, PR-2, PR-3) and how practices collect.',
    excerpt:
      'The difference between a copay, coinsurance and a deductible, with a worked example, how each appears on the remittance and how to collect it.',
    references: [X12_CARC, CMS_NSA],
    intro: [
      'Short answer: a copay is a fixed amount the patient pays for a visit or service, such as a set fee for each office visit. Coinsurance is a percentage of the allowed amount the patient pays, such as 20%, usually after the deductible is met. The deductible is the amount the patient pays each year before the plan starts sharing costs. All three count toward the plan\'s out-of-pocket maximum.',
      'For a practice, the difference decides what to collect at check-in and what to bill later. Copays are known before the visit; coinsurance and deductible amounts are only final once the payer processes the claim.',
    ],
    sections: [
      {
        heading: 'Copay vs coinsurance vs deductible',
        table: {
          caption: 'Patient cost sharing compared',
          head: ['', 'Copay', 'Coinsurance', 'Deductible'],
          rows: [
            ['What it is', 'A fixed amount per visit or service', 'A percentage of the allowed amount', 'An amount paid each plan year before the plan shares costs'],
            ['When it applies', 'Often from the first visit, sometimes after the deductible', 'Usually after the deductible is met', 'First, until it is met'],
            ['Known before the visit?', 'Yes, from the insurance card or eligibility check', 'Only as an estimate', 'Only as an estimate (depends on what is already met)'],
            ['When practices collect', 'At check-in', 'After the claim is processed, or as an estimate at the visit', 'After the claim is processed, or as an estimate at the visit'],
            ['ERA group and reason code', 'PR-3', 'PR-2', 'PR-1'],
          ],
        },
      },
      {
        heading: 'A worked example',
        paragraphs: [
          'A patient\'s plan has a deductible, then 20% coinsurance, and a separate fixed copay for office visits. The patient has an outpatient procedure with an allowed amount of $500 and has $200 of the deductible left. The patient pays $200 toward the deductible, then 20% of the remaining $300, which is $60. The plan pays $240. The remittance shows $200 as PR-1 and $60 as PR-2.',
          'If the same patient has an office visit later in the year, after the deductible is met, they pay only the office visit copay, shown as PR-3, and the plan pays the rest of the allowed amount.',
        ],
      },
      {
        heading: 'The out-of-pocket maximum',
        paragraphs: [
          'The out-of-pocket maximum is the most a patient pays in a plan year for covered, in-network care. Deductible, copays and coinsurance all count toward it. Once it is reached, the plan pays 100% of the allowed amount for covered services for the rest of the year. Premiums and non-covered services do not count.',
          'Original Medicare Part B works differently: after the yearly Part B deductible, the patient usually pays 20% coinsurance of the Medicare-approved amount, and there is no out-of-pocket maximum unless the patient has a supplement (Medigap) or a Medicare Advantage plan.',
        ],
      },
      {
        heading: 'How practices collect patient responsibility',
        bullets: [
          'Verify eligibility and benefits before the visit: copay, remaining deductible, coinsurance and whether the service needs authorization.',
          'Collect the copay at check-in and give an estimate for deductible and coinsurance on higher-cost services.',
          'Post the ERA carefully: patient responsibility comes back as PR-1 (deductible), PR-2 (coinsurance) and PR-3 (copay). See our [payment posting services](/medical-payment-posting-services).',
          'Bill secondary insurance before the patient when the patient has [coordination of benefits](/blog/coordination-of-benefits-primary-vs-secondary-insurance); the secondary plan may pay some or all of the coinsurance.',
          'Send clear statements quickly and offer payment plans for larger balances.',
          'For uninsured or self-pay patients, give a good faith estimate as the No Surprises Act requires.',
        ],
      },
    ],
    related: [
      { label: 'PR-1 deductible amount', path: '/denial-codes/pr-1' },
      { label: 'PR-2 coinsurance amount', path: '/denial-codes/pr-2' },
      { label: 'PR-3 copayment amount', path: '/denial-codes/pr-3' },
      { label: 'Medical payment posting services', path: '/medical-payment-posting-services' },
      { label: 'Coordination of benefits: primary vs secondary', path: '/blog/coordination-of-benefits-primary-vs-secondary-insurance' },
    ],
    faqs: [
      { question: 'What is the difference between a copay and coinsurance?', answer: 'A copay is a fixed amount for a visit or service. Coinsurance is a percentage of the allowed amount, such as 20%, that the patient pays after the deductible is met.' },
      { question: 'Do I pay coinsurance before or after the deductible?', answer: 'Usually after. The patient pays the deductible first, then shares costs through coinsurance until the out-of-pocket maximum is reached. Some plans waive the deductible for certain services.' },
      { question: 'Does a copay count toward the deductible?', answer: 'It depends on the plan. Copays usually count toward the out-of-pocket maximum, but many plans do not count them toward the deductible.' },
      { question: 'Is coinsurance better than a copay?', answer: 'Neither is better in general. A copay is predictable; coinsurance costs more for expensive services and less for cheap ones. Plans often use copays for office visits and coinsurance for procedures and hospital care.' },
      { question: 'How do copay, coinsurance and deductible appear on the remittance?', answer: 'As patient responsibility with group code PR: PR-1 is the deductible, PR-2 is coinsurance and PR-3 is the copay.' },
      { question: 'What is the Medicare Part B coinsurance?', answer: 'After the yearly Part B deductible, the patient usually pays 20% of the Medicare-approved amount for most Part B services. Some preventive services have no coinsurance.' },
    ],
    closing: [
      'Patients pay more of their care costs than ever, so a clear front-desk process matters: check benefits, collect the copay at the visit, estimate the rest, and post every PR amount from the ERA to the patient\'s account before sending a statement.',
    ],
  },
  {
    slug: 'what-is-a-superbill',
    category: 'Claims & A/R',
    datePublished: '2026-12-28',
    title: 'What Is a Superbill? What to Include, With a Checklist and Example',
    seoTitle: 'What Is a Superbill? What to Include + Checklist',
    seoDescription:
      'What a superbill is in medical billing, who uses it (out-of-network patients, therapists), every field it must include, how it differs from a claim and common mistakes.',
    excerpt:
      'What a superbill is, when practices give one to patients, the fields it needs for an insurer to reimburse it, and how it differs from a CMS-1500 claim.',
    references: [CMS_CH26, CMS_NSA],
    intro: [
      'Short answer: a superbill is an itemized record of the services a provider performed, listing the provider\'s details, the patient, the dates of service, CPT or HCPCS codes, ICD-10-CM diagnosis codes and fees. Practices use it in two ways: as an internal encounter form that feeds the claim, and as a document they give to out-of-network or self-pay patients so the patient can ask their insurer for reimbursement.',
      'Superbills are common in therapy and counseling, concierge and direct primary care, and any practice that does not join every network. If a field is missing, the insurer returns the request to the patient, so completeness matters.',
    ],
    sections: [
      {
        heading: 'Superbill vs claim vs receipt',
        table: {
          caption: 'Superbill compared with a claim and a receipt',
          head: ['', 'Superbill', 'Claim (CMS-1500 / 837P)', 'Receipt'],
          rows: [
            ['Who sends it', 'The patient, to their insurer (or used internally)', 'The practice, to the payer', 'The practice, to the patient'],
            ['Format', 'No required standard format', 'Standard form or electronic transaction', 'Any'],
            ['Includes codes', 'Yes: CPT/HCPCS and ICD-10-CM', 'Yes', 'Usually not'],
            ['Used for', 'Out-of-network reimbursement; encounter capture', 'Getting paid by the payer', 'Proof of payment'],
          ],
        },
      },
      {
        heading: 'What a superbill must include',
        bullets: [
          'Practice name, address and phone number',
          'Rendering provider\'s name, credentials and individual NPI; the group NPI if billing as a group',
          'Tax identification number (TIN or EIN)',
          'Patient name, date of birth, address, and insurance member ID if known',
          'Referring provider and NPI, when the plan requires a referral',
          'Date of service for each line',
          'Place of service code (for example 11 for office or 10 for telehealth at home)',
          'CPT or HCPCS code for each service, with modifiers, and units',
          'ICD-10-CM diagnosis codes linked to each service',
          'Fee for each service, total charges, amount paid and balance',
          'Provider signature, or a statement that the provider rendered the services',
        ],
      },
      {
        heading: 'How to create and send a superbill',
        bullets: [
          'Use the same codes you would put on a claim: see our guides to the [CMS-1500 form](/blog/cms-1500-claim-form-box-by-box-guide) and [place of service codes](/cpt-codes/place-of-service-codes).',
          'Code diagnoses to the highest specificity; vague codes are the most common reason insurers reject out-of-network reimbursement.',
          'Issue a superbill per visit or a monthly statement with one line per date of service, whichever the patient\'s insurer accepts.',
          'Tell patients that reimbursement depends on their out-of-network benefits and deductible, and that the practice is not guaranteeing payment.',
          'For self-pay patients, give the good faith estimate the No Surprises Act requires before scheduled care.',
        ],
      },
      {
        heading: 'Common superbill mistakes',
        bullets: [
          'Missing NPI or tax ID, so the insurer cannot identify the provider.',
          'Diagnosis codes that are not linked to the services, or no diagnosis at all.',
          'Wrong code for time-based services, such as billing 90837 for a 45-minute therapy session.',
          'No place of service code for telehealth visits.',
          'Combining several dates of service into one line.',
        ],
      },
    ],
    related: [
      { label: 'CMS-1500 claim form box by box', path: '/blog/cms-1500-claim-form-box-by-box-guide' },
      { label: 'Place of service codes', path: '/cpt-codes/place-of-service-codes' },
      { label: 'CPT 90791: psychiatric diagnostic evaluation', path: '/cpt-codes/90791' },
      { label: 'Mental health and behavioral health billing', path: '/specialties/mental-health-counseling' },
      { label: 'Medical billing services', path: '/medical-billing-services' },
    ],
    faqs: [
      { question: 'What is a superbill in medical billing?', answer: 'A superbill is an itemized record of services that lists the provider, patient, dates of service, CPT or HCPCS codes, ICD-10-CM diagnosis codes and fees. It is used internally to create claims and given to out-of-network patients so they can seek reimbursement.' },
      { question: 'Is a superbill the same as a claim?', answer: 'No. A claim is a standard CMS-1500 or 837P transaction the practice sends to the payer. A superbill has no required format and is usually sent by the patient to their insurer.' },
      { question: 'What information does a superbill need?', answer: 'Practice and provider details including NPI and tax ID, patient details, dates of service, place of service, CPT or HCPCS codes with modifiers and units, linked ICD-10-CM codes, fees, payments and the provider\'s signature.' },
      { question: 'Who uses superbills?', answer: 'Mostly out-of-network and self-pay practices, such as therapists, counselors, concierge and direct primary care practices, and their patients who have out-of-network benefits.' },
      { question: 'Will insurance pay a superbill?', answer: 'It depends on the patient\'s out-of-network benefits and deductible. The insurer processes it like an out-of-network claim and reimburses the patient for the covered amount, if any.' },
      { question: 'Does a superbill need a diagnosis code?', answer: 'Yes. Insurers need an ICD-10-CM code linked to each service to decide coverage.' },
    ],
    closing: [
      'A good superbill is a complete claim in a different format. Build it from the same coding rules as your claims, include every identifier the insurer needs, and set clear expectations with patients about out-of-network reimbursement.',
    ],
  },
]
