// Contextual service links shown right after each article's introduction.
// Purpose: pass relevance from high-traffic guides to the service pages that
// match the reader's next step, with descriptive anchor text (not "click here").
// Text uses [anchor](/path) links, rendered by src/utils/inlineLinks.tsx.

const MH = '[mental health and therapy billing](/specialties/mental-health-counseling) and [psychiatry billing](/specialties/psychiatry)'

export const blogServiceLinks: Record<string, string> = {
  // Denial management
  'top-10-reasons-for-medical-claim-denials-and-how-to-fix-them':
    'Denials piling up? Our [denial management services](/denial-management-services) find the root cause, correct and appeal denied claims, and fix the front-end steps that caused them.',
  'how-to-reduce-medical-claim-denials-complete-guide':
    'Want these steps done for you? Our [denial management services](/denial-management-services) work every denial to resolution, and our [revenue cycle management](/revenue-cycle-management-services) team fixes the causes upstream.',
  'can-an-health-insurance-company-reverse-a-paid-claim':
    'Takebacks are easy to miss on a remittance. Our [medical payment posting services](/medical-payment-posting-services) reconcile every reversal, and our [denial management services](/denial-management-services) dispute the ones that are wrong.',

  // Claims and A/R
  'what-is-void-claim-in-medical-billing':
    'Voids, corrected claims and resubmissions are part of our [outsourced medical billing services](/medical-billing-services) and [denial management services](/denial-management-services), so each correction goes out with the right frequency code and original claim number.',
  'corrected-claim-frequency-code-7':
    'Need clean claim corrections without duplicate denials? Our [outsourced medical billing services](/medical-billing-services) and [denial management services](/denial-management-services) fix, rebill and track every claim to payment.',
  'coordination-of-benefits-primary-vs-secondary-insurance':
    'Primary and secondary claims take careful tracking. Our [outsourced medical billing services](/medical-billing-services), [payment posting](/medical-payment-posting-services) and [denial management](/denial-management-services) teams manage COB order, crossovers and secondary appeals.',
  'rendering-vs-referring-provider':
    'Provider NPIs have to match on the claim and in payer enrollment. Our [medical billing services](/medical-billing-services), [provider credentialing services](/medical-credentialing-service) and [revenue cycle management](/revenue-cycle-management-services) teams keep claims and enrollments in step.',
  'timely-filing-limits-in-medical-billing':
    'Our [outsourced medical billing services](/medical-billing-services) track each payer’s filing deadline, and our [revenue cycle management](/revenue-cycle-management-services) team works aging claims before they expire.',
  'cms-1500-claim-form-box-by-box-guide':
    'Our [medical billing services](/medical-billing-services) scrub every CMS-1500 and 837P claim before it goes out, so missing or mismatched boxes are caught before the payer sees them.',
  'era-vs-eob-how-to-read-a-remittance':
    'Our [medical payment posting services](/medical-payment-posting-services) post every ERA and EOB line, flag underpayments and route denials to [denial management](/denial-management-services).',
  'difference-between-reversal-and-recoupment-in-medical-billing':
    'Our [medical payment posting services](/medical-payment-posting-services) reconcile reversals, recoupments and offsets against the original claims, and route improper takebacks to [denial management](/denial-management-services).',

  // Revenue cycle
  'what-is-authorization-in-medical-billing':
    'Prior authorization is one of the front-end steps our [revenue cycle management services](/revenue-cycle-management-services) handle, along with eligibility checks, so fewer claims come back as CO-197.',
  'steps-involved-in-the-medical-billing-cycle':
    'Our [revenue cycle management services](/revenue-cycle-management-services) cover every step above, from eligibility to payment posting, or you can start with [outsourced medical billing](/medical-billing-services) only.',

  // Coding
  'modifier-25-in-medical-billing':
    'Our [medical coding services](/medical-coding-services) review E/M visits with same-day procedures, so modifier 25 is used only when the note supports it.',
  'modifier-59-vs-x-modifiers':
    'Our [medical coding services](/medical-coding-services) check NCCI edits before claims go out and choose between 59 and the X modifiers based on the documentation.',
  'modifier-26-and-tc-professional-vs-technical-component':
    'Our [medical coding services](/medical-coding-services) verify Place of Service, equipment ownership and CMS PC/TC rules for [radiology](/specialties/radiology) and [cardiology](/specialties/cardiology) claims before submission.',
  'medical-billing-vs-medical-coding':
    'We offer both: [medical coding services](/medical-coding-services) by certified coders and [outsourced medical billing services](/medical-billing-services), together or separately.',
  'annual-cpt-code-updates-how-practices-should-prepare':
    'Our [medical coding services](/medical-coding-services) update code sets, templates and claim edits for each annual release, so January claims go out clean.',
  'what-is-the-icd-10-code-for-adhd':
    `Billing for behavioral health? Our ${MH} teams code ADHD and related diagnoses to the documentation, while our [denial management](/denial-management-services) and [revenue cycle management](/revenue-cycle-management-services) teams resolve testing and authorization denials.`,
  'what-is-the-icd-10-code-for-anxiety':
    `Billing for behavioral health? Our ${MH} teams code anxiety diagnoses to the documentation, and our [denial management](/denial-management-services) and [revenue cycle management](/revenue-cycle-management-services) teams follow up on unpaid or underpaid claims.`,
  'what-is-the-icd-10-code-for-ocd':
    `Billing for behavioral health? Our ${MH} teams code OCD (F42.2-F42.9) and related diagnoses to the documentation and coordinate with [denial management](/denial-management-services).`,
  'what-is-the-icd-10-code-for-depression':
    `Billing for behavioral health? Our ${MH} teams code depressive disorders to the documentation, and our [denial management](/denial-management-services) team follows up on denials.`,
  'what-is-the-icd-10-code-for-ptsd':
    `Billing for behavioral health? Our ${MH} teams code trauma-related diagnoses to the documentation, and our [denial management](/denial-management-services) team follows up on denials.`,
  'what-is-the-icd-10-code-for-bipolar-disorder':
    `Billing for behavioral health? Our ${MH} teams code bipolar disorder to the documentation and coordinate with [revenue cycle management](/revenue-cycle-management-services) on denials.`,
  'what-is-the-icd-10-code-for-autism':
    `Billing for autism services? Our ${MH} teams code these diagnoses to the documentation, backed by [revenue cycle management](/revenue-cycle-management-services) and denial follow-up.`,
  'what-is-the-icd-10-code-for-insomnia':
    'Our [medical coding services](/medical-coding-services) code sleep diagnoses to the documentation, and our [psychiatry billing](/specialties/psychiatry) and [denial management](/denial-management-services) teams handle behavioral sleep care claims and denials.',

  // Pricing, outsourcing, credentialing
  'how-much-does-medical-billing-cost':
    'See what is included in our [outsourced medical billing services](/medical-billing-services), or how we work with [small practices](/medical-billing-for-small-practices).',
  'in-house-vs-outsourced-medical-billing':
    'If outsourcing fits, compare what our [outsourced medical billing services](/medical-billing-services) cover, or see our approach for [small practices](/medical-billing-for-small-practices).',
  'how-long-does-medical-credentialing-take':
    'Our [provider credentialing services](/medical-credentialing-service) handle CAQH, NPI, Medicare and commercial payer enrollment, and track each application until it is approved.',
  'npi-type-1-vs-type-2':
    'Need Type 1, Type 2 and payer reassignments set up cleanly? Our [provider credentialing services](/medical-credentialing-service) and [medical billing services](/medical-billing-services) align NPPES, PECOS and claim edits so provider-ID denials stop.',
}
