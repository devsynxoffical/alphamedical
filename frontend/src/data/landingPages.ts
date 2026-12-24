// Content for keyword-targeted landing pages (core service, RCM, small-practice
// and state/location pages). Rendered by src/pages/LandingPage.tsx and
// registered for sitemap / prerender / schema in src/seo/routes.ts.
//
// Rule for editors: only state company facts that are true and already used
// elsewhere on the site (90+ specialties, 98% net collection rate as a target (never as a guaranteed result), ~30 days in
// A/R, 72-hour claim turnaround, 92% first-pass rate, HIPAA-compliant, offices
// in VA and FL). Industry figures must be phrased as typical ranges.

export interface LandingSection {
  heading: string
  paragraphs?: string[]
  bullets?: string[]
  steps?: { title: string; text: string }[]
  table?: { head: string[]; rows: string[][] }
  /** Infographic from public/images/infographics; mobileSrc is a tall version for phones. */
  figure?: { src: string; mobileSrc?: string; alt: string; caption?: string; width: number; height: number }
  /** Photo cards linking to specialty pages (src/components/SpecialtyPhotoGrid.tsx). */
  specialtyGrid?: boolean
  /** Photo beside the text: a key of SECTION_PHOTOS in src/pages/LandingPage.tsx. */
  photo?: 'office' | 'provider' | 'team' | 'rcm' | 'claims' | 'small' | 'call'
  photoAlt?: string
}

export interface LandingPageData {
  path: string
  kind: 'service' | 'location'
  /** Breadcrumb / llms.txt label */
  label: string
  serviceType: string
  /** Schema areaServed (state name) for location pages */
  areaServed?: string
  metaTitle: string
  metaDescription: string
  eyebrow: string
  h1: string
  /** 40-60 word direct answer shown under the H1 (AEO / featured snippets) */
  answer: string
  heroBullets: string[]
  stats?: { value: string; label: string }[]
  sections: LandingSection[]
  faqs: { question: string; answer: string }[]
  related: { label: string; path: string }[]
  /** Authoritative sources for factual claims (rendered as "Sources"). */
  references?: { label: string; url: string }[]
  ctaTitle: string
  ctaText: string
}

const coreStats = [
  { value: '98%', label: 'Net collection rate target' },
  { value: '92%', label: 'First-pass claim acceptance' },
  { value: '72 hrs', label: 'Claim turnaround' },
  { value: '90+', label: 'Specialties served' },
]

export const landingPages: LandingPageData[] = [
  // ------------------------------------------------------------------ core
  {
    path: '/medical-billing-services',
    kind: 'service',
    label: 'Medical Billing Services',
    serviceType: 'Medical billing',
    metaTitle: 'Outsourced Medical Billing Services | Alpha Medi Assist',
    metaDescription:
      'Outsourced medical billing services for US practices: claims, payment posting, denials and A/R follow-up. HIPAA-compliant team. Free billing assessment.',
    eyebrow: 'Medical billing company',
    h1: 'Medical Billing Services for Independent Practices and Groups',
    answer:
      'Alpha Medi Assist is a U.S. medical billing company that manages your full claim cycle: insurance verification, coding review, claim submission, payment posting, denial management and A/R follow-up. Practices in 90+ specialties use us to get paid faster, reduce denials and remove billing work from their front office.',
    heroBullets: [
      'Certified coders and billers who work inside your existing EHR / PM system',
      'Clean claims submitted within 72 hours of charge entry',
      'Every denial worked, corrected and appealed, with no write-offs by default',
      'Monthly KPI reporting: collections, denial rate, days in A/R',
    ],
    stats: coreStats,
    sections: [
      {
        heading: 'What our medical billing services include',
        paragraphs: [
          'Outsourced medical billing means a specialist team handles every step between the patient visit and the final payment. You keep seeing patients and documenting care; we turn that documentation into paid claims.',
        ],
        figure: {
          src: '/images/infographics/medical-billing-cycle.svg',
          mobileSrc: '/images/infographics/medical-billing-cycle-mobile.svg',
          alt: 'The medical billing cycle in 8 steps: eligibility check, charge entry, coding review, claim scrubbing, claim submission, payment posting, denial management and A/R follow-up',
          caption: 'The 8 steps of the medical billing cycle our team runs for your practice',
          width: 1200,
          height: 660,
        },
        bullets: [
          'Insurance eligibility and benefits verification before the visit',
          'Charge entry and [medical coding](/medical-coding-services) review (ICD-10-CM, CPT and HCPCS, with correct modifiers)',
          'Electronic claim submission and clearinghouse rejection management',
          '[ERA/EOB payment posting](/medical-payment-posting-services) and reconciliation',
          '[Denial management](/denial-management-services): root-cause analysis, corrected claims and appeals',
          'Accounts receivable follow-up on every unpaid claim over 30 days',
          'Patient statements and patient-balance support',
          '[Provider credentialing and payer enrollment](/medical-credentialing-service) when you add providers or locations',
        ],
      },
      {
        heading: 'How the billing process works',
        steps: [
          { title: 'Free billing assessment', text: 'We review a sample of your claims, denials and aging A/R to find where revenue is leaking.' },
          { title: 'Onboarding', text: 'We connect to your EHR / practice-management system, sign a HIPAA Business Associate Agreement and map your payer mix. Most practices are live within a few days.' },
          { title: 'Daily claim cycle', text: 'Charges are coded, scrubbed and submitted, rejections are fixed the same day, and payments are posted as ERAs arrive.' },
          { title: 'Denials and A/R', text: 'Every denial is categorized by [denial reason code](/denial-codes), corrected or appealed, and aging A/R is worked by payer until it is resolved.' },
          { title: 'Reporting', text: 'You receive a monthly report on collections, denial rate, first-pass rate and days in A/R, plus a call to review trends.' },
        ],
      },
      {
        heading: 'In-house billing vs. medical billing outsourcing',
        table: {
          head: ['', 'In-house billing', 'Alpha Medi Assist'],
          rows: [
            ['Staffing', 'Salaries, benefits, training, turnover and coverage for vacations', 'A dedicated team, with no hiring or coverage gaps'],
            ['Expertise', 'Depends on one or two people', 'Certified coders plus specialty-specific billers'],
            ['Denial follow-up', 'Often deprioritized when the office is busy', 'Every denial worked against payer deadlines'],
            ['Cost model', 'Fixed payroll regardless of collections', 'Fee tied to what we collect for you'],
            ['Visibility', 'Ad hoc reports', 'Monthly KPI reporting and review call'],
          ],
        },
      },
      {
        heading: 'How medical billing services are priced',
        paragraphs: [
          'Billing companies use three main pricing models. The right one depends on your claim volume, specialty and how much of the revenue cycle you hand over. Whatever the model, ask exactly which tasks are included: some low quotes leave out denial follow-up, patient billing or old A/R. Our [medical billing cost guide](/blog/how-much-does-medical-billing-cost) explains typical rates in more detail.',
        ],
        table: {
          head: ['Pricing model', 'How it works', 'Best suited to'],
          rows: [
            ['Percentage of collections', 'A fee equal to a percentage of what is actually collected, commonly in the 4% to 10% range', 'Most practices: the billing company only earns when you are paid'],
            ['Per claim', 'A flat fee for each claim submitted', 'High-volume, low-complexity claims with few denials'],
            ['Flat monthly fee', 'A fixed amount per month or per provider', 'Practices with stable, predictable volume'],
          ],
        },
      },
      {
        heading: 'What affects the price of medical billing services',
        bullets: [
          'Specialty and coding complexity (surgery, anesthesia and behavioral health take more work per claim than routine office visits)',
          'Monthly claim volume and number of providers',
          'Scope: full revenue cycle, or only part of it such as denials and A/R',
          'Size and age of any A/R backlog to clean up at the start',
          'Payer mix, including Medicare, Medicaid and commercial plans',
        ],
      },
      {
        heading: 'Billing metrics we report every month',
        paragraphs: [
          'You should never have to guess how your revenue cycle is doing. These are the measures in your monthly report, and what each one tells you.',
        ],
        table: {
          head: ['Metric', 'What it measures', 'Why it matters'],
          rows: [
            ['Net collection rate', 'Payments collected as a share of what you could collect after contractual adjustments', 'Shows how much collectible revenue is actually reaching your bank account'],
            ['First-pass acceptance rate', 'Claims paid or accepted on the first submission', 'Low rates point to registration, coding or scrubbing problems'],
            ['Days in A/R', 'Average time from date of service to payment', 'Rising days mean cash is waiting longer and follow-up is slipping'],
            ['Denial rate', 'Share of claims denied, tracked by reason code and payer', 'Shows which fixes will recover the most revenue'],
            ['A/R over 90 days', 'Share of receivables older than 90 days', 'Older balances are harder to collect and closer to filing limits'],
          ],
        },
      },
      {
        heading: 'Signs it is time to outsource your medical billing',
        bullets: [
          'Days in A/R keep rising, or a large share of A/R is older than 90 days (a job for [revenue cycle management](/revenue-cycle-management-services))',
          'Denials sit in a work queue until filing or appeal deadlines are close',
          'Billing depends on one person, and work stops when they are out (common in [small practices](/medical-billing-for-small-practices))',
          'Your team spends more time on hold with payers than helping patients',
          'You are adding providers or locations and enrollment is falling behind',
          'You do not get a clear monthly report on collections and denials',
        ],
      },
      {
        heading: 'What happens in the first 90 days',
        steps: [
          { title: 'Assessment and agreement', text: 'We review your claims, denials and aging A/R, agree on scope and pricing, and sign a HIPAA Business Associate Agreement.' },
          { title: 'Access and setup', text: 'We get user access to your EHR / practice-management system and clearinghouse, map your payers and confirm fee schedules.' },
          { title: 'Clean claim flow', text: 'New charges are coded, scrubbed and submitted on a daily cycle, and rejections are fixed as they appear.' },
          { title: 'Backlog clean-up', text: 'Older A/R and open denials are worked in priority order: highest value and closest to deadline first.' },
          { title: 'Review and improve', text: 'Monthly reports and review calls turn denial trends into front-desk, coding and documentation fixes.' },
        ],
      },
      {
        heading: 'Billing services by practice setting',
        paragraphs: [
          'Workflows, claim complexity and payer requirements differ by practice model. We assign coders and billers matched to your setting and specialty:',
        ],
        table: {
          head: ['Practice setting', 'Key billing priorities', 'How Alpha Medi Assist supports you'],
          rows: [
            ['Solo and [small independent practices](/medical-billing-for-small-practices)', 'Eliminating single-person bottlenecks, front-end eligibility checks and patient balances', 'Full claim cycle, daily clearinghouse cleanup and patient statements without extra payroll'],
            ['Multi-provider and surgical groups', 'Global surgical packages, modifiers 25, 57, 59/X, [credentialing](/medical-credentialing-service) and prior authorization', 'Specialty coders, pre-submission NCCI scrubbing and [denial management](/denial-management-services) by provider'],
            ['Diagnostic and hospital-based groups', 'Professional/technical (26/TC) splits, PECOS ordering-NPI checks and RBM authorizations', 'Accurate component splits, authorization tracking and [ERA payment posting](/medical-payment-posting-services)'],
            ['Behavioral health and therapy clinics', 'DSM-5-TR / ICD-10-CM specificity, time-based CPT documentation and visit limits', 'Dedicated psychiatry and counseling billing teams and testing authorization follow-up'],
          ],
        },
      },
      {
        heading: 'Billing for 90+ specialties',
        paragraphs: [
          'Coding rules, modifiers and payer policies differ by specialty. Our billers are assigned by specialty, so your claims are handled by people who know your CPT codes and your most common denial reasons, from E/M levels in internal medicine to time-based psychotherapy codes in behavioral health and global surgical packages in orthopedics.',
          'Beyond physician specialties, we also bill for [laboratories](/specialties/laboratory-billing), [urgent care centers](/specialties/urgent-care), [dental practices](/specialties/dental-billing) and [physical therapy clinics](/specialties/physical-therapy), each with its own codes, modifiers and payer rules.',
        ],
        specialtyGrid: true,
      },
      {
        heading: 'HIPAA-compliant and transparent',
        paragraphs: [
          'We sign a Business Associate Agreement with every client, use role-based access to your systems, and never move protected health information outside secure, audited workflows. You keep full ownership of your data and your payer contracts.',
        ],
        photo: 'office',
        photoAlt: 'Practice staff working in a HIPAA-compliant medical billing workflow',
      },
    ],
    faqs: [
      { question: 'What do medical billing services include?', answer: 'Full-service medical billing covers eligibility verification, charge entry, coding review, claim submission, payment posting, denial management, A/R follow-up and patient billing. Alpha Medi Assist provides all of these, plus credentialing and payer enrollment.' },
      { question: 'How much do outsourced medical billing services cost?', answer: 'Most billing companies charge a percentage of collections, commonly in the 4% to 10% range depending on specialty, claim volume and scope. Some use per-claim or flat monthly pricing. Alpha Medi Assist provides a fixed quote after a free billing assessment.' },
      { question: 'Will I lose control of my billing if I outsource?', answer: 'No. We work inside your existing EHR or practice-management system, you keep access to every claim and report, and you receive monthly KPI reporting and a review call.' },
      { question: 'How quickly can you start?', answer: 'Most practices are onboarded within a few days after the initial assessment, system access and a signed Business Associate Agreement.' },
      { question: 'Do you work with my EHR?', answer: 'Yes. Our team works in the EHR and billing software you already use, so you do not need to switch systems to outsource billing.' },
      { question: 'What is the difference between medical billing and medical coding?', answer: 'Medical coding turns the clinical documentation into ICD-10-CM, CPT and HCPCS codes. Medical billing uses those codes to create and submit claims, post payments, work denials and follow up on unpaid balances. Alpha Medi Assist provides both.' },
      { question: 'Can you take over billing from another company or clean up old A/R?', answer: 'Yes. We start with an audit of open claims, denials and aging A/R, then work the balances that are still within payer filing and appeal limits, highest value first, while new claims move to a clean daily cycle.' },
      { question: 'What reports will I receive?', answer: 'A monthly report on collections, net collection rate, first-pass acceptance rate, denial rate by reason code and payer, days in A/R and A/R over 90 days, plus a review call.' },
      { question: 'Is outsourcing medical billing worth it for a small practice?', answer: 'Often, yes. A small practice usually relies on one or two people for billing, so vacations, turnover and busy clinic days delay claims and denial follow-up. Outsourcing replaces that fixed payroll with a fee tied to collections and gives you a full team. Compare your current cost to collect with a quote before you decide.' },
      { question: 'How long does it take to switch medical billing companies?', answer: 'Most of the work is setup: signing a Business Associate Agreement, getting access to your EHR, practice-management system and clearinghouse, and mapping your payers. Most practices are onboarded within a few days after the assessment. Plan the cutover date so every claim has a clear owner.' },
      { question: 'Who owns the A/R during the transition?', answer: 'Your practice always owns its accounts receivable. During a switch, agree in writing who works the claims submitted before the cutover date (often the previous company finishes them during a run-out period) and who handles everything after it, so no claim misses a filing or appeal deadline.' },
      { question: 'Is outsourced medical billing HIPAA-compliant?', answer: 'Yes. We sign a HIPAA Business Associate Agreement and follow role-based access and secure data-handling procedures for all protected health information.' },
    ],
    related: [
      { label: 'Revenue cycle management services', path: '/revenue-cycle-management-services' },
      { label: 'Denial management services', path: '/denial-management-services' },
      { label: 'Medical payment posting services', path: '/medical-payment-posting-services' },
      { label: 'Virtual medical receptionist services', path: '/virtual-medical-receptionist-services' },
      { label: 'Denial codes: meanings and fixes', path: '/denial-codes' },
      { label: 'Medical coding services', path: '/medical-coding-services' },
      { label: 'Medical billing by specialty', path: '/medical-billing-specialities' },
      { label: 'How much does medical billing cost?', path: '/blog/how-much-does-medical-billing-cost' },
      { label: 'Corrected claim (frequency code 7) guide', path: '/blog/corrected-claim-frequency-code-7' },
      { label: 'Medical billing for small practices', path: '/medical-billing-for-small-practices' },
    ],
    references: [
      { label: 'HHS: HIPAA Business Associate contract provisions', url: 'https://www.hhs.gov/hipaa/for-professionals/covered-entities/sample-business-associate-agreement-provisions/index.html' },
      { label: 'CMS: Medicare Claims Processing Manual (Pub. 100-04)', url: 'https://www.cms.gov/regulations-and-guidance/guidance/manuals/internet-only-manuals-ioms-items/cms018912' },
    ],
    ctaTitle: 'Find out what your practice is leaving uncollected',
    ctaText: 'Get a free billing assessment: we review your denials and aging A/R and show you exactly where revenue is being lost.',
  },

  // ------------------------------------------------------------------ RCM
  {
    path: '/revenue-cycle-management-services',
    kind: 'service',
    label: 'Revenue Cycle Management Services',
    serviceType: 'Revenue cycle management',
    metaTitle: 'Revenue Cycle Management (RCM) Services | Alpha Medi Assist',
    metaDescription:
      'End-to-end revenue cycle management for physician practices: eligibility, prior auth, coding, claims, denials, A/R and monthly KPI reporting.',
    eyebrow: 'RCM services',
    h1: 'Revenue Cycle Management Services for Physician Practices',
    answer:
      'Revenue cycle management (RCM) is the full financial process of a patient encounter, from scheduling and insurance verification through coding, claims, payments, denials and patient collections. Alpha Medi Assist manages the entire cycle so practices collect more of what they earn, faster.',
    heroBullets: [
      'Front-end: eligibility checks and prior authorizations before the visit',
      'Mid-cycle: coding review and charge capture',
      'Back-end: claims, payment posting, denials and A/R',
      'Analytics: monthly KPI dashboard and root-cause denial reporting',
    ],
    stats: [
      { value: '98%', label: 'Net collection rate target' },
      { value: '~30', label: 'Days in A/R' },
      { value: '92%', label: 'First-pass claim acceptance' },
      { value: '72 hrs', label: 'Claim turnaround' },
    ],
    sections: [
      {
        heading: 'The three stages of the revenue cycle',
        figure: {
          src: '/images/infographics/revenue-cycle-stages.svg',
          mobileSrc: '/images/infographics/revenue-cycle-stages-mobile.svg',
          alt: 'The revenue cycle in 3 stages: front end (scheduling, registration, eligibility, prior authorization), mid cycle (documentation, charge capture, medical coding, claim scrubbing) and back end (payment posting, denial management, A/R follow-up, patient statements)',
          width: 1200,
          height: 580,
        },
        table: {
          head: ['Stage', 'What happens', 'What we handle'],
          rows: [
            ['Front end', 'Scheduling, registration, eligibility, prior authorization', 'Benefits verification, [prior authorization](/blog/what-is-authorization-in-medical-billing) tracking, demographic accuracy'],
            ['Mid cycle', 'Documentation, coding, charge capture', '[Medical coding](/medical-coding-services) review (ICD-10-CM, CPT, HCPCS), modifier checks, charge reconciliation'],
            ['Back end', 'Claims, payments, denials, patient balances', 'Claim scrubbing and submission, [payment posting](/medical-payment-posting-services), [appeals](/denial-management-services), A/R follow-up, statements'],
          ],
        },
      },
      {
        heading: 'Why denials start at the front desk',
        photo: 'call',
        photoAlt: 'Billing specialist verifying patient insurance eligibility by phone before the visit',
        paragraphs: [
          'A large share of [claim denials](/denial-management-services) trace back to registration and eligibility errors (wrong member ID, inactive coverage, missing authorization) rather than to coding. That is why our RCM service starts before the visit: verifying coverage and authorizations up front prevents the denials that are hardest to recover later.',
        ],
      },
      {
        heading: 'Revenue cycle KPIs we track and report',
        bullets: [
          'Net collection rate: the share of collectible revenue actually collected',
          'Days in A/R: the average time from service to payment',
          'First-pass resolution rate: claims paid on first submission',
          'Denial rate by payer and by reason code ([CARC and RARC denial codes](/denial-codes))',
          'A/R over 90 days as a percentage of total A/R',
          'Charge lag: days from date of service to claim submission',
        ],
      },
      {
        heading: 'The revenue cycle, step by step',
        steps: [
          { title: 'Scheduling and registration', text: 'Patient demographics and insurance details are captured correctly the first time, because a wrong member ID or date of birth rejects the claim weeks later.' },
          { title: 'Eligibility and benefits verification', text: 'Coverage, copays, deductibles and plan limits are confirmed before the visit, so the practice knows what the patient owes and which payer to bill.' },
          { title: 'Prior authorization', text: 'Services that need payer approval (imaging, procedures, some drugs and therapies) are authorized and the number is tracked against the claim. See [how prior authorization works](/blog/what-is-authorization-in-medical-billing).' },
          { title: 'Charge capture and coding', text: 'Every billable service is captured from the encounter and [coded](/medical-coding-services) with ICD-10-CM, CPT and HCPCS codes and the right modifiers, supported by the documentation.' },
          { title: 'Claim scrubbing and submission', text: 'Claims are checked against payer rules and NCCI edits before they go out, then submitted electronically (837P) within 72 hours of receiving charges.' },
          { title: 'Rejections and payment posting', text: 'Clearinghouse rejections are fixed daily. Payments from ERAs and EOBs are [posted line by line](/medical-payment-posting-services), and underpayments are flagged against the contracted rate.' },
          { title: 'Denial management and A/R follow-up', text: 'Every denial is [worked by reason code](/denial-codes) (CARC and RARC), corrected or appealed, and every unpaid claim is followed up before it nears the payer\'s [timely filing limit](/blog/timely-filing-limits-in-medical-billing).' },
          { title: 'Patient statements and reporting', text: 'Patient balances are billed clearly, and a monthly report shows collections, denials and A/R so the causes of lost revenue are fixed upstream.' },
        ],
      },
      {
        heading: 'How to calculate the key RCM metrics',
        paragraphs: [
          'You can measure your own revenue cycle with data from your practice management system. These are the formulas we use in client reporting:',
        ],
        table: {
          head: ['Metric', 'How to calculate it', 'What it tells you'],
          rows: [
            ['Net collection rate', 'Payments received / (charges - contractual adjustments) x 100', 'How much of the money you are contractually owed you actually collect'],
            ['Days in A/R', 'Total A/R / average daily charges (charges for the last 90 days / 90)', 'How long, on average, it takes to get paid'],
            ['First-pass (clean claim) rate', 'Claims accepted on first submission / claims submitted x 100', 'How often claims go through without rework'],
            ['Denial rate', 'Claims denied / claims submitted x 100, tracked by payer and reason code', 'Where revenue is being blocked, and why'],
            ['A/R over 90 days', 'A/R older than 90 days / total A/R x 100', 'How much revenue is at risk of never being collected'],
            ['Charge lag', 'Average days from date of service to claim submission', 'Whether delays start inside the practice'],
          ],
        },
      },
      {
        heading: 'In-house billing vs. outsourced RCM',
        paragraphs: [
          'If you only need claims and follow-up, our [medical billing services](/medical-billing-services) cover that part of the cycle. For a full cost comparison, read [in-house vs. outsourced medical billing](/blog/in-house-vs-outsourced-medical-billing).',
        ],
        table: {
          head: ['Factor', 'In-house team', 'Outsourced RCM with Alpha Medi Assist'],
          rows: [
            ['Cost structure', 'Salaries, benefits, software, clearinghouse fees and training, paid whether claims are collected or not', 'A fee tied to collections, quoted after a free review'],
            ['Coverage', 'Work stops during vacations, sick days and turnover', 'A team covers every function, every working day'],
            ['Expertise', 'Depends on one or two people', 'Certified coders, denial specialists and A/R follow-up staff'],
            ['Denials', 'Often worked only when time allows', 'Worked by reason code, with root-cause fixes'],
            ['Reporting', 'Varies; often limited to aging reports', 'Monthly KPI report and review call'],
            ['Systems', 'Your EHR and practice management system', 'The same systems; no software change needed'],
          ],
        },
      },
      {
        heading: 'Common revenue cycle problems we fix',
        bullets: [
          'Eligibility and registration denials ([CO-27](/denial-codes/co-27), CO-31, [CO-109](/denial-codes/co-109)) caused by front-desk data errors',
          'Missing prior authorizations ([CO-197](/denial-codes/co-197), CO-15) for imaging, procedures and specialty drugs',
          'Bundling and modifier denials ([CO-97](/denial-codes/co-97), [CO-4](/denial-codes/co-4)) from coding gaps',
          'Missing information denials ([CO-16](/denial-codes/co-16)) from incomplete claims',
          'Timely filing denials ([CO-29](/denial-codes/co-29)) from rejections that were never corrected',
          'Underpayments that nobody compares against the payer contract',
          'Aging A/R over 90 days that no one has time to work',
        ],
      },
      {
        heading: 'How onboarding works',
        steps: [
          { title: 'Free assessment', text: 'We review a sample of your claims, denials and aging A/R and show where revenue is being lost.' },
          { title: 'Agreement and access', text: 'We agree on scope and pricing, sign a HIPAA Business Associate Agreement and get secure, role-based access to your systems.' },
          { title: 'Setup', text: 'We map your payers, fee schedules and workflows, and agree on how charges, documents and questions flow between your team and ours.' },
          { title: 'Go-live and cleanup', text: 'New claims start going out on our process, while we work your existing denials and aging A/R in parallel.' },
          { title: 'Monthly review', text: 'Each month you get a KPI report and a review call covering collections, denials and next steps.' },
        ],
      },
      {
        heading: 'Who our RCM services are for',
        photo: 'team',
        photoAlt: 'Revenue cycle management team reviewing a physician practice billing report',
        paragraphs: [
          'Independent physician practices, multi-provider groups, [behavioral health practices](/specialties/mental-health-counseling), ambulatory surgery and specialty clinics, and nurse-practitioner-led practices across the United States. Small offices can start with our [medical billing for small practices](/medical-billing-for-small-practices). Whether you need complete revenue cycle outsourcing or support for one part of the cycle, such as denials or aging A/R, we scope the engagement to your gaps.',
        ],
      },
    ],
    faqs: [
      { question: 'What is revenue cycle management in healthcare?', answer: 'Revenue cycle management is the process of tracking a patient encounter from scheduling and insurance verification through coding, claim submission, payment posting, denial management and patient collections, until the account balance is zero.' },
      { question: 'What is the difference between medical billing and RCM?', answer: 'Medical billing is one part of RCM: preparing, submitting and following up on claims. RCM also covers the front end (eligibility and prior authorization), coding and charge capture, and analytics across the whole cycle.' },
      { question: 'What is a good net collection rate?', answer: 'A net collection rate of 95% or higher is widely considered a healthy benchmark for physician practices. Alpha Medi Assist works to a 98% net collection rate target and reports each client\'s actual rate in the monthly KPI report.' },
      { question: 'Can you take over only our denials or old A/R?', answer: 'Yes. We offer full RCM outsourcing or targeted projects such as denial management or cleanup of aging A/R over 90 days.' },
      { question: 'How do you report performance?', answer: 'Clients receive a monthly report covering collections, net collection rate, days in A/R, first-pass rate and denials by reason code, plus a review call.' },
      { question: 'What are the steps of the revenue cycle?', answer: 'The main steps are scheduling and registration, eligibility and benefits verification, prior authorization, charge capture and coding, claim submission, payment posting, denial management and A/R follow-up, and patient statements, with reporting across the whole cycle.' },
      { question: 'How do you calculate days in A/R?', answer: 'Divide total accounts receivable by your average daily charges. Average daily charges are usually your gross charges for the last 90 days divided by 90. The result is the average number of days it takes to collect payment.' },
      { question: 'How do you calculate the net collection rate?', answer: 'Divide the payments you received by your charges minus contractual adjustments, then multiply by 100. It shows how much of the money you are contractually owed you actually collect.' },
      { question: 'How much does outsourced revenue cycle management cost?', answer: 'Most RCM companies charge a percentage of net collections, commonly 4% to 10% depending on specialty, volume, payer mix and scope. Alpha Medi Assist quotes a fixed rate after a free review of your claims.' },
      { question: 'How long does RCM onboarding take?', answer: 'Most practices are onboarded within a few days after the assessment, system access and a signed Business Associate Agreement. Cleanup of existing denials and old A/R runs in parallel with new claims.' },
    ],
    related: [
      { label: 'Outsourced medical billing services', path: '/medical-billing-services' },
      { label: 'Denial management services', path: '/denial-management-services' },
      { label: 'Payment posting services', path: '/medical-payment-posting-services' },
      { label: 'Denial codes: CO-16, CO-97, CO-45, PR-1 and more', path: '/denial-codes' },
      { label: 'Top 10 reasons for claim denials', path: '/blog/top-10-reasons-for-medical-claim-denials-and-how-to-fix-them' },
      { label: 'Medical credentialing services', path: '/medical-credentialing-service' },
    ],
    references: [
      { label: 'X12: Claim Adjustment Reason Codes (CARC)', url: 'https://x12.org/codes/claim-adjustment-reason-codes' },
      { label: 'CMS: National Correct Coding Initiative (NCCI) edits', url: 'https://www.cms.gov/medicare/coding-billing/national-correct-coding-initiative-ncci-edits' },
    ],
    ctaTitle: 'See where your revenue cycle is leaking',
    ctaText: 'Book a free RCM assessment and get a KPI snapshot of your practice: denials, A/R aging and collection rate.',
  },

  // ------------------------------------------------------------ small practices
  {
    path: '/medical-billing-for-small-practices',
    kind: 'service',
    label: 'Medical Billing for Small Practices',
    serviceType: 'Medical billing for small practices',
    metaTitle: 'Medical Billing Services for Small Practices | Alpha Medi Assist',
    metaDescription:
      'Outsourced medical billing for solo physicians and small group practices. No billing staff to hire, faster payments, fewer denials. Free assessment.',
    eyebrow: 'Solo & small group practices',
    h1: 'Medical Billing Services for Small and Solo Practices',
    answer:
      'For a small practice, outsourcing medical billing usually costs less than employing a full-time biller, and it removes the risk of one person being the only one who knows how billing works. Alpha Medi Assist gives solo and small group practices a full billing team for a fee tied to collections.',
    heroBullets: [
      'No biller to hire, train or cover during vacations and turnover',
      'Fees tied to what we collect, not fixed payroll',
      'Works in your current EHR; no software change needed',
      'A dedicated account contact who knows your practice',
    ],
    stats: coreStats,
    sections: [
      {
        heading: 'The real cost of in-house billing in a small practice',
        paragraphs: [
          'A single in-house biller costs far more than a salary: benefits, payroll taxes, training, billing software, clearinghouse fees and the revenue lost whenever that person is out or leaves. In a small office, billing often falls to front-desk staff who also answer phones and check patients in, so denials and A/R follow-up are the first tasks to slip. For a full side-by-side comparison, see [in-house vs. outsourced medical billing](/blog/in-house-vs-outsourced-medical-billing).',
        ],
      },
      {
        heading: 'What small practices get with Alpha Medi Assist',
        bullets: [
          'Eligibility verification so claims are not denied for coverage issues',
          '[Coding review](/medical-coding-services) by certified coders, including E/M level checks',
          'Same-week claim submission and daily rejection fixes, as part of our [medical billing services](/medical-billing-services)',
          '[Denial management](/denial-management-services) and A/R follow-up on every unpaid claim',
          'Patient statements and answers to patient billing questions',
          'Simple monthly reporting you can read in five minutes',
        ],
      },
      {
        heading: 'Work out your own cost to collect',
        paragraphs: [
          'The fairest way to compare in-house billing with outsourcing is your cost to collect: everything billing costs you in a year, divided by what you collect. Add up these lines for the last 12 months:',
        ],
        figure: {
          src: '/images/infographics/cost-to-collect.svg',
          mobileSrc: '/images/infographics/cost-to-collect-mobile.svg',
          alt: 'How to work out your cost to collect: add up 12 months of billing staff, benefits and taxes, software and clearinghouse, training, turnover and gaps, and lost revenue, then divide by total collections for the same 12 months and multiply by 100',
          width: 1200,
          height: 520,
        },
        table: {
          head: ['Cost line', 'What to include'],
          rows: [
            ['Billing staff', 'Salary or wages for every person who spends time on billing, including part of a front-desk or manager role'],
            ['Benefits and payroll taxes', 'Health insurance, retirement, paid time off and the employer share of payroll taxes'],
            ['Software and clearinghouse', 'Billing or practice management fees, clearinghouse transaction fees, eligibility tools, statement printing and postage'],
            ['Training', 'Coding updates, payer webinars and credential renewals'],
            ['Turnover and gaps', 'Recruiting and onboarding a replacement, and claims left unworked during absences'],
            ['Lost revenue', 'Denials never appealed, claims past [timely filing](/blog/timely-filing-limits-in-medical-billing) and underpayments nobody caught'],
          ],
        },
      },
      {
        heading: 'How we work with a small practice',
        steps: [
          { title: 'Free billing review', text: 'We look at your claim volume, payer mix, denials and aging A/R, then send a fixed quote.' },
          { title: 'Paperwork and access', text: 'We sign a HIPAA Business Associate Agreement and get secure access to your existing EHR and practice management system.' },
          { title: 'Daily billing', text: 'You send charges as you do today. We code, scrub and submit claims, fix rejections and post payments.' },
          { title: 'Follow-up', text: 'Every denial and unpaid claim is worked until it is paid, appealed or correctly closed.' },
          { title: 'Monthly check-in', text: 'A short report and call show what was billed, collected and denied, and what we are fixing.' },
        ],
      },
      {
        heading: 'What to look for in a billing company',
        bullets: [
          'A signed HIPAA Business Associate Agreement before any patient data is shared',
          'Clear pricing: what the percentage applies to, and what is included or extra (see [how much medical billing costs](/blog/how-much-does-medical-billing-cost))',
          'Experience with [your specialty](/medical-billing-specialities) and your main payers',
          'Certified coders, not only claim entry staff',
          'Denial work by [reason code](/denial-codes), not just resubmission',
          'Reports you can understand, with net collection rate, days in A/R and denial rate',
          'You keep ownership of your data and your practice management system',
        ],
      },
      {
        heading: 'Billing support for small practices in every specialty',
        photo: 'team',
        photoAlt: 'Medical billing team supporting a small physician practice',
        paragraphs: [
          'Solo physicians, nurse practitioners and small groups each have their own codes, payers and denial patterns. We bill for small practices in [internal medicine](/specialties/internal-medicine), [mental health and therapy](/specialties/mental-health-counseling), [pediatrics](/specialties/pediatrics), [dermatology](/specialties/dermatology), [orthopedics](/specialties/orthopedics) and many other fields; see [medical billing by specialty](/medical-billing-specialities).',
          'If you are adding a provider, our [credentialing team](/medical-credentialing-service) enrolls them with your payers so their first claims are not denied, and if you want help beyond claims, our [revenue cycle management services](/revenue-cycle-management-services) cover the full cycle.',
        ],
      },
      {
        heading: 'Signs your practice should outsource billing',
        bullets: [
          '[Days in A/R](/revenue-cycle-management-services) are creeping above 40 to 50 days',
          'Denied claims are piling up without appeals',
          'Your billing knowledge sits with one employee',
          'You are adding a provider and need [credentialing](/medical-credentialing-service) and billing to scale',
          'Physicians are spending evenings on billing questions',
        ],
      },
    ],
    faqs: [
      { question: 'Is outsourcing medical billing worth it for a small practice?', answer: 'Usually yes. Outsourcing replaces the fixed cost of a biller (salary, benefits, software and training) with a fee based on collections, and adds specialist coding, denial and A/R expertise that a single employee rarely covers.' },
      { question: 'How much does medical billing cost for a small practice?', answer: 'Percentage-of-collections pricing is most common for small practices, typically in the 4% to 10% range depending on specialty, volume and scope. We give a fixed quote after reviewing your claim volume and payer mix.' },
      { question: 'Do you work with solo physicians and nurse practitioners?', answer: 'Yes. We support solo physicians, nurse-practitioner-led practices and small multi-provider groups across 90+ specialties.' },
      { question: 'Do I need to change my EHR?', answer: 'No. We work inside the EHR and practice-management system you already use.' },
      { question: 'When should a small practice outsource medical billing?', answer: 'Common signs are rising days in A/R, denials piling up without appeals, billing knowledge sitting with one employee, plans to add a provider, or physicians spending evenings on billing questions.' },
      { question: 'What does a billing company need from my practice?', answer: 'Access to your EHR or practice management system, your payer list and contracts or fee schedules, a signed Business Associate Agreement, and a simple way to send charges and documents each day.' },
      { question: 'Will I still own my billing data?', answer: 'Yes. Claims, payments and patient records stay in your own systems. We work inside them with role-based access.' },
    ],
    related: [
      { label: 'Outsourced medical billing services', path: '/medical-billing-services' },
      { label: 'How much does medical billing cost?', path: '/blog/how-much-does-medical-billing-cost' },
      { label: 'Nurse practitioner billing', path: '/specialties/nurse-practitioner' },
      { label: 'Virtual medical assistant services', path: '/virtual-medical-assistant-services' },
      { label: 'Medical credentialing services', path: '/medical-credentialing-service' },
    ],
    ctaTitle: 'Get a billing quote for your practice',
    ctaText: 'Tell us your specialty and monthly claim volume. We will review your current billing for free and send a clear, fixed quote.',
  },

  // ------------------------------------------------------------ Florida
  {
    path: '/medical-billing-services-florida',
    kind: 'location',
    label: 'Medical Billing Services in Florida',
    serviceType: 'Medical billing',
    areaServed: 'Florida',
    metaTitle: 'Florida Medical Billing Company | St. Petersburg & Tampa',
    metaDescription:
      'Florida medical billing company with an office in St. Petersburg. Billing, coding, credentialing and RCM for practices in Tampa Bay, Orlando and Miami.',
    eyebrow: 'Florida medical billing',
    h1: 'Medical Billing Services in Florida',
    answer:
      'Alpha Medi Assist is a medical billing company with an office in St. Petersburg, Florida. We handle billing, coding, credentialing and revenue cycle management for practices across Tampa Bay and statewide, with billers who work with Florida Medicare, Florida Medicaid managed care plans and major commercial payers every day.',
    heroBullets: [
      'Office in St. Petersburg, serving Tampa Bay and all of Florida',
      'Experience with Florida Medicare, Medicaid SMMC plans and commercial payers',
      'Credentialing and payer enrollment for new Florida providers',
      'HIPAA-compliant team working from our St. Petersburg office, connected securely to your EHR',
    ],
    stats: coreStats,
    sections: [
      {
        heading: 'Florida payer landscape: what your billing team must know',
        figure: {
          src: '/images/infographics/florida-claim-streams.svg',
          mobileSrc: '/images/infographics/florida-claim-streams-mobile.svg',
          alt: 'Florida medical billing has 4 claim streams: traditional Medicare through First Coast Service Options (Jurisdiction N), Medicare Advantage plans with their own prior authorization rules, Florida Medicaid through Statewide Medicaid Managed Care plans, and commercial payers with prompt-pay deadlines under Section 627.6131, Florida Statutes',
          width: 1200,
          height: 476,
        },
        paragraphs: [
          'Florida billing has its own complexity. Medicare Part B claims for Florida are processed by First Coast Service Options (Jurisdiction N), Florida Medicaid is delivered largely through Statewide Medicaid Managed Care (SMMC) health plans, and the state has a large Medicare Advantage population, so a single practice often bills traditional Medicare, several Medicare Advantage plans and multiple Medicaid managed care plans, each with its own [prior authorization](/blog/what-is-authorization-in-medical-billing) and [timely filing](/blog/timely-filing-limits-in-medical-billing) rules.',
          'Florida\'s prompt-pay law (Section 627.6131, Florida Statutes) sets deadlines for insurers to pay, deny or contest clean claims. We track those timelines per payer so late or underpaid claims are followed up and escalated on time, as part of our [revenue cycle management services](/revenue-cycle-management-services).',
        ],
      },
      {
        heading: 'Areas we serve in Florida',
        photo: 'office',
        photoAlt: 'Florida physician practice front office working with an outsourced medical billing team',
        paragraphs: [
          'From our St. Petersburg office we support practices throughout Tampa Bay, including St. Petersburg, Tampa, Clearwater, Largo, Brandon, Sarasota and Bradenton, as well as Orlando, Jacksonville, Miami, Fort Lauderdale and practices statewide.',
        ],
      },
      {
        heading: 'Florida medical billing services',
        bullets: [
          'Full-service [medical billing](/medical-billing-services) and A/R follow-up',
          '[Medical coding](/medical-coding-services) review (ICD-10-CM, CPT, HCPCS)',
          'Medicare and Medicaid managed care billing',
          '[Denial management](/denial-management-services) and appeals',
          '[Provider credentialing](/medical-credentialing-service) and Florida Medicaid / commercial payer enrollment',
          '[Virtual medical assistants](/virtual-medical-assistant-services) and [receptionists](/virtual-medical-receptionist-services) for Florida practices',
        ],
      },
      {
        heading: 'Specialties we support in Florida',
        photo: 'team',
        photoAlt: 'Medical billing team supporting Florida practices across specialties',
        paragraphs: [
          'Florida clients include [internal medicine](/specialties/internal-medicine), [cardiology](/specialties/cardiology), [orthopedics](/specialties/orthopedics), [pain management](/specialties/pain-management), [dermatology](/specialties/dermatology), [psychiatry](/specialties/psychiatry) and [mental health](/specialties/mental-health-counseling), [urology](/specialties/urology), [OB/GYN](/specialties/gynecology-obstetrics), [pediatrics](/specialties/pediatrics) and [nurse-practitioner-led practices](/specialties/nurse-practitioner). See [all specialties we bill for](/medical-billing-specialities).',
        ],
      },
    ],
    faqs: [
      { question: 'Do you have a medical billing office in Florida?', answer: 'Yes. Alpha Medi Assist has an office at 7901 4th St N, Ste 23684, St. Petersburg, FL 33702, and serves practices throughout Tampa Bay and the rest of Florida.' },
      { question: 'Who processes Medicare claims in Florida?', answer: 'Medicare Part A and Part B claims for Florida are processed by First Coast Service Options, the Medicare Administrative Contractor for Jurisdiction N.' },
      { question: 'Can you bill Florida Medicaid managed care plans?', answer: 'Yes. We bill Florida Medicaid, which is delivered largely through Statewide Medicaid Managed Care (SMMC) plans, and handle enrollment with those plans for new providers.' },
      { question: 'Do you only work with practices in Tampa Bay?', answer: 'No. Our team works from our office in St. Petersburg and connects securely to your EHR, so we serve practices anywhere in Florida, including Orlando, Jacksonville, Miami and Fort Lauderdale.' },
      { question: 'Can you credential new providers in Florida?', answer: 'Yes. We handle CAQH profiles, Medicare enrollment through PECOS, Florida Medicaid enrollment and commercial payer credentialing for new providers and locations.' },
    ],
    related: [
      { label: 'Outsourced medical billing services', path: '/medical-billing-services' },
      { label: 'Medical credentialing services', path: '/medical-credentialing-service' },
      { label: 'Revenue cycle management services', path: '/revenue-cycle-management-services' },
      { label: 'Medical billing in Virginia', path: '/medical-billing-services-virginia' },
      { label: 'Contact our St. Petersburg office', path: '/contact' },
    ],
    references: [
      { label: 'Florida Statutes §627.6131: Payment of claims', url: 'https://www.flsenate.gov/Laws/Statutes/2024/627.6131' },
      { label: 'First Coast Service Options: Medicare Jurisdiction N', url: 'https://medicare.fcso.com/' },
      { label: 'Florida Agency for Health Care Administration (AHCA), which runs Florida Medicaid', url: 'https://ahca.myflorida.com/' },
    ],
    ctaTitle: 'Talk to a Florida medical billing specialist',
    ctaText: 'Get a free assessment of your claims, denials and A/R from our St. Petersburg team.',
  },

  // ------------------------------------------------------------ Virginia
  {
    path: '/medical-billing-services-virginia',
    kind: 'location',
    label: 'Medical Billing Services in Virginia',
    serviceType: 'Medical billing',
    areaServed: 'Virginia',
    metaTitle: 'Virginia Medical Billing Company | Fredericksburg Area',
    metaDescription:
      'Virginia medical billing company in Spotsylvania. Billing, coding, credentialing and RCM for practices in Fredericksburg, Richmond and Northern Virginia.',
    eyebrow: 'Virginia medical billing',
    h1: 'Medical Billing Services in Virginia',
    answer:
      'Alpha Medi Assist is a medical billing company based in Spotsylvania, Virginia. We provide billing, coding, credentialing and revenue cycle management for practices in Fredericksburg, Richmond, Northern Virginia and across the state, with billers experienced in Virginia Medicare, Medicaid (Cardinal Care) and commercial payers.',
    heroBullets: [
      'Office in Spotsylvania, serving Fredericksburg and all of Virginia',
      'Experience with Virginia Medicare, Cardinal Care Medicaid plans and commercial payers',
      'Credentialing and enrollment for new Virginia providers',
      'HIPAA-compliant team that works in your existing EHR',
    ],
    stats: coreStats,
    sections: [
      {
        heading: 'Virginia payer landscape',
        figure: {
          src: '/images/infographics/virginia-claim-streams.svg',
          mobileSrc: '/images/infographics/virginia-claim-streams-mobile.svg',
          alt: 'Virginia medical billing has 3 claim streams: Medicare Part B claims processed by Palmetto GBA for Jurisdiction M, Virginia Medicaid (Cardinal Care, administered by DMAS) with most members in managed care plans, and commercial payers, each with its own enrollment, prior authorization and timely filing rules',
          width: 1200,
          height: 476,
        },
        paragraphs: [
          'Medicare Part B claims for Virginia are processed by Palmetto GBA as the Medicare Administrative Contractor for Jurisdiction M. Virginia Medicaid operates as Cardinal Care, administered by the Department of Medical Assistance Services (DMAS), with most members enrolled in managed care plans. Commercial volume is concentrated among a handful of large regional and national carriers.',
          'Each of these payers has its own [enrollment process](/medical-credentialing-service), [prior-authorization rules](/blog/what-is-authorization-in-medical-billing) and [timely-filing limits](/blog/timely-filing-limits-in-medical-billing). Our Virginia team tracks them per payer so claims go out clean and follow-up happens before deadlines.',
        ],
      },
      {
        heading: 'Areas we serve in Virginia',
        paragraphs: [
          'From Spotsylvania we support practices in Fredericksburg, Stafford, Spotsylvania, Culpeper and Caroline County, as well as Richmond, Northern Virginia (Fairfax, Arlington, Alexandria, Loudoun), Charlottesville, Hampton Roads and practices statewide.',
        ],
      },
      {
        heading: 'Virginia medical billing services',
        bullets: [
          'Full-service [medical billing](/medical-billing-services) and A/R follow-up',
          '[Medical coding](/medical-coding-services) review (ICD-10-CM, CPT, HCPCS)',
          'Medicare and Cardinal Care Medicaid billing',
          '[Denial management](/denial-management-services) and appeals',
          '[Provider credentialing](/medical-credentialing-service) and payer enrollment',
          '[Virtual medical assistants](/virtual-medical-assistant-services) and [receptionists](/virtual-medical-receptionist-services)',
        ],
      },
      {
        heading: 'Specialties we bill for in Virginia',
        photo: 'team',
        photoAlt: 'Medical billing team supporting Virginia physician practices across specialties',
        paragraphs: [
          'We bill for Virginia practices in [internal medicine](/specialties/internal-medicine), [cardiology](/specialties/cardiology), [orthopedics](/specialties/orthopedics), [pain management](/specialties/pain-management), [dermatology](/specialties/dermatology), [psychiatry](/specialties/psychiatry), [mental health and therapy](/specialties/mental-health-counseling), [pediatrics](/specialties/pediatrics) and many other fields; see [medical billing by specialty](/medical-billing-specialities).',
          'Smaller offices can start with our [medical billing for small practices](/medical-billing-for-small-practices), and practices that want the full cycle handled, from eligibility to A/R, can use our [revenue cycle management services](/revenue-cycle-management-services).',
        ],
      },
    ],
    faqs: [
      { question: 'Where is your Virginia office?', answer: 'Alpha Medi Assist is located at 7313 Cloverhill Road, Spotsylvania, VA 22551, near Fredericksburg, and serves practices throughout Virginia.' },
      { question: 'Who processes Medicare claims in Virginia?', answer: 'Medicare Part B claims for Virginia are processed by Palmetto GBA, the Medicare Administrative Contractor for Jurisdiction M.' },
      { question: 'Do you bill Virginia Medicaid?', answer: 'Yes. We bill Virginia Medicaid (Cardinal Care) and its managed care plans and handle provider enrollment with DMAS and the plans.' },
      { question: 'Do you serve practices outside Fredericksburg?', answer: 'Yes. Our team works from our office in Spotsylvania and connects securely to your EHR, serving practices in Richmond, Northern Virginia, Charlottesville, Hampton Roads and across Virginia.' },
    ],
    related: [
      { label: 'Outsourced medical billing services', path: '/medical-billing-services' },
      { label: 'Medical credentialing services', path: '/medical-credentialing-service' },
      { label: 'Medical billing for small practices', path: '/medical-billing-for-small-practices' },
      { label: 'Medical billing in Florida', path: '/medical-billing-services-florida' },
      { label: 'Contact our Virginia office', path: '/contact' },
    ],
    references: [
      { label: 'Palmetto GBA: Medicare Jurisdiction M Part B', url: 'https://www.palmettogba.com/jmb' },
      { label: 'Virginia DMAS: Cardinal Care', url: 'https://www.dmas.virginia.gov/' },
    ],
    ctaTitle: 'Talk to a Virginia medical billing specialist',
    ctaText: 'Get a free assessment of your claims, denials and A/R from our Spotsylvania team.',
  },
  // ------------------------------------------------------------ denials
  {
    path: '/denial-management-services',
    kind: 'service',
    label: 'Denial Management Services',
    serviceType: 'Medical claim denial management',
    metaTitle: 'Denial Management Services | Alpha Medi Assist',
    metaDescription:
      'Outsourced denial management: root-cause analysis by CARC/RARC code, corrected claims, appeals and prevention. Free denial assessment.',
    eyebrow: 'Denial management company',
    h1: 'Denial Management Services That Recover Denied Claims and Prevent the Next Ones',
    answer:
      'Denial management is the process of finding out why a payer denied a claim, correcting or appealing it before the deadline, and fixing the upstream cause so it does not repeat. Alpha Medi Assist works every denial by reason code, files corrected claims and appeals, and reports the trends back to your practice.',
    heroBullets: [
      'Every denial categorized by CARC/RARC reason code and payer',
      'Corrected claims and written appeals filed within payer deadlines',
      'Front-end fixes for eligibility, authorization and coding errors',
      'Monthly denial-trend report you can act on',
    ],
    stats: coreStats,
    sections: [
      {
        heading: 'What our denial management service covers',
        paragraphs: [
          'A denied claim is not lost revenue yet. It becomes lost revenue when nobody works it before the payer filing or appeal limit. Our team takes ownership of the whole denial workflow, from the remittance to the final payment.',
        ],
        bullets: [
          'Daily review of ERAs/EOBs to catch denials the day they post',
          'Root-cause coding of each denial (eligibility, authorization, coding, documentation, timely filing, coordination of benefits)',
          'Corrected and replacement claims for fixable errors',
          'Written appeals with supporting documentation for medical-necessity and bundling denials',
          'Payer follow-up by phone and portal until the claim is paid or closed',
          'Write-off review: no balance is adjusted off without a documented reason',
          'Prevention: feedback to front desk, coders and providers on repeat denial causes',
          'Monthly reporting on denial rate, top reasons, recovered dollars and open appeals',
        ],
      },
      {
        heading: 'Our denial management process',
        steps: [
          { title: 'Denial audit', text: 'We pull your last months of remittances and aging A/R and group open denials by reason, payer and dollar value.' },
          { title: 'Prioritize', text: 'High-value denials and those closest to their filing or appeal deadline are worked first.' },
          { title: 'Correct or appeal', text: 'Fixable errors go back as corrected claims; medical-necessity and policy denials get a written appeal with records.' },
          { title: 'Follow up', text: 'We track every reopened claim with the payer until it is paid, and escalate to the next appeal level when needed.' },
          { title: 'Prevent', text: 'Repeat causes are fixed at the source: eligibility checks, prior authorization, coding edits and documentation, as part of our [revenue cycle management services](/revenue-cycle-management-services).' },
        ],
      },
      {
        heading: 'Common denial reason codes we work',
        paragraphs: [
          'Remittance advice uses standard Claim Adjustment Reason Codes (CARC) from X12, often paired with a Remittance Advice Remark Code (RARC) that explains the problem in more detail. These are some of the codes practices see most often and how we handle them.',
          'Step-by-step fixes: [CO-16 denial code](/denial-codes/co-16), [CO-97 denial code](/denial-codes/co-97), [CO-45 denial code](/denial-codes/co-45) and [PR-1 denial code](/denial-codes/pr-1), or browse [all denial codes and their meanings](/denial-codes).',
        ],
        table: {
          head: ['Code', 'What it means', 'How we resolve it'],
          rows: [
            ['[CO-16](/denial-codes/co-16)', 'Claim lacks information or has submission/billing errors', 'Read the paired RARC, fix the missing data and resubmit'],
            ['[CO-197](/denial-codes/co-197)', 'Precertification/authorization/notification absent', 'Check for a retro-authorization option, appeal with records, and tighten the auth workflow'],
            ['[CO-50](/denial-codes/co-50)', 'Not deemed a medical necessity by the payer', 'Appeal with clinical notes and the payer policy criteria'],
            ['[CO-11](/denial-codes/co-11)', 'Diagnosis is inconsistent with the procedure', 'Coding review and corrected claim with the supported diagnosis'],
            ['[CO-4](/denial-codes/co-4)', 'Procedure code inconsistent with the modifier, or modifier missing', 'Correct the modifier (e.g. 25, 59/X{EPSU}, 26/TC) and resubmit'],
            ['[CO-22](/denial-codes/co-22)', 'May be covered by another payer (coordination of benefits)', 'Confirm primary coverage with the patient and bill the correct payer'],
            ['[CO-27](/denial-codes/co-27)', 'Expenses incurred after coverage terminated', 'Re-verify eligibility, find current coverage or move to patient responsibility'],
            ['[CO-29](/denial-codes/co-29)', 'Time limit for filing has expired', 'Appeal only with proof of timely filing; fix the submission lag that caused it'],
            ['[CO-97](/denial-codes/co-97)', 'Service is bundled into another service already paid', 'Check NCCI edits; add a supported modifier (59 or X{EPSU}) or appeal if the service was separate'],
            ['[CO-45](/denial-codes/co-45)', 'Charge exceeds the fee schedule or contracted amount', 'Usually a contractual write-off; check the payment against your contract and dispute underpayments'],
          ],
        },
      },
      {
        heading: 'Additional denial, patient-responsibility and audit codes we handle',
        paragraphs: [
          'Alongside the top 10 codes above, our denial team works every remaining CARC and patient-responsibility adjustment across your remittances, using [corrected claims (frequency code 7)](/blog/corrected-claim-frequency-code-7) or formal appeals as appropriate:',
        ],
        bullets: [
          'Duplicate, payer-mismatch and authorization/unit denials: [CO-18 duplicate claim](/denial-codes/co-18), [CO-109 wrong payer or contractor](/denial-codes/co-109) and [CO-151 units or MUE exceeded](/denial-codes/co-151)',
          'Benefit limits, exclusions and non-covered services: [CO-96 non-covered charges](/denial-codes/co-96), [CO-119 benefit maximum reached](/denial-codes/co-119), [CO-167 diagnosis not covered](/denial-codes/co-167), [CO-204 not covered under benefit plan](/denial-codes/co-204) and [CO-24 capitation](/denial-codes/co-24)',
          'Review organization, records and reduction codes: [CO-216 review organization findings](/denial-codes/co-216), [CO-252 missing attachment or records](/denial-codes/co-252), [CO-59 multiple procedure reduction](/denial-codes/co-59) and [CO-253 Medicare sequestration](/denial-codes/co-253)',
          'Coverage rules, add-on codes and provider enrollment: [CO-272 coverage guidelines not met](/denial-codes/co-272), [CO-107 related or qualifying service missing](/denial-codes/co-107) and [CO-299 billing provider not eligible](/denial-codes/co-299)',
          'Bundling, NCCI edits, records requests and patient identification: [CO-234 procedure not paid separately](/denial-codes/co-234), [CO-236 NCCI procedure or modifier combination](/denial-codes/co-236), [CO-226 requested information not provided](/denial-codes/co-226) and [PR-31 patient cannot be identified](/denial-codes/pr-31)',
          'Level of service, networks, contracts and general denials: [CO-150 level of service not supported](/denial-codes/co-150), [CO-242 out-of-network provider](/denial-codes/co-242), [CO-256 managed care contract](/denial-codes/co-256), [CO-131 negotiated discount](/denial-codes/co-131), [CO-129 prior processing information](/denial-codes/co-129) and [CO-A1 claim denied, see remark code](/denial-codes/co-a1)',
          'Authorization, referral, place of service and provider eligibility: [CO-198 authorization exceeded](/denial-codes/co-198), [CO-288 referral absent](/denial-codes/co-288), [CO-5 place of service mismatch](/denial-codes/co-5), [CO-58 invalid place of service](/denial-codes/co-58), [CO-55 experimental or investigational](/denial-codes/co-55), [CO-8 provider specialty](/denial-codes/co-8), [CO-222 contracted maximum units](/denial-codes/co-222) and [B7 provider not certified](/denial-codes/co-b7)',
          'Coding edits, plan rules and appeal results: [CO-231 mutually exclusive procedures](/denial-codes/co-231), [CO-273 coverage guidelines exceeded](/denial-codes/co-273), [CO-95 plan procedures not followed](/denial-codes/co-95), [CO-246 reporting-only code](/denial-codes/co-246) and [CO-193 original decision maintained](/denial-codes/co-193)',
          'Coordination and patient responsibility posting: [OA-23 prior payer adjudication](/denial-codes/co-23), [PR-1 deductible](/denial-codes/pr-1), [PR-2 coinsurance](/denial-codes/pr-2) and [PR-3 copayment](/denial-codes/pr-3)',
        ],
      },
      {
        heading: 'How to read a denial: group codes, CARCs and RARCs',
        paragraphs: [
          'Every denied or adjusted line on an ERA carries three pieces of information. Reading all three tells you who owes the balance and what to fix:',
        ],
        figure: {
          src: '/images/infographics/how-to-read-a-denial-code.svg',
          mobileSrc: '/images/infographics/how-to-read-a-denial-code-mobile.svg',
          alt: 'How to read a denial code: in CO-16 with remark N290, CO is the group code (who owes it), 16 is the CARC reason code (why it was denied) and N290 is the RARC remark code (what to fix)',
          caption: 'Example: CO-16 with remark code N290 means the rendering provider NPI is missing or invalid',
          width: 1200,
          height: 640,
        },
        table: {
          head: ['Element', 'Example', 'What it tells you'],
          rows: [
            ['Group code', 'CO, PR, OA, PI', 'Who is responsible: CO contractual obligation (write off, do not bill the patient), PR patient responsibility (for example [PR-1 deductible](/denial-codes/pr-1)), OA other adjustment, PI payer-initiated reduction'],
            ['Claim Adjustment Reason Code (CARC)', '16, 97, 29, 197', 'Why the line was adjusted or denied'],
            ['Remittance Advice Remark Code (RARC)', 'N290, M51, N286', 'Extra detail, such as which data element is missing or invalid'],
          ],
        },
      },
      {
        heading: 'The five levels of Medicare appeals',
        paragraphs: [
          'Commercial payers each set their own appeal levels and deadlines in the provider contract. Medicare Part A and Part B use the same five levels for everyone:',
        ],
        figure: {
          src: '/images/infographics/medicare-appeal-levels.svg',
          mobileSrc: '/images/infographics/medicare-appeal-levels-mobile.svg',
          alt: 'The 5 levels of Medicare appeals: redetermination (120 days), reconsideration (180 days), ALJ hearing (60 days), Medicare Appeals Council review (60 days) and federal district court review (60 days)',
          caption: 'Medicare appeal levels and filing deadlines (source: CMS)',
          width: 1200,
          height: 640,
        },
        table: {
          head: ['Level', 'Who reviews it', 'Filing deadline'],
          rows: [
            ['1. Redetermination', 'The Medicare Administrative Contractor (MAC) that processed the claim', '120 days from receipt of the initial determination'],
            ['2. Reconsideration', 'A Qualified Independent Contractor (QIC)', '180 days from receipt of the redetermination decision'],
            ['3. Hearing', 'An Administrative Law Judge (Office of Medicare Hearings and Appeals)', '60 days from receipt of the reconsideration; a minimum amount in controversy applies'],
            ['4. Council review', 'The Medicare Appeals Council', '60 days from receipt of the hearing decision'],
            ['5. Judicial review', 'A federal district court', '60 days from receipt of the Council decision; a minimum amount in controversy applies'],
          ],
        },
      },
      {
        heading: 'Denial prevention checklist',
        bullets: [
          'Verify eligibility and benefits before every visit, and again for recurring services',
          'Track [prior authorizations](/blog/what-is-authorization-in-medical-billing) by CPT code, units and date range, and attach the number to the claim',
          'Scrub claims against NCCI edits and payer rules before submission',
          'Put [modifier 25](/blog/modifier-25-in-medical-billing), [59 and the X modifiers](/blog/modifier-59-vs-x-modifiers) and [other modifiers](/modifiers) on the right lines, supported by documentation',
          'Link every procedure to the diagnosis that supports it with correct diagnosis pointers',
          'Confirm [rendering, referring](/blog/rendering-vs-referring-provider) and billing NPIs and taxonomy codes',
          'Work clearinghouse rejections daily so the [timely filing](/blog/timely-filing-limits-in-medical-billing) clock does not run out',
          'Report denials by payer and reason code every month and fix the top causes upstream',
        ],
      },
      {
        heading: 'Why denials keep coming back in busy practices',
        paragraphs: [
          'Most practices do not have a denial problem so much as a follow-up problem. Front-office staff are busy with patients, denials sit in a work queue, and by the time someone looks at them the appeal window is closing. Medicare, for example, allows 120 days from the initial determination to request a redetermination, and commercial payers often allow less. A dedicated denial team, on its own or as part of [outsourced medical billing services](/medical-billing-services), changes that: denials are worked while they are still recoverable, and the same mistakes stop repeating.',
        ],
      },
      {
        heading: 'In-house denial follow-up vs. outsourced denial management',
        table: {
          head: ['', 'Typical in-house', 'Alpha Medi Assist'],
          rows: [
            ['Speed', 'Worked when staff have time', 'Denials reviewed as remittances post'],
            ['Deadlines', 'Appeal windows are easy to miss', 'Prioritized by filing and appeal deadline'],
            ['Root cause', 'Often fixed claim by claim', 'Tracked by reason code and fed back to the source'],
            ['Appeals', 'Generic letters', 'Payer-specific appeals with documentation'],
            ['Reporting', 'Little visibility', 'Monthly denial-trend report and review call'],
          ],
        },
      },
    ],
    faqs: [
      { question: 'What is denial management in medical billing?', answer: 'Denial management is the process of identifying why a payer denied a claim, correcting or appealing it within the payer deadline, and fixing the underlying cause so similar claims are paid the first time.' },
      { question: 'What is the difference between a rejected and a denied claim?', answer: 'A rejected claim failed clearinghouse or payer front-end edits and was never processed, so it can be corrected and resubmitted. A denied claim was processed and adjudicated as unpaid, so it needs a corrected claim, a reopening or a formal appeal.' },
      { question: 'How long do I have to appeal a denied claim?', answer: 'It depends on the payer. For Medicare Part A and B, a redetermination must be requested within 120 days of receiving the initial determination. Commercial and Medicaid plans set their own limits in the provider manual or contract, and some are shorter.' },
      { question: 'Can you work old denials that are already in aging A/R?', answer: 'Yes. We start with an audit of open denials and aging A/R, then work the claims that are still within filing or appeal limits, highest value first.' },
      { question: 'Do I have to outsource all of my billing to use denial management?', answer: 'No. We can manage denials and A/R follow-up on their own while your team keeps charge entry and claim submission, or we can handle the full billing cycle.' },
      { question: 'What are the most common claim denial codes?', answer: 'Frequent denial codes include CO-16 (missing or invalid information), CO-97 (bundled into another service), CO-4 (modifier problem), CO-11 (diagnosis inconsistent with procedure), CO-18 (duplicate), CO-22 (coordination of benefits), CO-29 (timely filing), CO-50 (not medically necessary), CO-109 (wrong payer) and CO-197 (missing prior authorization).' },
      { question: 'What do the CO, PR, OA and PI group codes mean?', answer: 'CO means contractual obligation: the provider writes off the amount and cannot bill the patient. PR means patient responsibility, such as deductible, coinsurance or copay. OA is another adjustment, and PI is a payer-initiated reduction.' },
      { question: 'What are the levels of Medicare appeals?', answer: 'Medicare has five levels: redetermination by the MAC (120 days to file), reconsideration by a QIC (180 days), an Administrative Law Judge hearing (60 days), Medicare Appeals Council review (60 days) and federal district court review (60 days).' },
      { question: 'Should a denied claim be corrected or appealed?', answer: 'Correct and resubmit when the claim had an error, such as a missing modifier or wrong ID. Appeal when the claim was correct and the payer denied it anyway, for example a medical necessity or bundling decision you can support with documentation.' },
    ],
    related: [
      { label: 'Outsourced medical billing services', path: '/medical-billing-services' },
      { label: 'Revenue cycle management services', path: '/revenue-cycle-management-services' },
      { label: 'Medical payment posting services', path: '/medical-payment-posting-services' },
      { label: 'Medical coding services', path: '/medical-coding-services' },
      { label: 'Denial codes: meanings and fixes', path: '/denial-codes' },
      { label: 'Corrected claim (frequency code 7) guide', path: '/blog/corrected-claim-frequency-code-7' },
      { label: 'ERA vs. EOB: how to read a remittance', path: '/blog/era-vs-eob-how-to-read-a-remittance' },
      { label: 'Top 10 reasons for claim denials', path: '/blog/top-10-reasons-for-medical-claim-denials-and-how-to-fix-them' },
      { label: 'What is a void claim in medical billing?', path: '/blog/what-is-void-claim-in-medical-billing' },
    ],
    references: [
      { label: 'X12: Claim Adjustment Reason Codes (CARC)', url: 'https://x12.org/codes/claim-adjustment-reason-codes' },
      { label: 'X12: Remittance Advice Remark Codes (RARC)', url: 'https://x12.org/codes/remittance-advice-remark-codes' },
      { label: 'CMS: Original Medicare (fee-for-service) appeals', url: 'https://www.cms.gov/medicare/appeals-grievances/fee-for-service' },
    ],
    ctaTitle: 'Get a free denial assessment',
    ctaText: 'Send us a few details. We will review your denial trends and aging A/R and show you which claims can still be recovered.',
  },
]
