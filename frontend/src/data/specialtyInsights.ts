// Specialty-specific billing knowledge shown on specialty pages
// (src/components/SpecialtyInsights.tsx). Purpose: give each specialty page
// genuinely unique, expert content (codes, modifiers, denial drivers,
// documentation) instead of interchangeable template copy.
//
// Accuracy rules for editors:
// - Code descriptors are short paraphrases, not official CPT text.
// - Only list codes/rules you can verify against current CPT/HCPCS/CMS sources.
// - Review annually (CPT and Medicare fee schedule changes take effect Jan 1).

export interface SpecialtyInsight {
  /** Lead sentence explaining what makes billing in this specialty different */
  intro: string
  codes: { code: string; desc: string }[]
  modifiers: { mod: string; use: string }[]
  /** Heading for the modifiers card (e.g. dental claims, which use tooth and surface data instead of modifiers) */
  modifiersTitle?: string
  denials: string[]
  documentation: string[]
  faqs: { question: string; answer: string }[]
  /** Payer and coverage rules that shape billing in this specialty */
  payerRules?: string[]
  /** Denial code guides most relevant to this specialty (slugs under /denial-codes) */
  denialCodes?: string[]
  /** Why each of those codes shows up in this specialty (keyed by slug) */
  denialWhy?: Record<string, string>
  /** Optional extra section (e.g. a service the specialty searches for), rendered after payer rules */
  extraSection?: { title: string; intro: string; steps: { title: string; text: string }[]; note?: string }
  /** Optional cross-link to a closely related specialty page (avoids cannibalization) */
  seeAlso?: { label: string; path: string; note: string }
}

export const specialtyInsights: Record<string, SpecialtyInsight> = {
  neurology: {
    intro:
      'Neurology billing combines office E/M visits with diagnostic testing (EEG, nerve conduction studies and EMG) and drug-based procedures such as botulinum toxin injections for chronic migraine, so unit counts, medical necessity rules and prior authorization drive most denials.',
    codes: [
      { code: '99202–99215', desc: 'New and established patient office visits (E/M)' },
      { code: '95816', desc: 'Electroencephalogram (EEG) including recording awake and drowsy' },
      { code: '95819', desc: 'Electroencephalogram (EEG) including recording awake and asleep' },
      { code: '95907–95913', desc: 'Nerve conduction studies, reported by the number of studies performed' },
      { code: '95885–95886', desc: 'Needle electromyography (EMG) per extremity, limited or complete, done with nerve conduction studies (add-on codes)' },
      { code: '64615', desc: 'Chemodenervation of muscles innervated by facial, trigeminal, cervical spinal and accessory nerves, bilateral (for example for chronic migraine)' },
      { code: 'J0585', desc: 'Injection, onabotulinumtoxinA, 1 unit (billed with the injection procedure)' },
    ],
    modifiers: [
      { mod: '26 / TC', use: 'Split billing when the neurologist interprets an EEG or study recorded on hospital or outside equipment ([modifier 26 vs TC guide](/blog/modifier-26-and-tc-professional-vs-technical-component))' },
      { mod: '25', use: 'Significant, separately identifiable E/M on the same day as a procedure such as botulinum toxin injections' },
      { mod: 'JW / JZ', use: 'Drug wastage reporting for single-dose vials: JW for the discarded amount, JZ when nothing was discarded' },
    ],
    denials: [
      'Nerve conduction studies billed with more units than the record or the payer limit supports',
      'Botulinum toxin for chronic migraine given without a current prior authorization or without the documentation the policy requires',
      'Diagnostic testing where the diagnosis on the claim does not meet the payer or Medicare coverage policy',
      'Global vs. split billing errors on EEG or EMG performed in a hospital or outside facility',
    ],
    documentation: [
      'A signed interpretation and report for every EEG, nerve conduction study and EMG billed, listing each nerve and muscle tested',
      'The clinical reason for each test, linked to diagnosis codes that meet the payer coverage policy',
      'For botulinum toxin: headache history required by the payer, dose per site, total units given and units discarded',
    ],
    payerRules: [
      'Medicare contractors publish coverage policies (LCDs) for nerve conduction studies and EMG that list covered indications and expected numbers of studies.',
      'Many commercial and Medicare Advantage plans require prior authorization for botulinum toxin injections for chronic migraine, and often renewal at set intervals.',
      'Who owns the equipment decides the billing: global billing for practice-owned equipment, modifier 26 for the professional interpretation and TC for the technical component.',
    ],
    denialCodes: ['co-151', 'co-197', 'co-50', 'co-4'],
    denialWhy: {
      'co-151': 'Nerve conduction study or EMG units above what the record or the payer limit supports',
      'co-197': 'Botulinum toxin injections for chronic migraine without a current prior authorization',
      'co-50': 'EEG, nerve conduction or EMG testing where the diagnosis does not meet the coverage policy',
      'co-4': 'Missing or wrong 26/TC split-billing modifiers, or JW/JZ drug wastage modifiers',
    },
    faqs: [
      { question: 'Why are nerve conduction studies denied?', answer: 'Most denials come from units that exceed what the payer allows for the diagnosis, a report that does not list each nerve tested, or diagnosis codes that do not meet the payer or Medicare coverage policy. Reporting each study separately in the report and linking the right diagnosis prevents most of them.' },
      { question: 'How is Botox for chronic migraine billed?', answer: 'The injection procedure is billed with 64615 and the drug with J0585 per unit. Report any discarded amount from a single-dose vial with modifier JW, or use JZ when nothing was discarded. Most plans require prior authorization and documentation of the headache history before payment.' },
      { question: 'When should a neurologist bill the professional component of an EEG?', answer: 'Bill with modifier 26 when the neurologist only interprets an EEG recorded on hospital or other facility equipment. The facility bills the technical component. Bill globally only when the practice owns the equipment and performs both the recording and the interpretation.' },
    ],
  },
  cardiology: {
    intro:
      'Cardiology billing mixes office E/M visits with high-value diagnostic testing, where the same test is often split into a professional and a technical component, and many tests require prior authorization or must meet Medicare coverage policies.',
    codes: [
      { code: '93000', desc: 'Electrocardiogram (ECG), complete: tracing with interpretation and report' },
      { code: '93306', desc: 'Transthoracic echocardiogram, complete, with spectral and color flow Doppler' },
      { code: '93350', desc: 'Stress echocardiogram with interpretation and report' },
      { code: '93015', desc: 'Cardiovascular stress test, complete (supervision, interpretation and tracing)' },
      { code: '78452', desc: 'Myocardial perfusion imaging (SPECT), multiple studies' },
      { code: '93458', desc: 'Left heart catheterization with coronary angiography' },
      { code: '92928', desc: 'Percutaneous coronary stent placement, single major coronary artery' },
    ],
    modifiers: [
      { mod: '26 / TC', use: 'Split billing when the physician reads a test performed on hospital or outside equipment ([modifier 26 vs TC guide](/blog/modifier-26-and-tc-professional-vs-technical-component))' },
      { mod: '25', use: 'Significant, separately identifiable E/M on the same day as a procedure or test' },
      { mod: '59 / XS', use: 'Distinct procedural service when NCCI edits would otherwise bundle services' },
    ],
    denials: [
      'Medical necessity: echo and stress testing frequency or diagnosis not meeting payer or Medicare coverage policy',
      'Missing prior authorization for nuclear imaging, echo or CT angiography with commercial plans',
      'Global vs. split billing errors (billing a global test when the technical component belongs to the hospital)',
      'Catheterization components bundled incorrectly or billed separately when included',
    ],
    documentation: [
      'Signed interpretation and report for every diagnostic test billed',
      'Diagnosis codes that match coverage policy for the test (symptoms, findings, or condition being monitored)',
      'Clear separation of the E/M note from the procedure note when modifier 25 is used',
    ],
    extraSection: {
      title: 'Cardiology RCM, diagnostic testing and prior authorization workflow',
      intro:
        'Our cardiology [revenue cycle management](/revenue-cycle-management-services) workflow protects diagnostic testing and procedural revenue from the pre-visit authorization check through final payment posting.',
      steps: [
        { title: '26/TC split and global billing setup', text: 'We map equipment ownership and place of service so office studies bill globally while hospital-based reads bill with modifier 26 only.' },
        { title: 'Cardiac imaging prior authorization', text: 'We check radiology benefit manager and payer rules for echocardiography, nuclear SPECT, cardiac CT and MRI before testing so claims avoid CO-197.' },
        { title: 'NCD/LCD medical-necessity linkage', text: 'Coders confirm diagnosis codes match payer coverage criteria and repeat-testing frequency limits before submission.' },
        { title: 'Cath, stent and E/M bundling review', text: 'Interventional procedures and same-day office visits (modifier 25) are screened against NCCI bundling edits and signed reports.' },
        { title: 'MPPR and denial follow-up', text: 'We verify Medicare multiple procedure payment reductions (CO-59) against contracted rates and appeal CO-50 and CO-151 denials with clinical records.' },
      ],
      note: 'Cardiology billing connects directly with our [medical coding services](/medical-coding-services) and [denial management services](/denial-management-services).',
    },
    denialCodes: ['co-197', 'co-50', 'co-59', 'co-151'],
    denialWhy: {
      'co-197': 'Nuclear stress tests, echocardiograms, cardiac CT or MRI, or catheterizations done without the payer\'s required prior authorization',
      'co-50': 'Testing that does not meet the Medicare NCD or LCD, or the payer\'s coverage criteria, for the diagnosis billed',
      'co-59': 'Medicare\'s multiple procedure payment reduction on the technical component when several cardiovascular tests are done on the same day',
      'co-151': 'Repeat echocardiograms, Holter monitoring or device checks billed more often than the payer\'s frequency limits',
    },
    faqs: [
      { question: 'When should cardiology practices bill the professional component (modifier 26)?', answer: 'Bill with modifier 26 when the cardiologist only interprets a test performed on equipment owned by a hospital or another facility. The facility bills the technical component (TC). Bill globally, without either modifier, only when the practice owns the equipment and performs both parts.' },
      { question: 'Why are echocardiograms denied for medical necessity?', answer: 'Most echo denials come from diagnosis codes that do not support the test under the payer\'s coverage policy, or from repeat studies without a documented change in clinical status. Linking the right diagnosis and documenting the reason for a repeat study prevents most of them.' },
      { question: 'Do cardiology tests need prior authorization?', answer: 'Many commercial and Medicare Advantage plans require prior authorization for nuclear stress tests, echocardiograms, cardiac CT and MRI, often through a radiology benefit manager. Requirements differ by plan, so authorization should be checked at scheduling.' },
      { question: 'How does cardiology RCM prevent echo and nuclear stress denials?', answer: 'By verifying payer authorization rules before the test, matching the ICD-10 diagnosis to Medicare NCD/LCD coverage criteria, checking repeat-study frequency limits and ensuring signed interpretation reports are complete before billing.' },
      { question: 'What modifiers apply to cardiac catheterization and stent procedures?', answer: 'Common modifiers include 26/TC for split imaging or diagnostic supervision, 59 or XS when distinct vascular territories or procedures are performed, coronary artery modifiers (LD, LC, RC, LM, RI) where required, and 25 when a separate E/M visit is documented.' },
    ],
  },

  orthopedics: {
    intro:
      'Orthopedic clinic billing is driven by office visits, joint injections, in-office X-rays, splinting and durable medical equipment (DME). Laterality and same-day E/M rules cause most of the errors, so this page focuses on non-operative orthopedic care.',
    codes: [
      { code: '99202–99215', desc: 'New and established patient office visits (E/M)' },
      { code: '20610', desc: 'Arthrocentesis, aspiration or injection, major joint or bursa, without ultrasound guidance' },
      { code: '20611', desc: 'Same as 20610, with ultrasound guidance and permanent recording' },
      { code: '73030', desc: 'X-ray of shoulder, minimum two views' },
      { code: '73562', desc: 'X-ray of knee, three views' },
      { code: '29125', desc: 'Application of short arm splint (forearm to hand), static' },
      { code: 'J3301', desc: 'Triamcinolone acetonide injection, per 10 mg (billed with the injection procedure)' },
    ],
    modifiers: [
      { mod: 'RT / LT / 50', use: 'Right side, left side, or bilateral procedure; missing laterality is a top rejection cause' },
      { mod: '25', use: 'Separate E/M when a new problem is evaluated on the day of an injection' },
      { mod: '57', use: 'E/M that results in the decision for major surgery (the day before or day of surgery)' },
    ],
    denials: [
      'Missing or conflicting laterality modifiers on injections, imaging and DME',
      'E/M with modifier 25 denied because the note does not show work beyond the pre-procedure assessment',
      'Drug units billed incorrectly for injectables (units must match the HCPCS dosage descriptor)',
      'Office visits billed during another surgeon\'s global period without the correct modifier',
    ],
    documentation: [
      'Joint, side and imaging guidance documented for every injection',
      'Drug name, dose, lot/NDC where required, and wasted amount for single-dose vials',
      'For DME: medical necessity, fitting details and supplier requirements',
    ],
    payerRules: [
      'Major surgeries carry a 90-day Medicare global period; visits for the same condition inside it are included unless modifier 24, 25, 57, 58, 78 or 79 applies and is documented.',
      'Braces and other DME billed with HCPCS L-codes require DMEPOS supplier enrollment, and many items need written orders and documentation of medical need.',
      'Commercial payers commonly require prior authorization for MRI and for elective joint surgery, often through a radiology or musculoskeletal benefit manager.',
      "Workers' compensation and auto-injury claims follow state fee schedules and their own claim forms and deadlines, separate from health insurance.",
    ],
    denialCodes: ['co-97', 'co-4', 'co-22', 'co-16'],
    denialWhy: {
      'co-97': 'Visits inside a 90-day global period, or injection and E/M lines bundled',
      'co-4': 'Laterality (RT, LT, 50) or global-period modifiers (24, 57, 58, 78, 79) missing or wrong',
      'co-22': 'Workers\u2019 comp or auto injury that should be billed before health insurance',
      'co-16': 'DME orders, HCPCS details or referring provider information missing',
    },
    faqs: [
      { question: "What do modifiers 57, 58, 78 and 79 mean?", answer: "57 marks the visit where the decision for major surgery was made. 58 is a staged or related procedure by the same physician during the postoperative period. 78 is an unplanned return to the operating room for a related problem. 79 is an unrelated procedure during the postoperative period." },
      { question: "How are workers' compensation and auto injury claims billed?", answer: "They go to the employer's workers' compensation carrier or the auto insurer, not the patient's health plan. They need the claim number and injury details, follow state fee schedules and have their own filing rules and deadlines." },
      { question: 'Can I bill an office visit and a joint injection on the same day?', answer: 'Yes, but only if the visit addressed something significant and separately identifiable beyond the routine assessment before the injection, documented in the note and billed with modifier 25. An injection-only visit is billed with the procedure code alone.' },
      { question: 'How do I bill bilateral knee injections?', answer: 'Most payers want 20610 with modifier 50 on one line, while some require separate RT and LT lines. Follow each payer\'s bilateral billing policy and bill drug units for the total dose given.' },
      { question: 'What is the difference between orthopedic practice billing and orthopedic surgery billing?', answer: 'Practice billing covers office visits, injections, imaging, splints and DME. Surgical billing deals with operative codes, global periods, assistant surgeons and surgical modifiers. Most orthopedic groups need both handled consistently.' },
    ],
  },

  'orthopedic-surgery': {
    intro:
      'Orthopedic surgery billing revolves around global surgical periods, multiple-procedure rules, assistant surgeon billing and prior authorization for high-cost procedures such as joint replacement and spine surgery.',
    codes: [
      { code: '27447', desc: 'Total knee arthroplasty' },
      { code: '27130', desc: 'Total hip arthroplasty' },
      { code: '23472', desc: 'Total shoulder arthroplasty' },
      { code: '29881', desc: 'Knee arthroscopy with meniscectomy (medial or lateral)' },
      { code: '29827', desc: 'Shoulder arthroscopy with rotator cuff repair' },
      { code: '63030', desc: 'Lumbar laminotomy with decompression, single interspace' },
      { code: '99024', desc: 'Post-operative follow-up visit included in the global period (tracking code)' },
    ],
    modifiers: [
      { mod: '51', use: 'Multiple procedures in the same session (payment reduced for secondary procedures)' },
      { mod: '58 / 78 / 79', use: 'Staged procedure, unplanned return to the OR, or unrelated procedure during the global period' },
      { mod: '80 / 82 / AS', use: 'Assistant at surgery (physician, when no resident is available, or non-physician practitioner)' },
      { mod: '22', use: 'Substantially increased procedural work, supported by the operative note' },
    ],
    denials: [
      'Prior authorization missing or not matching the procedure actually performed',
      'Post-operative visits billed separately inside the 90-day global period',
      'Assistant surgeon billed for procedures where payers do not allow an assistant',
      'Modifier 22 billed without documentation of the additional time and complexity',
    ],
    documentation: [
      'Operative report signed and listing every procedure performed, with laterality',
      'Authorization number matched to CPT codes; update the authorization if the procedure changes intra-op',
      'Time, complexity and reasons for any modifier 22 claim',
    ],
    faqs: [
      { question: 'What is a global surgical period in orthopedic billing?', answer: 'Major orthopedic procedures usually carry a 90-day global period (10 days for minor procedures) during which routine post-operative visits are included in the surgical payment. Those visits are tracked with 99024 and not billed separately.' },
      { question: 'When is modifier 78 used instead of 79?', answer: 'Modifier 78 is for an unplanned return to the operating room for a related complication during the global period. Modifier 79 is for an unrelated procedure performed during the global period.' },
      { question: 'Do joint replacements need prior authorization?', answer: 'Most commercial and Medicare Advantage plans require prior authorization for total joint replacement and spine surgery, often with documentation of failed conservative treatment. Traditional Medicare generally does not require prior authorization for these procedures, but coverage criteria still apply.' },
    ],
    seeAlso: { label: 'Orthopedic practice billing', path: '/specialties/orthopedics', note: 'Office visits, injections, X-rays, splints and DME are covered on our orthopedic practice billing page.' },
  },

  'pain-management': {
    intro:
      'Interventional pain management is one of the most audited specialties. Epidural steroid injections, facet joint procedures and radiofrequency ablation are governed by detailed Medicare coverage policies covering frequency, imaging guidance and documented pain relief.',
    codes: [
      { code: '64483', desc: 'Transforaminal epidural injection, lumbar or sacral, single level, with imaging guidance' },
      { code: '62323', desc: 'Interlaminar epidural injection, lumbar or sacral, with imaging guidance' },
      { code: '64493', desc: 'Facet joint injection (or medial branch block), lumbar or sacral, single level, with imaging guidance' },
      { code: '64635', desc: 'Radiofrequency ablation of facet joint nerves, lumbar or sacral, single level' },
      { code: '20552', desc: 'Trigger point injection(s), one or two muscles' },
      { code: '63650', desc: 'Percutaneous implantation of spinal cord stimulator electrode array' },
    ],
    modifiers: [
      { mod: '50 / RT / LT', use: 'Bilateral or single-side facet and transforaminal procedures' },
      { mod: '59 / XS', use: 'Separate site or session when procedures would otherwise bundle' },
      { mod: '25', use: 'Separate E/M on the day of an injection, only when clearly documented' },
    ],
    denials: [
      'Frequency limits exceeded for epidural or facet procedures under payer or Medicare coverage policy',
      'Missing documentation of diagnostic block results (percentage of pain relief) before radiofrequency ablation',
      'No record of failed conservative care (physical therapy, medications) for the required period',
      'Imaging guidance billed separately when it is already included in the procedure code',
    ],
    documentation: [
      'Pain scores before and after diagnostic blocks, and duration of relief',
      'Levels and sides treated, imaging used, and medications injected',
      'History of conservative treatment and functional limitations',
    ],
    payerRules: [
      'Medicare contractors publish local coverage determinations (LCDs) for epidural steroid injections and facet joint interventions that limit frequency and require documented conservative care and response to prior injections.',
      'Since July 2023, Medicare requires prior authorization for facet joint interventions performed in hospital outpatient departments.',
      'Fluoroscopic or CT guidance is included in many spinal injection codes and cannot be billed separately for them.',
      'Commercial payers often require prior authorization for radiofrequency ablation and spinal cord stimulator trials.',
    ],
    extraSection: {
      title: 'Interventional pain billing, LCD compliance and prior authorization workflow',
      intro:
        'Pain management claims face heavy pre-payment review and post-payment audits. Our team builds payer coverage criteria directly into pre-visit authorization and coding checks.',
      steps: [
        { title: 'Conservative care and block verification', text: 'Before scheduling epidurals, facet blocks or RFA, we verify the clinical note records failed conservative care, pain scores and prior block relief.' },
        { title: 'Hospital outpatient and commercial prior auth', text: 'We secure prior authorizations for hospital outpatient facet interventions, RFA and spinal cord stimulator trials and match approved spinal levels to the claim.' },
        { title: 'Multi-level, bilateral and guidance coding', text: 'Coders verify primary vs. add-on level codes, RT/LT/50 laterality modifiers and ensure included fluoroscopic guidance is never unbundled.' },
        { title: 'Urine drug testing frequency control', text: 'Presumptive (80305-80307) and definitive (G0480-G0483) drug tests are checked against payer medical-necessity and frequency rules.' },
        { title: 'CO-50 and CO-197 denial recovery', text: 'When claims deny for [medical necessity (CO-50)](/denial-codes/co-50) or [missing authorization (CO-197)](/denial-codes/co-197), we appeal with procedure notes and LCD criteria.' },
      ],
      note: 'Supported by our [denial management services](/denial-management-services) and [outsourced medical billing services](/medical-billing-services).',
    },
    denialCodes: ['co-50', 'co-197', 'co-97', 'co-11'],
    denialWhy: {
      'co-50': 'Repeat injections or RFA without the documented response the coverage policy requires',
      'co-197': 'Facet, RFA or stimulator procedures done without prior authorization',
      'co-97': 'Imaging guidance or same-session injections billed separately when bundled',
      'co-11': 'Drug testing or procedures linked to a diagnosis the policy does not cover',
    },
    faqs: [
      { question: "How is urine drug testing billed in pain management?", answer: "Presumptive (screening) drug tests use CPT 80305 to 80307 depending on the method. Definitive tests for Medicare use HCPCS G0480 to G0483, chosen by the number of drug classes tested. Payers limit frequency, so document why each test was ordered." },
      { question: "What documentation do payers expect for opioid therapy visits?", answer: "Payers and state rules commonly expect a treatment agreement, a prescription drug monitoring program check, risk assessment, functional goals and the results of any drug testing in the record. Requirements vary by state and payer, so keep the practice policy current." },
      { question: 'Why are facet joint and RFA procedures denied so often?', answer: 'Coverage policies for facet interventions require specific steps, typically documented diagnostic medial branch blocks with a significant percentage of pain relief before ablation, plus limits on how often procedures can be repeated. Missing pain-relief documentation is the most common cause of denial.' },
      { question: 'Is fluoroscopic guidance billed separately for epidural injections?', answer: 'For most current epidural and facet injection codes, imaging guidance is included in the procedure code and is not billed separately.' },
      { question: 'Do pain management procedures need prior authorization?', answer: 'Commercial and Medicare Advantage plans frequently require authorization for epidurals, facet procedures, RFA and spinal cord stimulator trials and implants. We verify requirements at scheduling for every payer.' },
      { question: 'What do Medicare LCDs require before radiofrequency ablation (RFA)?', answer: 'Medicare LCDs and most commercial policies require documented diagnostic medial branch blocks showing significant, timed pain relief and functional improvement before proceeding to RFA, along with conservative care history and session frequency limits.' },
    ],
  },

  psychiatry: {
    intro:
      'Psychiatry billing is for prescribers (psychiatrists and psychiatric nurse practitioners) who combine medication management with psychotherapy. The key skill is pairing E/M codes with time-based psychotherapy add-on codes correctly, in person and via telehealth.',
    codes: [
      { code: '90791', desc: 'Psychiatric diagnostic evaluation without medical services' },
      { code: '90792', desc: 'Psychiatric diagnostic evaluation with medical services' },
      { code: '99213–99215', desc: 'Established patient E/M for medication management' },
      { code: '90833', desc: 'Psychotherapy add-on with E/M, about 30 minutes' },
      { code: '90836', desc: 'Psychotherapy add-on with E/M, about 45 minutes' },
      { code: '90838', desc: 'Psychotherapy add-on with E/M, about 60 minutes' },
      { code: '90785', desc: 'Interactive complexity add-on' },
    ],
    modifiers: [
      { mod: '95 / POS 10 / POS 02', use: 'Telehealth: payer-specific modifier and place-of-service rules for patient home vs. other sites' },
      { mod: '25', use: 'Separate E/M with certain same-day services when required by payer policy' },
    ],
    denials: [
      'Psychotherapy add-on billed without separately documented psychotherapy time',
      'E/M level not supported once psychotherapy time is excluded from the E/M documentation',
      'Telehealth claims with the wrong place of service or modifier for the payer',
      'Prior authorization missing for TMS or for visits beyond plan limits',
    ],
    documentation: [
      'Psychotherapy start/stop time or total time, separate from E/M work',
      'Medication management decision-making (supports the E/M level)',
      'Telehealth consent and patient location for virtual visits',
    ],
    denialCodes: ['co-197', 'co-151', 'co-4', 'co-50'],
    denialWhy: {
      'co-197': 'Psychotherapy, TMS or intensive outpatient services started without authorization, or after the authorized visits ran out',
      'co-151': 'Sessions billed beyond the number or frequency the plan allows, or psychotherapy time the note does not support',
      'co-4': 'Telehealth modifiers (95 or 93) or the right place of service missing on virtual visits',
      'co-50': 'TMS or other treatment where the record does not show the payer\'s coverage criteria were met',
    },
    faqs: [
      { question: 'Can a psychiatrist bill E/M and psychotherapy on the same day?', answer: 'Yes. Bill the E/M code for medication management plus the psychotherapy add-on (90833, 90836 or 90838) based on psychotherapy time. Time spent on psychotherapy cannot also be counted toward the E/M level.' },
      { question: 'What is the difference between 90791 and 90792?', answer: '90791 is a psychiatric diagnostic evaluation without medical services, typically by therapists. 90792 includes medical services such as medication review or physical assessment and is billed by physicians and other prescribers.' },
      { question: 'How should telepsychiatry be billed?', answer: 'Use the same CPT codes as in-person visits with the payer\'s required place of service (for example POS 10 when the patient is at home) and telehealth modifier. Rules vary between Medicare, Medicaid and commercial plans.' },
    ],
    seeAlso: { label: 'Mental health & therapy billing', path: '/specialties/mental-health-counseling', note: 'Billing for therapists and counselors (LCSW, LPC, LMFT, psychologists) is covered on our mental health billing page.' },
  },

  'mental-health-counseling': {
    intro:
      'Therapy practices bill mostly time-based psychotherapy codes, so time thresholds, credentialing of each clinician type and payer visit limits drive revenue. This page covers non-prescribing therapists: LCSWs, LPCs, LMFTs and psychologists.',
    codes: [
      { code: '90791', desc: 'Psychiatric diagnostic evaluation (intake), no medical services' },
      { code: '90832', desc: 'Psychotherapy, about 30 minutes (16–37 minutes)' },
      { code: '90834', desc: 'Psychotherapy, about 45 minutes (38–52 minutes)' },
      { code: '90837', desc: 'Psychotherapy, about 60 minutes (53 minutes or more)' },
      { code: '90846 / 90847', desc: 'Family psychotherapy without / with the patient present' },
      { code: '90853', desc: 'Group psychotherapy' },
      { code: '90839 / 90840', desc: 'Psychotherapy for crisis, first 60 minutes / each additional 30 minutes' },
    ],
    modifiers: [
      { mod: '95 / POS 10', use: 'Telehealth session with the patient at home (payer-specific)' },
      { mod: 'HO / AH / AJ', use: 'Credential-level modifiers some Medicaid and commercial plans require (vary by plan and state)' },
    ],
    denials: [
      'Session time below the threshold for the code billed (for example 90837 with less than 53 minutes)',
      'Clinician not credentialed with the plan, or billing under the wrong rendering provider',
      'Session limits or authorization requirements exceeded',
      'Telehealth billed with the wrong place of service',
    ],
    documentation: [
      'Exact session start and end times',
      'Treatment plan, diagnosis and progress toward goals',
      'For family sessions: who attended and whether the patient was present',
    ],
    denialCodes: ['co-197', 'co-151', 'co-252', 'co-16'],
    denialWhy: {
      'co-197': 'Therapy sessions started without a required authorization, or after the authorized sessions were used up',
      'co-151': 'More sessions per week, or longer session codes such as 90837, than the plan allows or the note supports',
      'co-252': 'Payer requests for treatment plans or progress notes before paying for ongoing therapy',
      'co-16': 'Missing rendering clinician NPI, license level or supervising provider details on the claim',
    },
    faqs: [
      { question: 'What is the difference between 90834 and 90837?', answer: '90834 is for psychotherapy of about 45 minutes (38–52 minutes of face-to-face time). 90837 is for 53 minutes or more. Billing 90837 requires documented session time that meets the threshold, and some payers review it more closely.' },
      { question: 'Can licensed counselors and marriage and family therapists bill Medicare?', answer: 'Yes. Since January 1, 2024, mental health counselors (including LPCs) and marriage and family therapists can enroll in Medicare and bill for their services. They must enroll through PECOS before billing.' },
      { question: 'Why do therapy claims get denied for credentialing?', answer: 'Each clinician must be credentialed with each payer, and some plans require services to be billed under the clinician\'s own NPI. Claims for uncredentialed clinicians, or billed under a supervisor without payer approval, are commonly denied.' },
    ],
    seeAlso: { label: 'Psychiatry billing for prescribers', path: '/specialties/psychiatry', note: 'Medication management with psychotherapy add-on codes for psychiatrists and psychiatric NPs is covered on our psychiatry billing page.' },
  },

  dermatology: {
    intro:
      'Dermatology billing hinges on lesion-level detail: biopsy technique, lesion size including margins, benign vs. malignant pathology, and the line between medically necessary and cosmetic procedures.',
    codes: [
      { code: '11102', desc: 'Tangential (shave) biopsy of skin, single lesion' },
      { code: '11104', desc: 'Punch biopsy of skin, single lesion' },
      { code: '11106', desc: 'Incisional biopsy of skin, single lesion' },
      { code: '17000 / 17003 / 17004', desc: 'Destruction of premalignant lesions (e.g., actinic keratoses): first, 2–14 each, 15 or more' },
      { code: '17110', desc: 'Destruction of benign lesions such as warts, up to 14' },
      { code: '11600–11646', desc: 'Excision of malignant lesion, by site and excised diameter' },
      { code: '17311', desc: 'Mohs micrographic surgery, head/neck/hands/feet/genitalia, first stage' },
    ],
    modifiers: [
      { mod: '25', use: 'Separate E/M on the same day as a minor procedure' },
      { mod: '59 / XS', use: 'Procedures on separate lesions or sites that would otherwise bundle' },
    ],
    denials: [
      'Cosmetic exclusions (for example, removal of asymptomatic benign lesions)',
      'Excision size coded without including margins, or before pathology confirms benign vs. malignant',
      'Biopsy and destruction of the same lesion billed together',
      'E/M with modifier 25 not supported by separate documentation',
    ],
    documentation: [
      'Lesion location, size (with margins for excisions) and method',
      'Symptoms or clinical concern that make treatment medically necessary',
      'Pathology result linked before coding excisions',
    ],
    payerRules: [
      'Medicare covers removal of benign skin lesions only when medical necessity is documented (for example bleeding, itching, inflammation, or suspicion of malignancy); purely cosmetic removal is excluded.',
      'Lesion excisions carry a Medicare global surgical period, so related follow-up visits inside it are not paid separately; Mohs surgery codes have a 0-day global period.',
      'Excision codes are selected by the excised diameter including margins and by the pathology result, so final coding often waits for the pathology report.',
      'Many commercial plans require prior authorization for biologics and phototherapy; the approved drug, dose and dates must match the claim.',
    ],
    extraSection: {
      title: 'Dermatology prior authorization and predetermination service',
      intro:
        'Our dermatology prior authorization service handles the approvals payers require before treatment: biologics and other specialty drugs for psoriasis, atopic dermatitis and hidradenitis suppurativa, phototherapy courses, and procedures a plan may treat as cosmetic. For those procedures we request a predetermination so the practice and the patient know what the plan will cover before the visit. See [what authorization means in medical billing](/blog/what-is-authorization-in-medical-billing).',
      steps: [
        { title: 'Check the requirement', text: 'For each plan, we check whether the drug, CPT code or procedure needs prior authorization or a predetermination, and which form or portal the payer uses.' },
        { title: 'Build the clinical case', text: 'We collect what the payer policy asks for: diagnosis, disease severity and affected body surface area, photos when required, and the topical or systemic treatments already tried for step-therapy rules.' },
        { title: 'Submit and follow up', text: 'We submit the request, follow it to a decision, and set up a peer-to-peer review or appeal with the provider if the request is denied.' },
        { title: 'Match the claim to the approval', text: 'We record the approval number, approved drug, dose, units, visit count and dates, so the claim matches the approval and does not deny for missing or expired authorization.' },
        { title: 'Track renewals', text: 'Biologic and phototherapy approvals expire. We track end dates and request renewals with the treatment-response notes payers look for, before the approval runs out.' },
      ],
      note: 'Prior authorization is part of our [outsourced medical billing](/medical-billing-services) and [dermatology credentialing](/medical-credentialing-service) support, so the provider is enrolled with the plan before the request goes in.',
    },
    denialCodes: ['co-97', 'co-11', 'co-4', 'co-16'],
    denialWhy: {
      'co-97': 'Biopsy and destruction of the same lesion, or an E/M visit on a procedure day, bundled together',
      'co-11': 'Benign-lesion removal billed with a diagnosis the policy treats as cosmetic',
      'co-4': 'Missing or conflicting modifiers on repeat excisions, biopsies or Mohs stages',
      'co-16': 'Excision size, lesion count or pathology details missing from the claim',
    },
    faqs: [
      { question: 'Do you handle dermatology prior authorizations?', answer: 'Yes. We request and track prior authorizations and predeterminations for dermatology services that need payer approval, such as biologic drugs, phototherapy and some surgical or reconstructive procedures, and keep the approval on file for the claim.' },
      { question: 'What should practices look for in a dermatology billing services company?', answer: 'Look for coders who wait for pathology before coding excisions, understand Mohs 0-day vs. excision global surgical periods, check separate E/M documentation for modifier 25, manage biologic prior authorizations and cosmetic predeterminations, and appeal denials rather than writing off small balances.' },
      { question: 'Do you offer a dermatology prior authorization service?', answer: 'Yes. We request and track prior authorizations for dermatology biologics, specialty drugs, phototherapy and procedures that need approval, follow up to a decision, handle peer-to-peer and appeal requests, and track renewals before approvals expire.' },
      { question: 'What is a predetermination in dermatology?', answer: 'A predetermination is a request asking the plan to review a planned procedure and confirm whether it is covered, before it is done. Dermatology practices use it for procedures a plan may treat as cosmetic, such as removing benign lesions or certain laser treatments. It is not a guarantee of payment, but it shows the patient and the practice where coverage stands.' },
      { question: 'Should excisions be coded before or after pathology?', answer: 'Wait for pathology. Benign (11400–11446) and malignant (11600–11646) excision codes differ, and the code also depends on the excised diameter including margins.' },
      { question: 'When is lesion removal considered cosmetic?', answer: 'Removing a benign lesion without symptoms (such as bleeding, itching, inflammation or a suspicious change) is generally considered cosmetic and not covered. Documenting the clinical reason is essential.' },
      { question: 'How are multiple biopsies billed?', answer: 'Bill the primary biopsy code for the first lesion and the matching add-on code for each additional lesion. When different biopsy techniques are used, follow the CPT hierarchy for which code is primary.' },
    ],
  },

  urology: {
    intro:
      'Urology billing combines office procedures (cystoscopy, urodynamics, prostate biopsy) with in-office drug administration, which brings drug unit, NDC and component-billing rules into play.',
    codes: [
      { code: '52000', desc: 'Cystourethroscopy (diagnostic)' },
      { code: '51798', desc: 'Post-void residual measurement by ultrasound' },
      { code: '51741', desc: 'Complex uroflowmetry' },
      { code: '55700', desc: 'Prostate biopsy, needle or punch, any approach' },
      { code: '52332', desc: 'Cystourethroscopy with insertion of indwelling ureteral stent' },
      { code: 'J9217', desc: 'Leuprolide acetate (depot suspension), per 7.5 mg' },
    ],
    modifiers: [
      { mod: '26 / TC', use: 'Urodynamic studies and imaging performed or read in different settings' },
      { mod: '25', use: 'Separate E/M on the day of an office procedure' },
      { mod: '59 / XS', use: 'Distinct services that would otherwise bundle under NCCI edits' },
    ],
    denials: [
      'Drug units or NDC missing or not matching the dose administered',
      'Urodynamic components billed without the correct professional/technical split',
      'Screening services (for example PSA screening) billed without coverage or frequency checks',
      'Bundling of cystoscopy with same-session procedures',
    ],
    documentation: [
      'Drug, dose, NDC, lot and route for every injection',
      'Indication for each diagnostic study',
      'Procedure notes for each office procedure',
    ],
    payerRules: [
      'Medicare covers screening PSA tests (G0103) once every 12 months for men age 50 and older; diagnostic PSA tests are billed with a diagnosis that supports them.',
      'Office cystoscopy (52000) has a 0-day global period, but procedures done in the same session are frequently bundled under NCCI edits.',
      'Injectable drugs such as leuprolide (J9217) are billed in units defined by the HCPCS descriptor, and many payers require the NDC on the claim.',
      "Urodynamic studies performed in the office with the practice's equipment are billed globally; when equipment belongs to a facility, only the professional component (modifier 26) is billed.",
    ],
    denialCodes: ['co-97', 'co-4', 'co-16', 'co-11'],
    denialWhy: {
      'co-97': 'Cystoscopy bundled with procedures done in the same session',
      'co-4': 'Professional/technical modifiers missing on urodynamics',
      'co-16': 'Drug units or NDC missing on injectable drug lines',
      'co-11': 'PSA tests billed as screening or diagnostic with the wrong diagnosis',
    },
    faqs: [
      { question: 'How are hormone injections like leuprolide billed in urology?', answer: 'Bill the administration code plus the HCPCS drug code with units that match the dose given (J9217 is per 7.5 mg), and include the NDC when the payer requires it.' },
      { question: 'Can cystoscopy be billed with an office visit?', answer: 'Only when a separately identifiable E/M service is documented and billed with modifier 25. The routine pre-procedure assessment is included in the cystoscopy.' },
      { question: 'Why are urodynamics claims denied?', answer: 'Common causes are missing medical necessity, the wrong combination of urodynamic codes for the same session, and incorrect professional/technical component billing.' },
    ],
  },

  gastroenterology: {
    intro:
      'GI billing hinges on the difference between screening and diagnostic endoscopy, which changes the codes, modifiers and patient cost-sharing, plus correct linkage of biopsies and polypectomies to pathology.',
    codes: [
      { code: '45378', desc: 'Colonoscopy, diagnostic' },
      { code: '45380', desc: 'Colonoscopy with biopsy, single or multiple' },
      { code: '45385', desc: 'Colonoscopy with removal of lesion(s) by snare technique' },
      { code: 'G0121', desc: 'Screening colonoscopy, patient not at high risk (Medicare)' },
      { code: 'G0105', desc: 'Screening colonoscopy, patient at high risk (Medicare)' },
      { code: '43239', desc: 'Upper GI endoscopy (EGD) with biopsy' },
    ],
    modifiers: [
      { mod: 'PT', use: 'Medicare: a screening colonoscopy that became diagnostic or therapeutic' },
      { mod: '33', use: 'Commercial payers: preventive service (screening intent)' },
      { mod: '59 / XS', use: 'Separate lesions treated with different techniques' },
    ],
    denials: [
      'Screening vs. diagnostic coding mismatch with the documented indication',
      'Screening frequency limits not met',
      'Biopsy and polypectomy of the same lesion both billed',
      'Anesthesia for screening procedures billed without the matching modifiers',
    ],
    documentation: [
      'Indication (screening, surveillance or symptoms) recorded before the procedure',
      'Each lesion\'s location, size and removal technique',
      'Pathology linked to procedure lines',
    ],
    extraSection: {
      title: 'Screening vs. diagnostic endoscopy and GI billing workflow',
      intro:
        'Gastroenterology billing protects practice revenue and patient preventive benefits by separating screening, surveillance and diagnostic procedures before claims go out.',
      steps: [
        { title: 'Pre-procedure indication and benefit check', text: 'We verify whether the colonoscopy or EGD is preventive screening, high-risk surveillance or diagnostic, and check payer frequency intervals.' },
        { title: 'Modifier PT and modifier 33 assignment', text: 'When a screening colonoscopy becomes therapeutic (biopsy or snare polypectomy), we apply modifier PT for Medicare or modifier 33 for commercial plans so preventive benefits apply.' },
        { title: 'Multi-lesion technique and NCCI checks', text: 'Coders link pathology to each lesion and apply modifier 59 or XS only when distinct lesions are treated by different techniques.' },
        { title: 'Endoscopy multiple-procedure reduction review', text: 'When multiple endoscopies occur in one session, we verify [CO-59](/denial-codes/co-59) base-endoscopy calculations against payer fee schedules.' },
        { title: 'Capsule endoscopy and GI biologic authorizations', text: 'We secure prior authorizations for capsule studies, motility testing and infused GI biologics and resolve [CO-197](/denial-codes/co-197) denials.' },
      ],
      note: 'Backed by our [medical coding services](/medical-coding-services) and [revenue cycle management services](/revenue-cycle-management-services).',
    },
    denialCodes: ['co-59', 'co-50', 'co-197', 'co-11'],
    denialWhy: {
      'co-59': 'Several endoscopies in one session, where Medicare\'s endoscopy family rule reduces payment for the additional procedures',
      'co-50': 'Diagnostic colonoscopy or EGD where the diagnosis on the claim does not meet the payer\'s coverage policy',
      'co-197': 'Capsule endoscopy, advanced imaging or outpatient procedures performed without a required authorization',
      'co-11': 'Screening and diagnostic diagnosis codes that do not match the colonoscopy actually billed',
    },
    faqs: [
      { question: 'What happens when a screening colonoscopy turns into a polypectomy?', answer: 'The procedure is billed with the therapeutic code (for example 45385) and the screening diagnosis listed first. Medicare requires modifier PT; commercial payers typically use modifier 33 so the service is processed under preventive benefits.' },
      { question: 'What is the difference between G0121 and G0105?', answer: 'Both are Medicare screening colonoscopy codes. G0105 is for patients at high risk for colorectal cancer, and G0121 is for patients not at high risk. They have different frequency limits.' },
      { question: 'Can biopsy and snare removal be billed in the same colonoscopy?', answer: 'Yes, when they are performed on different lesions, typically with modifier 59 or XS. They cannot both be billed for the same lesion.' },
      { question: 'What is the difference between modifier PT and modifier 33 on a colonoscopy?', answer: 'Modifier PT tells Medicare a scheduled colorectal screening colonoscopy turned into a diagnostic or therapeutic procedure (such as polypectomy). Modifier 33 serves the preventive-service signal for commercial payers.' },
      { question: 'How does Medicare pay multiple endoscopies performed in the same session?', answer: 'Under Medicare endoscopy family rules, the highest-valued endoscopy is paid at 100% of the fee schedule and additional endoscopies in the same family are reduced by the value of the base endoscopy code (often shown as CO-59).' },
    ],
  },

  radiology: {
    intro:
      'Radiology billing is defined by the professional/technical split, prior authorization for advanced imaging, and precise matching of the code to the exact study performed (views, contrast, body area).',
    codes: [
      { code: '71046', desc: 'Chest X-ray, two views' },
      { code: '70553', desc: 'MRI brain without contrast, followed by contrast' },
      { code: '74177', desc: 'CT abdomen and pelvis with contrast' },
      { code: '76700', desc: 'Abdominal ultrasound, complete' },
      { code: '77067', desc: 'Screening mammography, bilateral, including computer-aided detection when performed' },
    ],
    modifiers: [
      { mod: '26', use: 'Professional component (interpretation) only ([modifier 26 vs TC guide](/blog/modifier-26-and-tc-professional-vs-technical-component))' },
      { mod: 'TC', use: 'Technical component (equipment, staff, supplies) only' },
      { mod: '59 / XS / 76 / 77', use: 'Distinct or repeat studies on the same day' },
    ],
    denials: [
      'Missing or mismatched prior authorization for CT, MRI and PET (authorized code must match the code billed)',
      'Contrast documentation not matching the code (with, without, or without-then-with)',
      'Diagnosis codes that do not support medical necessity',
      'Global billing when the facility owns the equipment',
    ],
    documentation: [
      'Signed report stating views, contrast and technique',
      'Ordering provider and clinical indication',
      'Authorization numbers matched to the exact CPT code performed',
    ],
    payerRules: [
      'Most commercial and Medicare Advantage plans require prior authorization for CT, MRI, PET and nuclear studies, often through a radiology benefit manager; the authorized CPT code must match the study performed.',
      'Who owns the equipment decides the billing: global billing for practice-owned equipment, modifier 26 for the professional read and TC for the technical component.',
      'Medicare applies a multiple procedure payment reduction to certain advanced imaging services performed for the same patient in the same session.',
      'Diagnostic studies need a signed order from the treating practitioner and a diagnosis that supports medical necessity.',
    ],
    extraSection: {
      title: 'Outsourced radiology billing and imaging prior authorization workflow',
      intro:
        'As a radiology billing outsourcing company, we manage the claim rules that separate imaging centers, hospital-based radiology groups and teleradiology practices from general physician billing. See [what prior authorization means in medical billing](/blog/what-is-authorization-in-medical-billing).',
      steps: [
        { title: '26/TC and place-of-service setup', text: 'We map modifier 26 (professional), TC (technical) and global billing to equipment ownership, site of service and payer contracts so claims never double-bill or miss a component.' },
        { title: 'Advanced imaging prior authorization', text: 'We verify radiology benefit manager (RBM) rules for CT, MRI, PET and nuclear studies and match the approved CPT code, contrast level and date range before the scan.' },
        { title: 'Contrast, views and laterality coding', text: 'Coders verify signed radiology reports for views, contrast phase (with, without, or without followed by with) and bilateral or anatomic modifiers.' },
        { title: 'MPPR and NCCI edit checks', text: 'Same-session studies are screened against multiple procedure payment reduction (MPPR) rules and bundling edits before submission.' },
        { title: 'Denial recovery and ordering NPI validation', text: 'We fix missing referring/ordering PECOS enrollments (CO-16), authorization mismatches (CO-197) and LCD medical-necessity denials (CO-11 and CO-50).' },
      ],
      note: 'Radiology claims work seamlessly with our [outsourced medical billing services](/medical-billing-services) and [provider credentialing services](/medical-credentialing-service) for multi-state teleradiology groups.',
    },
    denialCodes: ['co-197', 'co-16', 'co-11', 'co-50'],
    denialWhy: {
      'co-197': 'CT, MRI or PET performed without the authorization, or with a different code than approved',
      'co-16': 'Ordering provider, NPI or other required claim details missing',
      'co-11': 'Diagnosis on the order does not support medical necessity for the study',
      'co-50': 'The study does not meet the payer coverage criteria',
    },
    faqs: [
      { question: 'What does a radiology billing outsourcing company handle?', answer: 'An outsourced radiology billing partner handles CPT and ICD-10-CM coding from signed reports, professional/technical (26/TC) and global claim splits, CT/MRI/PET prior authorizations, ordering-provider NPI checks, daily payment posting and denial appeals.' },
      { question: 'How do outpatient imaging centers prevent CO-197 prior authorization denials?', answer: 'Verify whether the payer routes approvals through a radiology benefit manager before scheduling, attach clinical indications that match coverage criteria, and update the authorization whenever contrast or scan type changes before billing.' },
      { question: "How is teleradiology billed?", answer: "The remote radiologist bills only the professional component (modifier 26) under their own NPI, while the facility that performed the scan bills the technical component. The radiologist must be credentialed with the patient's payers and licensed where the payer and state require it." },
      { question: "Who bills the technical component when a radiologist reads at a hospital?", answer: "The hospital or imaging facility that owns the equipment bills the technical component (TC). The reading radiologist bills the professional component with modifier 26. Global billing is only used when the same entity owns the equipment and provides the read." },
      { question: 'What do modifiers 26 and TC mean in radiology billing?', answer: 'Modifier 26 bills only the professional component (the radiologist\'s interpretation). Modifier TC bills only the technical component (equipment and staff). When one entity performs both, the study is billed globally without either modifier.' },
      { question: 'Why are MRI and CT claims denied even with an authorization?', answer: 'Frequently because the study performed differs from the one authorized, for example with and without contrast instead of without. The authorization must be updated to match the exact code billed.' },
      { question: 'How are screening and diagnostic mammograms billed differently?', answer: 'Screening mammography (77067) is for patients without symptoms. Diagnostic codes are used when there are symptoms, findings or a call-back from screening, and patient cost-sharing differs.' },
    ],
  },

  anesthesiology: {
    intro:
      'Anesthesia is paid with its own formula instead of a fixed fee per CPT code: base units plus time units, multiplied by a conversion factor, with payment modifiers that describe who personally performed or medically directed the case.',
    codes: [
      { code: '00100–01999', desc: 'Anesthesia codes by anatomic area, crosswalked from the surgical CPT code' },
      { code: '01967', desc: 'Neuraxial labor analgesia/anesthesia for planned vaginal delivery' },
      { code: '64447', desc: 'Femoral nerve block, single injection (separately billable when for post-op pain)' },
      { code: '99100', desc: 'Qualifying circumstance: anesthesia for patient of extreme age' },
    ],
    modifiers: [
      { mod: 'AA', use: 'Anesthesia services personally performed by the anesthesiologist' },
      { mod: 'QK', use: 'Medical direction of two, three or four concurrent procedures' },
      { mod: 'QX / QZ / QY', use: 'CRNA with medical direction / CRNA without medical direction / one CRNA directed by an anesthesiologist' },
      { mod: 'P1–P6', use: 'Physical status modifiers (some payers add units for P3–P5)' },
    ],
    denials: [
      'Anesthesia time not documented with clear start and end times',
      'Medical direction modifiers inconsistent between the anesthesiologist and CRNA claims',
      'Wrong anesthesia code crosswalked from the surgical procedure',
      'Post-op nerve blocks billed without documentation that the surgeon requested them for pain control',
    ],
    documentation: [
      'Anesthesia start/stop times and continuous presence',
      'Medical direction steps (pre-anesthetic exam, induction, emergence) when billing QK/QY',
      'Physical status and any qualifying circumstances',
    ],
    denialCodes: ['co-59', 'co-4', 'co-151', 'co-16'],
    denialWhy: {
      'co-59': 'Concurrent cases, where medical direction of overlapping rooms reduces the allowed amount',
      'co-4': 'Missing or wrong anesthesia modifiers (AA, QK, QX, QY, QZ) or physical status modifiers (P1 to P6)',
      'co-151': 'Anesthesia time units the record does not support, such as missing or overlapping start and stop times',
      'co-16': 'Claims missing anesthesia time, the CRNA or the medical direction details the payer requires',
    },
    faqs: [
      { question: 'How is anesthesia payment calculated?', answer: 'Payment is (base units + time units + any modifying units) × the payer\'s conversion factor. Base units come from the anesthesia code, and time units are usually counted in 15-minute increments for Medicare.' },
      { question: 'What is the difference between QK and QY?', answer: 'QK is used by an anesthesiologist medically directing two to four concurrent cases. QY is used when an anesthesiologist medically directs one CRNA. The CRNA bills with QX in both situations.' },
      { question: 'Can nerve blocks be billed separately from general anesthesia?', answer: 'A peripheral nerve block for post-operative pain can be billed separately when the surgeon requests it and it is not the primary anesthetic, and the documentation supports it.' },
    ],
  },

  'gynecology-obstetrics': {
    intro:
      'OB/GYN billing changes on January 1, 2027: CPT 2027 deletes the global obstetric codes and splits maternity care into four separately reported phases (antepartum, labor management, delivery and postpartum). Claims for 2026 dates of service still use the global codes, so practices bill under both systems during the transition, alongside gynecologic procedures billed on their own.',
    codes: [
      { code: 'E/M + TH', desc: 'Antepartum (prenatal) and postpartum visits reported per encounter from Jan 1, 2027, with modifier TH' },
      { code: '59080–59083', desc: 'Labor management (new CPT 2027 codes)' },
      { code: '59431 / 59432', desc: 'Vaginal delivery (new CPT 2027 delivery codes)' },
      { code: '59502 / 59503', desc: 'Cesarean delivery, primary / repeat (new CPT 2027 codes)' },
      { code: '59504', desc: 'Hysterectomy at the same encounter as a cesarean, performed by a different physician (new for 2027)' },
      { code: '59400 / 59510 / 59610', desc: 'Global obstetric codes: 2026 dates of service only (deleted for 2027)' },
      { code: '59025', desc: 'Fetal non-stress test' },
      { code: '76805', desc: 'Obstetric ultrasound after the first trimester' },
      { code: '58558', desc: 'Hysteroscopy with sampling (biopsy) of endometrium and/or polypectomy' },
    ],
    modifiers: [
      { mod: 'TH', use: 'Obstetrical treatment or services, prenatal or postpartum: added to E/M codes for antepartum and postpartum visits from 2027' },
      { mod: '25', use: 'Problem-oriented E/M on the same day as a procedure' },
      { mod: '22', use: 'Substantially more complex delivery, documented in the delivery note' },
    ],
    denials: [
      'Deleted global codes (59400, 59510, 59610) billed for 2027 dates of service',
      'Prenatal or postpartum E/M visits billed without modifier TH, so they do not count as maternity care',
      'Ultrasounds exceeding payer frequency rules without a documented indication',
      'Delivery billed before eligibility is re-verified at the time of delivery',
    ],
    documentation: [
      'Date of each antepartum and postpartum encounter, with the E/M level supported',
      'Labor management, delivery method and complications, documented by phase',
      'Medical indication for each ultrasound and non-stress test',
    ],
    payerRules: [
      'CPT 2027 deletes the global maternity codes; they are invalid for dates of service on or after January 1, 2027 and remain valid for 2026 dates of service.',
      'Per AMA guidance, a delivery in 2026 is billed with the global code (for example 59400) even if postpartum visits fall in 2027.',
      'From 2027, antepartum and postpartum care is reported per encounter with E/M codes and modifier TH, and labor management and delivery are reported with their own codes.',
      'Payers can load new codes and update maternity policies on different schedules, so confirm each plan\'s 2027 maternity billing instructions.',
    ],
    extraSection: {
      title: '2027 maternity billing and gynecologic surgery workflow',
      intro:
        'The 2027 change turns one global claim into several phase claims, so OB-GYN revenue now depends on billing each encounter on time and keeping 2026 and 2027 rules apart during the transition. See the [CPT 2027 changes guide](/blog/annual-cpt-code-updates-how-practices-should-prepare).',
      steps: [
        { title: 'Transition sorting', text: 'We flag every open pregnancy by delivery date: 2026 deliveries are billed with the global code; care furnished in 2027 is billed under the new phase codes.' },
        { title: 'Per-encounter prenatal and postpartum billing', text: 'From January 1, 2027, each antepartum and postpartum visit is billed as an E/M service with modifier TH soon after the visit, instead of waiting for delivery.' },
        { title: 'Labor and delivery coding', text: 'Labor management (59080–59083) and delivery (59431/59432 vaginal, 59502/59503 cesarean) are coded from the delivery documentation, with 59504 when a different physician performs a hysterectomy at the cesarean encounter.' },
        { title: 'Coverage changes made simpler', text: 'Because each encounter is billed on its own, a mid-pregnancy insurance change is handled by billing each visit to the plan active on that date.' },
        { title: 'GYN surgery authorizations and modifier checks', text: 'Hysterectomies, hysteroscopies and inpatient/outpatient surgeries receive prior authorization checks and global-period modifier review (24, 25, 57, 79).' },
      ],
      note: 'Integrated with our [outsourced medical billing services](/medical-billing-services) and [denial management services](/denial-management-services) to prevent [CO-16](/denial-codes/co-16) rejections for deleted codes and [CO-97 bundling denials](/denial-codes/co-97).',
    },
    denialCodes: ['co-16', 'co-97', 'co-197', 'co-4'],
    denialWhy: {
      'co-16': 'Deleted global maternity codes billed for 2027 dates of service, or a new 2027 code a payer has not loaded yet',
      'co-97': 'Services billed separately that the payer bundles, such as a problem visit on a delivery day without modifier 25',
      'co-197': 'Hysterectomies, advanced imaging or other procedures performed without a required authorization',
      'co-4': 'Missing or wrong modifiers, such as TH on prenatal and postpartum visits or 24, 25 and 79 on surgical services',
    },
    faqs: [
      { question: 'How is maternity care billed in 2027?', answer: 'From January 1, 2027, CPT reports maternity care in four phases: antepartum and postpartum visits per encounter with E/M codes and modifier TH, labor management with 59080–59083, and delivery with 59431 or 59432 (vaginal) or 59502 or 59503 (primary or repeat cesarean).' },
      { question: 'Can I still bill 59400 or 59510?', answer: 'Only for 2026 dates of service. The global maternity codes are deleted in CPT 2027 and are invalid for dates of service on or after January 1, 2027. Per AMA guidance, a 2026 delivery is still billed with the global code even if postpartum visits fall in 2027.' },
      { question: 'How do you bill a pregnancy that spans 2026 and 2027?', answer: 'Follow the rules for the year each service is furnished: 2026 care under the 2026 rules and 2027 care under the 2027 rules. Check the AMA transition FAQ and each payer\'s instructions for prenatal visits furnished in 2026 when the delivery happens in 2027.' },
      { question: 'What is modifier TH?', answer: 'TH is the HCPCS modifier for obstetrical treatment or services, prenatal or postpartum. From 2027 it is added to the E/M codes used for antepartum and postpartum visits so payers and quality programs identify them as maternity care.' },
      { question: 'Are prenatal ultrasounds and non-stress tests billed separately?', answer: 'Yes, when medically indicated. Diagnostic obstetric ultrasounds (such as 76805) and fetal non-stress tests (59025) are reported separately with the documented indication.' },
    ],
  },

  rheumatology: {
    intro:
      'Rheumatology billing is dominated by in-office infusions and injections of high-cost biologics, so revenue depends on prior authorization, correct infusion code hierarchy, exact drug units and drug-wastage reporting.',
    codes: [
      { code: '96413', desc: 'IV infusion of a complex drug or biologic (chemotherapy administration codes), first hour' },
      { code: '96365', desc: 'IV infusion for therapy or diagnosis, initial, up to 1 hour' },
      { code: '96372', desc: 'Therapeutic injection, subcutaneous or intramuscular' },
      { code: 'J1745', desc: 'Infliximab injection, per 10 mg' },
      { code: 'J0129', desc: 'Abatacept injection, per 10 mg' },
      { code: 'J3262', desc: 'Tocilizumab injection, per 1 mg' },
      { code: '20610 / 20611', desc: 'Major joint injection or aspiration, without / with ultrasound guidance' },
      { code: '77080', desc: 'DXA bone density study, axial skeleton' },
    ],
    modifiers: [
      { mod: 'JW / JZ', use: 'Medicare drug wastage reporting: JW for discarded amount, JZ when no drug was discarded from a single-dose container' },
      { mod: '25', use: 'Separate E/M on the day of an infusion or injection' },
      { mod: 'RT / LT / 50', use: 'Laterality for joint injections' },
    ],
    denials: [
      'Missing or expired prior authorization for biologics, or step-therapy requirements not met',
      'Drug units or NDC not matching the dose administered',
      'Infusion codes billed out of hierarchy (initial vs. subsequent vs. concurrent)',
      'Missing JW/JZ modifier on single-dose drugs for Medicare claims',
    ],
    documentation: [
      'Drug, dose, NDC, lot, and any wasted amount for every administration',
      'Infusion start and stop times for each drug',
      'Diagnosis, disease activity and prior therapies supporting the biologic and authorization',
    ],
    extraSection: {
      title: 'Biologic infusion, buy-and-bill and JW/JZ wastage workflow',
      intro:
        'A single missed biologic authorization or unit-conversion mistake on an infusion claim can cost thousands of dollars. We audit every drug claim before and after administration.',
      steps: [
        { title: 'Biologic prior auth and step therapy', text: 'We collect disease-activity scores and prior DMARD/step-therapy documentation to secure timely approvals and track expiration dates for renewals.' },
        { title: 'HCPCS J-code unit and NDC conversion', text: 'Coders convert administered milligrams into exact HCPCS billing units and validate 11-digit NDC formatting to prevent [CO-151 unit denials](/denial-codes/co-151).' },
        { title: 'Infusion hierarchy and time verification', text: 'Start/stop times are checked to sequence complex biologic administration (96413/96415) vs. therapeutic infusions (96365) and separate modifier-25 E/M visits.' },
        { title: 'Single-dose vial JW and JZ reporting', text: 'Every Medicare Part B single-dose biologic line is verified for JW (discarded wastage) or JZ (zero waste) modifier compliance.' },
        { title: 'Underpayment and CO-197 denial appeals', text: 'We reconcile ERA drug payments against acquisition and fee-schedule rates and appeal [CO-197](/denial-codes/co-197) or CO-50 denials with infusion logs.' },
      ],
      note: 'Supported by our [medical payment posting services](/medical-payment-posting-services) and [revenue cycle management services](/revenue-cycle-management-services).',
    },
    denialCodes: ['co-197', 'co-151', 'co-4', 'co-50'],
    denialWhy: {
      'co-197': 'Biologic infusions or injections given without a current prior authorization',
      'co-151': 'Drug units (J-codes) that do not match the dose given or exceed the payer\'s per-dose limits',
      'co-4': 'Missing JW or JZ modifiers on single-dose drug vials, or modifier 25 on an E/M visit billed with an infusion',
      'co-50': 'Biologics, advanced imaging or lab tests where the diagnosis does not meet the payer\'s coverage policy',
    },
    faqs: [
      { question: "Can I bill an E/M visit on an infusion day?", answer: "Only when the provider performs a significant, separately identifiable evaluation beyond the routine pre-infusion assessment. Then bill the E/M with modifier 25 and document the separate decision-making. Otherwise the assessment is part of the infusion service." },
      { question: "What do modifiers JW and JZ mean?", answer: "On Medicare Part B claims for drugs from single-dose containers, JW reports the amount of drug discarded and not given, and JZ states that no drug was discarded. One of them is required on these drug lines." },
      { question: 'Which administration code is used for biologic infusions like infliximab?', answer: 'Complex biologic infusions such as infliximab are commonly reported with the chemotherapy administration code 96413 (first hour) plus 96415 for each additional hour, rather than 96365, when the drug requires that level of monitoring under payer policy. Check each payer\'s policy for the specific drug.' },
      { question: 'What are the JW and JZ modifiers?', answer: 'For Medicare, drugs from single-dose containers must report wastage: JW on a separate line for the amount discarded, or JZ when no drug was discarded. Missing these modifiers can lead to claim rejections.' },
      { question: 'Why are biologic claims denied even when the infusion was given?', answer: 'The most common reasons are missing or expired prior authorization, step-therapy requirements not documented, and drug units that do not match the HCPCS dosage descriptor. Verifying authorization before each infusion prevents most of these denials.' },
      { question: 'How do you convert biologic drug doses into HCPCS billing units?', answer: 'Divide the total milligrams administered (and any wasted amount billed on a JW line) by the milligram amount defined in the HCPCS J-code descriptor, rather than billing total milligrams as units.' },
    ],
  },

  'internal-medicine': {
    intro:
      'Internal medicine revenue depends on accurate E/M levels plus care-management and preventive services that many practices under-bill: annual wellness visits, chronic care management, transitional care and remote monitoring.',
    codes: [
      { code: '99202–99215', desc: 'Office visits, leveled by medical decision-making or total time' },
      { code: 'G0438 / G0439', desc: 'Medicare annual wellness visit, initial / subsequent' },
      { code: '99490', desc: 'Chronic care management, first 20 minutes of clinical staff time per month' },
      { code: '99495 / 99496', desc: 'Transitional care management after discharge (moderate / high complexity)' },
      { code: '99453 / 99454 / 99457', desc: 'Remote physiologic monitoring: setup, device supply, treatment management' },
      { code: '99497', desc: 'Advance care planning, first 30 minutes' },
      { code: 'G2211', desc: 'Medicare visit complexity add-on for longitudinal care relationships' },
    ],
    modifiers: [
      { mod: '25', use: 'Problem-oriented visit on the same day as a wellness or preventive visit' },
      { mod: '33', use: 'Preventive service with no cost-sharing (commercial plans)' },
    ],
    denials: [
      'Annual wellness visit billed within 12 months of the last one',
      'Chronic care management without documented patient consent or care plan',
      'Transitional care management billed without contact within two business days of discharge',
      'E/M level not supported by medical decision-making or documented total time',
    ],
    documentation: [
      'MDM elements or total time for each E/M visit',
      'Monthly CCM time logs and care plan',
      'Discharge date and interactive contact date for TCM',
    ],
    payerRules: [
      'Medicare pays the initial annual wellness visit (G0438) once per lifetime and subsequent visits (G0439) only after at least 11 full months have passed since the last one.',
      'Chronic care management requires two or more chronic conditions, a comprehensive care plan and documented patient consent before billing.',
      'Transitional care management requires interactive contact within two business days of discharge and a face-to-face visit within 7 or 14 days, depending on the code.',
      'Office E/M levels are chosen by medical decision-making or total time on the date of the encounter; the add-on G2211 applies only to longitudinal care relationships.',
    ],
    denialCodes: ['co-16', 'co-11', 'co-18', 'pr-1'],
    denialWhy: {
      'co-16': 'Chronic care or transitional care claims missing required elements',
      'co-11': 'Screening and diagnostic services linked to the wrong diagnosis',
      'co-18': 'Annual wellness visits or repeat services billed twice or too soon',
      'pr-1': 'Visits early in the plan year applied to the patient\u2019s deductible',
    },
    faqs: [
      { question: 'Can an annual wellness visit and a sick visit be billed on the same day?', answer: 'Yes. When a significant problem is addressed during the wellness visit, the problem-oriented E/M can be billed with modifier 25 alongside G0438 or G0439. The patient may owe cost-sharing for the problem-oriented portion.' },
      { question: 'What is required to bill chronic care management?', answer: 'The patient needs two or more chronic conditions expected to last at least 12 months, documented consent, a comprehensive care plan, and at least 20 minutes of clinical staff time in the month for 99490.' },
      { question: 'How are E/M office visits leveled?', answer: 'Since 2021, office E/M visits are leveled by either medical decision-making or total time on the date of the encounter. History and exam are documented as medically appropriate but no longer determine the level.' },
    ],
  },
  'emergency-medicine': {
    intro:
      'Emergency medicine billing runs on five ED visit levels, critical care time and procedures done in the same encounter, so the level the record supports, accurate time and same-day modifiers decide most payments and denials.',
    codes: [
      { code: '99281–99285', desc: 'Emergency department visits, levels 1 to 5, chosen by medical decision-making' },
      { code: '99291', desc: 'Critical care, first 30 to 74 minutes' },
      { code: '99292', desc: 'Critical care, each additional 30 minutes (add-on)' },
      { code: '31500', desc: 'Emergency endotracheal intubation' },
      { code: '12001–12007', desc: 'Simple repair of superficial wounds of the scalp, neck, trunk or extremities, by total length' },
      { code: '93010', desc: 'Electrocardiogram interpretation and report only' },
    ],
    modifiers: [
      { mod: '25', use: 'Significant, separately identifiable ED visit on the same day as a procedure such as a laceration repair' },
      { mod: '26', use: 'Professional interpretation of an ECG or imaging study performed on hospital equipment ([modifier 26 vs TC guide](/blog/modifier-26-and-tc-professional-vs-technical-component))' },
      { mod: 'FS', use: 'Split (or shared) visit when a physician and a nurse practitioner or physician assistant both see the patient' },
    ],
    denials: [
      'Level 4 and 5 ED visits downcoded because the record does not support the medical decision-making level',
      'Critical care billed without total time documented, or with time spent on separately billed procedures counted',
      'Claims denied as non-emergency based on the final diagnosis instead of the presenting symptoms',
      'ED visit billed with a laceration repair or other procedure without modifier 25',
    ],
    documentation: [
      'Medical decision-making that supports the level: problems addressed, data reviewed and the risk of management',
      'For critical care: total time, the critical illness or injury, and a note that procedure time was not counted',
      'Procedure notes with wound length, location and repair type, and a signed interpretation for every ECG billed',
    ],
    payerRules: [
      'Since 2023, ED visit levels 99281 to 99285 are chosen by medical decision-making only; time does not set the level.',
      'Medicare counts critical care differently from CPT: 99292 is billable only after 104 total minutes, while CPT allows it from 75 minutes.',
      'The prudent layperson standard requires most plans to cover emergency care based on the symptoms at arrival, not the final diagnosis, and the No Surprises Act limits patient cost-sharing for out-of-network emergency care.',
    ],
    denialCodes: ['co-50', 'co-4', 'co-97', 'co-16'],
    denialWhy: {
      'co-50': 'ED visits denied as not an emergency, judged on the final diagnosis',
      'co-4': 'Missing modifier 25 on an ED visit billed with a procedure, or missing FS on a split visit',
      'co-97': 'Procedures or ECG reads bundled into the ED visit or critical care',
      'co-16': 'Critical care claims missing time or other required details',
    },
    faqs: [
      { question: 'How is the ED visit level chosen?', answer: 'Since 2023, emergency department visits 99281 to 99285 are leveled by medical decision-making only: the number and complexity of problems, the data reviewed and the risk of management. Time spent does not determine the level.' },
      { question: 'Can an ED visit and critical care be billed on the same day?', answer: 'Yes, when the ED visit was provided before the patient became critically ill. Medicare has allowed both since 2023 when the record shows the earlier visit, with modifier 25 on the ED visit. Time for separately billed procedures is not counted toward critical care.' },
      { question: 'What should we do when a payer denies an ED claim as non-emergency?', answer: 'Appeal with the presenting symptoms and the record, citing the prudent layperson standard, which requires most plans to judge emergency coverage on the symptoms at arrival rather than the final diagnosis.' },
    ],
  },
  'plastic-surgery': {
    intro:
      'Plastic surgery billing starts by separating reconstructive work, which insurance may cover, from cosmetic work, which the patient pays for, so medical necessity evidence, prior authorization and the surgical global period drive most denials.',
    codes: [
      { code: '19318', desc: 'Breast reduction' },
      { code: '19357', desc: 'Tissue expander placement in breast reconstruction, including later expansions' },
      { code: '11970', desc: 'Replacement of a tissue expander with a permanent implant' },
      { code: '15823', desc: 'Upper eyelid blepharoplasty with excessive skin weighting down the lid' },
      { code: '15830', desc: 'Excision of excessive skin and subcutaneous tissue of the lower abdomen (panniculectomy)' },
      { code: '14000–14061', desc: 'Adjacent tissue transfer or rearrangement, by area and location' },
    ],
    modifiers: [
      { mod: '50 / RT / LT', use: 'Bilateral procedures, or the side treated, as the payer requires' },
      { mod: '58', use: 'Staged or related procedure during the global period, such as expander to implant exchange' },
      { mod: '51', use: 'Multiple procedures in the same operative session' },
    ],
    denials: [
      'Breast reduction, panniculectomy or blepharoplasty denied as cosmetic because photos, symptoms or test results do not meet the payer policy',
      'Surgery performed without prior authorization, or after the authorization expired',
      'Staged reconstruction billed in the global period without modifier 58',
      'Bilateral and multiple procedure reporting that does not match the payer format',
    ],
    documentation: [
      'Photographs and the functional problems the payer policy requires, such as visual field testing for blepharoplasty or skin breakdown and back pain history for reduction or panniculectomy',
      'For breast reduction: weight of tissue removed from each side, compared with the payer table',
      'An operative note listing each procedure, side, size and location, plus a signed financial agreement for any cosmetic part',
    ],
    payerRules: [
      'The Women’s Health and Cancer Rights Act requires group plans that cover mastectomy to cover reconstruction, surgery on the other breast for symmetry and prostheses.',
      'Many payers set a minimum tissue weight for breast reduction based on body surface area, often using the Schnur sliding scale.',
      'Cosmetic procedures are not covered, so the patient is billed directly under a written financial agreement signed before surgery.',
    ],
    denialCodes: ['co-50', 'co-197', 'co-96', 'co-97'],
    denialWhy: {
      'co-50': 'Reconstructive procedures judged cosmetic because the policy criteria were not documented',
      'co-197': 'Surgery done without a valid prior authorization',
      'co-96': 'Cosmetic procedures billed to insurance',
      'co-97': 'Staged or related procedures bundled into the global period',
    },
    faqs: [
      { question: 'Is breast reconstruction after mastectomy covered?', answer: 'Yes, for most group plans. The Women’s Health and Cancer Rights Act requires plans that cover mastectomy to cover reconstruction of the affected breast, surgery on the other breast for symmetry, and prostheses. Prior authorization is still often required.' },
      { question: 'Why is blepharoplasty denied as cosmetic?', answer: 'Payers cover upper eyelid surgery only when the excess skin blocks vision. Most policies require visual field testing with and without the lids taped and photographs. Without them, the claim is treated as cosmetic.' },
      { question: 'How is a staged expander to implant reconstruction billed?', answer: 'The expander placement is 19357. The later exchange for a permanent implant is 11970, billed with modifier 58 when it falls in the global period of the first surgery, so the payer sees it as planned and related.' },
    ],
  },
  pediatrics: {
    intro:
      'Pediatric billing is built on preventive visits, vaccines and developmental screenings, often on the same day as a sick visit, and on Medicaid and CHIP rules, so age-based codes, vaccine administration codes and same-day modifiers drive most denials.',
    codes: [
      { code: '99381–99385', desc: 'Preventive medicine visits, new patient, by age' },
      { code: '99391–99395', desc: 'Preventive medicine visits, established patient, by age' },
      { code: '90460', desc: 'Immunization administration through age 18 with counseling, first vaccine component' },
      { code: '90461', desc: 'Each additional vaccine component with counseling (add-on)' },
      { code: '96110', desc: 'Developmental screening with scoring and documentation, per standardized instrument' },
      { code: '96127', desc: 'Brief emotional or behavioral assessment, per standardized instrument' },
      { code: '99173', desc: 'Visual acuity screening, quantitative, both eyes' },
    ],
    modifiers: [
      { mod: '25', use: 'Problem-oriented visit billed on the same day as a well-child visit' },
      { mod: 'SL', use: 'State-supplied vaccine, such as Vaccines for Children stock, when the state Medicaid program requires it' },
      { mod: 'EP', use: 'EPSDT services under Medicaid, where the state requires it' },
    ],
    denials: [
      'Sick and well visits on the same day billed without modifier 25 or without separate documentation of the problem',
      '90460 billed when no physician or qualified provider counseled the family, or for a patient over 18',
      'Vaccines for Children vaccines billed with a product charge instead of the state rule',
      'Screenings billed above the payer frequency limit or without a named standardized instrument',
    ],
    documentation: [
      'Separate documentation of any problem addressed during the well-child visit',
      'Vaccine counseling by the physician or qualified provider, each vaccine component, and the Vaccine Information Statement given',
      'The name and score of every standardized screening instrument billed',
    ],
    payerRules: [
      'Under the Affordable Care Act, most plans cover the Bright Futures preventive services for children without cost-sharing.',
      'Medicaid EPSDT covers screening, diagnostic and treatment services for enrollees under 21, with state-specific billing rules.',
      'Vaccines for Children vaccines are free to the practice, so only administration is paid; each state sets how the product line is reported.',
    ],
    denialCodes: ['co-4', 'co-97', 'co-119', 'co-16'],
    denialWhy: {
      'co-4': 'Missing modifier 25 on a sick visit, or missing SL or EP where the state requires it',
      'co-97': 'Screening or vaccine counseling bundled into the preventive visit',
      'co-119': 'Preventive visits or screenings above the plan frequency limit',
      'co-16': 'Vaccine claims missing the NDC or other required details',
    },
    faqs: [
      { question: 'Can a sick visit and a well-child visit be billed on the same day?', answer: 'Yes, when a significant problem is addressed that needs work beyond the preventive visit. Bill the preventive code and the problem-oriented E/M with modifier 25, and document the problem separately. The family may owe cost-sharing for the sick portion.' },
      { question: 'What is the difference between 90460 and 90471?', answer: '90460 and 90461 are used for patients 18 and younger when a physician or qualified provider counsels the family, and are billed per vaccine component. 90471 and 90472 are used when there is no such counseling or the patient is older, and are billed per vaccine.' },
      { question: 'How are Vaccines for Children vaccines billed?', answer: 'The vaccine itself is free, so the practice bills the administration code. Depending on the state, the vaccine product code is reported at zero charge or with modifier SL. Follow the state Medicaid manual.' },
    ],
  },
  'allergy-immunology': {
    intro:
      'Allergy and immunology billing combines testing billed by the number of tests, allergen immunotherapy billed separately for injections and for preparing the extract, and high-cost biologics, so units, dose definitions and prior authorization drive most denials.',
    codes: [
      { code: '95004', desc: 'Percutaneous (prick or puncture) allergy tests, immediate reaction, by number of tests' },
      { code: '95024', desc: 'Intradermal allergy tests, immediate reaction, by number of tests' },
      { code: '95044', desc: 'Patch or application tests, by number of tests' },
      { code: '95115 / 95117', desc: 'Allergen immunotherapy injection, single injection or two or more injections (extract not included)' },
      { code: '95165', desc: 'Preparation of antigens for allergen immunotherapy, by number of doses' },
      { code: '95076', desc: 'Ingestion challenge test, initial 120 minutes' },
      { code: 'J2357', desc: 'Injection, omalizumab, 5 mg' },
    ],
    modifiers: [
      { mod: '25', use: 'Separately identifiable E/M on the same day as allergy testing or injections' },
      { mod: 'JW / JZ', use: 'Drug wastage reporting for single-dose biologics: JW for the discarded amount, JZ when nothing was discarded' },
      { mod: '59 / XU', use: 'Distinct service when a payer edit bundles two services that were separate' },
    ],
    denials: [
      '95165 doses counted by injection instead of the payer dose definition, or above the yearly limit',
      'Test units above payer limits or without a documented reason for each test type',
      'E/M billed with every injection visit without modifier 25 or separate work',
      'Biologics given without a current prior authorization',
    ],
    documentation: [
      'The number and type of tests performed, with the readings',
      'For immunotherapy: vial contents and dilutions, doses prepared, dose given and any reaction',
      'The history that justifies testing, and for biologics the dose, units given and units discarded',
    ],
    payerRules: [
      'Medicare counts a 95165 dose as a 1 cc aliquot from a single multidose vial, whatever amount is given to the patient.',
      'Medicare contractors and many plans limit the number and type of allergy tests and the number of immunotherapy doses covered each year.',
      'Biologics such as omalizumab usually need prior authorization, and some plans require them through a specialty pharmacy instead of buy-and-bill.',
    ],
    denialCodes: ['co-151', 'co-197', 'co-4', 'co-50'],
    denialWhy: {
      'co-151': 'Test units or immunotherapy doses above what the payer allows',
      'co-197': 'Biologics given without a current prior authorization',
      'co-4': 'Missing modifier 25 on E/M visits, or JW/JZ on biologics',
      'co-50': 'Testing where the documented history does not meet the coverage policy',
    },
    faqs: [
      { question: 'How are 95165 doses counted?', answer: 'For Medicare, one dose is a 1 cc aliquot from a single multidose vial, regardless of how much the patient receives at each injection. Bill the number of doses prepared. Commercial plans may use their own definition, so check each payer policy.' },
      { question: 'What is the difference between 95115 and 95117?', answer: '95115 is one allergen immunotherapy injection and 95117 is two or more injections on the same date. Neither includes the extract, which is billed with 95165 when the practice prepares it.' },
      { question: 'Can an E/M visit be billed with allergy testing?', answer: 'Yes, when the visit includes significant, separately identifiable work such as evaluating a new problem or changing treatment. Add modifier 25 to the E/M. Routine review before testing or an injection is not billed separately.' },
    ],
  },
  'general-surgery': {
    intro:
      'General surgery billing is shaped by the surgical global period, multiple procedure rules and modifiers for visits and returns to the operating room, so modifier choice and complete operative notes decide most payments and denials.',
    codes: [
      { code: '47562', desc: 'Laparoscopic cholecystectomy' },
      { code: '47563', desc: 'Laparoscopic cholecystectomy with cholangiography' },
      { code: '49650', desc: 'Laparoscopic inguinal hernia repair, initial' },
      { code: '49591–49596', desc: 'Initial anterior abdominal hernia repair, by total defect size and whether reducible or incarcerated' },
      { code: '44970', desc: 'Laparoscopic appendectomy' },
      { code: '19301', desc: 'Partial mastectomy (lumpectomy)' },
      { code: '10060', desc: 'Incision and drainage of abscess, simple or single' },
    ],
    modifiers: [
      { mod: '57', use: 'Decision for surgery made at an E/M visit the day before or the day of a major surgery' },
      { mod: '24', use: 'Unrelated E/M visit during the postoperative period' },
      { mod: '58 / 78 / 79', use: 'Staged or related procedure, unplanned return to the operating room, or unrelated procedure during the global period' },
      { mod: '80 / 82 / AS', use: 'Assistant at surgery, by a surgeon or by a PA or NP' },
    ],
    denials: [
      'E/M visits in the global period billed without modifier 57, 24 or 25',
      'Procedures in the global period billed without 58, 78 or 79',
      'Multiple procedures billed in the wrong order, or bundled under NCCI edits',
      'Assistant surgeon billed for a procedure the payer does not pay assistants for',
    ],
    documentation: [
      'An operative note listing each procedure, the approach (laparoscopic or open) and, for hernia repairs, the total defect size and mesh use',
      'The visit where the decision for surgery was made, documented as such',
      'The reason for any return to the operating room and whether it was planned or a complication',
    ],
    payerRules: [
      'Medicare sets a 0, 10 or 90 day global period for each procedure; a 90 day global includes the day before, the day of surgery and 90 days after.',
      'Under Medicare multiple procedure rules, the highest-valued procedure is paid at 100% and the others at 50%.',
      'The Medicare Physician Fee Schedule shows for each code whether an assistant at surgery is payable.',
    ],
    denialCodes: ['co-97', 'co-59', 'co-4', 'co-16'],
    denialWhy: {
      'co-97': 'Visits or procedures bundled into the surgical global period',
      'co-59': 'Payment reduced under multiple procedure rules',
      'co-4': 'Missing or wrong global period or assistant surgeon modifiers',
      'co-16': 'Hernia repair or other claims missing details such as defect size',
    },
    faqs: [
      { question: 'What is included in a 90 day surgical global period?', answer: 'The preoperative visit the day before or the day of surgery, the surgery, routine postoperative care and treatment of complications that do not need a return to the operating room, for 90 days. Unrelated visits and procedures are billed separately with the right modifier.' },
      { question: 'When is modifier 57 used instead of 25?', answer: 'Modifier 57 is used when the decision for a major surgery (90 day global) is made at the visit the day before or the day of surgery. Modifier 25 applies to a separate E/M on the same day as a minor procedure (0 or 10 day global).' },
      { question: 'How are anterior abdominal hernia repairs coded?', answer: 'Since 2023, open and laparoscopic repairs of ventral, umbilical, spigelian, incisional and similar hernias use 49591 to 49618, chosen by total defect size, whether the hernia is reducible or incarcerated, and whether it is initial or recurrent. Mesh placement is included. Inguinal hernia repairs keep their own codes.' },
    ],
  },
  'hematology-oncology': {
    intro:
      'Hematology and oncology billing pairs chemotherapy and infusion administration codes with drugs billed by HCPCS units, so infusion times, drug units and wastage, and prior authorization for each regimen drive most denials.',
    codes: [
      { code: '96413', desc: 'Chemotherapy administration, IV infusion, up to 1 hour, single or initial drug' },
      { code: '96415', desc: 'Chemotherapy IV infusion, each additional hour (add-on)' },
      { code: '96417', desc: 'Chemotherapy IV infusion, each additional sequential drug, up to 1 hour (add-on)' },
      { code: '96401', desc: 'Chemotherapy administration, subcutaneous or intramuscular, non-hormonal' },
      { code: '96365', desc: 'IV infusion for therapy or prophylaxis (not chemotherapy), initial, up to 1 hour' },
      { code: '96375', desc: 'Therapeutic IV push, each additional sequential new drug (add-on)' },
      { code: 'J9271', desc: 'Injection, pembrolizumab, 1 mg' },
    ],
    modifiers: [
      { mod: 'JW / JZ', use: 'Drug wastage from single-dose vials: JW for the discarded amount, JZ when nothing was discarded' },
      { mod: '25', use: 'Separately identifiable E/M on the same day as chemotherapy or infusion' },
      { mod: '59 / XU', use: 'Distinct infusion service through a separate access site or at a separate encounter' },
    ],
    denials: [
      'Drug units that do not match the HCPCS unit (for example 1 mg versus 10 mg), or a missing or invalid NDC',
      'A regimen given without prior authorization, or a drug used for a diagnosis the policy does not cover',
      'More than one initial administration code per encounter, or missing start and stop times',
      'E/M visits on chemotherapy days billed without modifier 25',
    ],
    documentation: [
      'Start and stop times for every infusion and the time of every push',
      'Each drug, dose, NDC, units given and units discarded',
      'Diagnosis and staging that support the regimen, and the prior authorization number',
    ],
    payerRules: [
      'Medicare covers off-label use of anticancer drugs when the use is supported by recognized compendia such as NCCN.',
      'Medicare requires JW or JZ on Part B drugs from single-dose containers, with JZ required since July 2023 when nothing is discarded.',
      'Only one initial administration service is billed per encounter, chosen by the hierarchy chemotherapy, then therapeutic infusion, then hydration.',
    ],
    denialCodes: ['co-197', 'co-50', 'co-16', 'co-4'],
    denialWhy: {
      'co-197': 'Chemotherapy or immunotherapy given without a current prior authorization',
      'co-50': 'Drug used for a diagnosis that the policy or compendia do not support',
      'co-16': 'Drug claims with a missing or invalid NDC or units',
      'co-4': 'Missing JW/JZ or modifier 25, or wrong administration code sequence',
    },
    faqs: [
      { question: 'How is chemotherapy administration coded when several drugs are given?', answer: 'Bill one initial service per encounter, chosen by the hierarchy: chemotherapy first, then therapeutic infusions, then hydration. The first chemotherapy infusion is 96413, extra hours are 96415, and each additional sequential drug is 96417. Start and stop times must support each code.' },
      { question: 'What are the JW and JZ modifiers?', answer: 'They report drug wastage from single-dose containers. JW goes on a separate line for the amount discarded, and JZ shows that nothing was discarded. Medicare requires one of them on Part B drugs from single-dose vials.' },
      { question: 'Do chemotherapy drugs need prior authorization?', answer: 'Most commercial and Medicare Advantage plans require prior authorization for chemotherapy and immunotherapy, often per regimen and renewed at set intervals. Checking the authorization before each cycle prevents most denials.' },
    ],
  },
  'reproductive-endocrinology': {
    intro:
      'Reproductive endocrinology billing depends on what each patient’s plan covers: many plans exclude or cap infertility treatment, state mandates differ, and the same cycle can mix covered diagnostic work with self-pay treatment, so benefit checks and diagnosis coding drive most denials.',
    codes: [
      { code: '58970', desc: 'Follicle puncture for oocyte retrieval, any method' },
      { code: '58974', desc: 'Embryo transfer, intrauterine' },
      { code: '89250', desc: 'Culture of oocytes or embryos, less than 4 days' },
      { code: '89280 / 89281', desc: 'Assisted oocyte fertilization (ICSI), 10 oocytes or fewer / more than 10 oocytes' },
      { code: '58322', desc: 'Artificial insemination, intrauterine' },
      { code: '76830', desc: 'Transvaginal ultrasound' },
      { code: '58340', desc: 'Catheterization and saline or contrast introduction for sonohysterography or hysterosalpingography' },
    ],
    modifiers: [
      { mod: '26 / TC', use: 'Split billing when the physician only interprets an ultrasound or imaging study ([modifier 26 vs TC guide](/blog/modifier-26-and-tc-professional-vs-technical-component))' },
      { mod: '25', use: 'Separately identifiable E/M on the same day as a procedure' },
      { mod: '52 / 53', use: 'Reduced or discontinued procedure, such as a cycle stopped before retrieval or transfer' },
    ],
    denials: [
      'Treatment billed to a plan that excludes infertility, or after the lifetime benefit maximum is used',
      'Diagnostic services denied because an infertility diagnosis code triggered the plan exclusion',
      'IVF cycles started without the prior authorization the plan or state mandate requires',
      'Embryology lab services billed by the wrong entity or without the oocyte or embryo counts',
    ],
    documentation: [
      'The infertility diagnosis and its duration, as the plan or state mandate defines it, plus any underlying condition',
      'Cycle records: monitoring ultrasounds, oocytes retrieved, oocytes fertilized and embryos transferred',
      'Benefit verification results and signed financial agreements for any self-pay part of the cycle',
    ],
    payerRules: [
      'Coverage depends on state mandates: some states require insurers to cover infertility diagnosis and treatment, some including IVF, but self-funded employer plans are exempt from state mandates.',
      'Many plans cap infertility benefits with a lifetime dollar or cycle maximum.',
      'Diagnostic testing may be covered even when treatment is excluded, so the underlying condition, such as polycystic ovary syndrome or endometriosis, should be coded when documented.',
    ],
    denialCodes: ['co-96', 'co-119', 'co-197', 'co-50'],
    denialWhy: {
      'co-96': 'Infertility treatment billed to a plan that excludes it',
      'co-119': 'Cycles billed after the lifetime benefit maximum was reached',
      'co-197': 'IVF or medications started without prior authorization',
      'co-50': 'Diagnostic services where the diagnosis on the claim does not meet the policy',
    },
    faqs: [
      { question: 'Is IVF covered by insurance?', answer: 'It depends on the plan and the state. Some states require fully insured plans to cover IVF, others only diagnosis or limited treatment, and self-funded employer plans are exempt from state mandates. Verify benefits, limits and authorization rules before each cycle.' },
      { question: 'How is ICSI billed?', answer: 'Intracytoplasmic sperm injection is billed with 89280 when 10 or fewer oocytes are injected and 89281 when more than 10 are injected. Embryo culture is billed separately, for example 89250 for less than 4 days.' },
      { question: 'Why are infertility diagnostic tests denied?', answer: 'Plans that exclude infertility often deny any claim with an infertility diagnosis code, even for covered testing. When the provider documents an underlying condition, such as polycystic ovary syndrome or a tubal problem, code that condition so the claim reflects the medical reason for the test.' },
    ],
  },
  'nurse-practitioner': {
    intro:
      'Nurse practitioner billing depends on whose name goes on the claim: services billed under the NP’s own NPI are paid at a lower Medicare rate, incident-to and split or shared visits have strict rules, and every payer must credential the NP, so enrollment and billing-provider choice drive most denials.',
    codes: [
      { code: '99202–99215', desc: 'New and established patient office visits (E/M)' },
      { code: 'G2211', desc: 'Visit complexity add-on for ongoing care of a serious or complex condition (Medicare)' },
      { code: '99495 / 99496', desc: 'Transitional care management, moderate or high complexity' },
      { code: '99497', desc: 'Advance care planning, first 30 minutes' },
      { code: 'G0438 / G0439', desc: 'Annual wellness visit, initial or subsequent (Medicare)' },
      { code: '99490', desc: 'Chronic care management, first 20 minutes of clinical staff time in a month' },
    ],
    modifiers: [
      { mod: 'FS', use: 'Split (or shared) visit in a facility setting, billed by the practitioner who did the substantive portion' },
      { mod: 'AS', use: 'Nurse practitioner, physician assistant or clinical nurse specialist assisting at surgery' },
      { mod: '25', use: 'Separately identifiable E/M on the same day as a procedure or wellness visit' },
    ],
    denials: [
      'Claims under the NP’s NPI before the NP is credentialed or enrolled with the payer',
      'Incident-to billing under the physician when the rules were not met, such as a new patient or a new problem',
      'Split or shared visits billed under the wrong practitioner or without modifier FS',
      'Services outside the NP’s state scope of practice or the payer’s policy',
    ],
    documentation: [
      'Who performed each part of the visit, and for split or shared visits who did the substantive portion',
      'For incident-to: the physician’s initial visit and plan of care, and a supervising physician present in the office suite',
      'Time for time-based services such as advance care planning and chronic care management',
    ],
    payerRules: [
      'Medicare pays nurse practitioners billing under their own NPI at 85% of the physician fee schedule amount.',
      'Incident-to billing at 100% applies only in the office setting, for an established plan of care, with direct physician supervision; it does not apply in hospitals.',
      'Commercial plans and Medicaid set their own credentialing rules, and NP scope of practice differs by state.',
    ],
    denialCodes: ['co-16', 'co-4', 'co-119', 'co-97'],
    denialWhy: {
      'co-16': 'Claims with missing or wrong rendering or billing provider details',
      'co-4': 'Missing FS on split or shared visits, or 25 on same-day services',
      'co-119': 'Wellness visits or care management billed above the plan limit',
      'co-97': 'Services bundled into another visit or the global period',
    },
    faqs: [
      { question: 'Can nurse practitioners bill under their own NPI?', answer: 'Yes. Once enrolled with the payer, an NP can bill under their own NPI. Medicare pays 85% of the physician fee schedule amount. Commercial and Medicaid rates and credentialing rules vary by plan and state.' },
      { question: 'What is incident-to billing?', answer: 'Incident-to lets an NP’s service in the office be billed under the supervising physician’s NPI at 100% of the fee schedule. The physician must have seen the patient first and set the plan of care, the NP must follow it, and a physician must be in the office suite. New patients and new problems do not qualify.' },
      { question: 'What is a split or shared visit?', answer: 'A visit in a hospital or other facility performed jointly by a physician and an NP or PA in the same group. It is billed with modifier FS under the practitioner who performed the substantive portion, as defined by the current Medicare rules.' },
    ],
  },
  'laboratory-billing': {
    intro:
      'Laboratory billing is high volume and low value per claim. Payment depends on details: the CLIA certificate number and type, the right modifier for waived and reference lab tests, and an ordering diagnosis that meets the coverage policy. Medicare pays most tests from the Clinical Laboratory Fee Schedule, not the physician fee schedule.',
    codes: [
      { code: '36415', desc: 'Collection of venous blood by venipuncture' },
      { code: '80048 / 80053', desc: 'Basic metabolic panel / comprehensive metabolic panel' },
      { code: '80061', desc: 'Lipid panel' },
      { code: '83036', desc: 'Hemoglobin A1c' },
      { code: '85025', desc: 'Complete blood count (CBC) with automated differential' },
      { code: '81002', desc: 'Urinalysis, non-automated, without microscopy' },
      { code: '87880', desc: 'Rapid strep (group A streptococcus) antigen test' },
      { code: '80305–80307', desc: 'Presumptive drug class screening, by method' },
      { code: 'G0480–G0483', desc: 'Definitive drug testing (Medicare), by number of drug classes' },
    ],
    modifiers: [
      { mod: 'QW', use: 'CLIA-waived test, required by Medicare and many payers on waived tests such as rapid strep and some urinalysis codes' },
      { mod: '90', use: 'Test sent to and performed by an outside reference laboratory' },
      { mod: '91', use: 'Repeat clinical lab test on the same day to get a new result (not for confirming a result or fixing an error)' },
      { mod: 'GA', use: 'A signed ABN is on file for a test Medicare may not cover' },
    ],
    denials: [
      'Missing or invalid CLIA number on the claim, or a test outside the CLIA certificate type',
      'Waived tests billed without modifier QW',
      'Diagnosis codes that do not meet a Medicare lab NCD or the payer coverage policy',
      'Panel components billed separately instead of the panel code',
      'Molecular tests billed without the payer registration or test identifier the payer requires',
    ],
    documentation: [
      'A signed order (or documented intent to order) from the treating provider for every test',
      'The diagnosis that supports each test, carried from the order to the claim',
      'The CLIA number and certificate type for the lab that performed the test',
      'A signed ABN when the test may not be covered for the diagnosis or frequency',
    ],
    payerRules: [
      'Medicare requires the performing lab\'s CLIA number on claims for lab tests, and denies tests that the lab\'s CLIA certificate does not cover.',
      'Medicare pays clinical lab tests from the Clinical Laboratory Fee Schedule (CLFS), with rates based on private payer data reported under PAMA.',
      'Medicare has national coverage determinations (NCDs) for common lab tests such as lipid testing, HbA1c and blood counts, with covered diagnosis lists and frequency limits.',
      'Several Medicare contractors use the MolDX program for molecular diagnostic tests, which requires test registration before claims are paid.',
    ],
    denialCodes: ['co-b7', 'co-16', 'co-50', 'co-4'],
    denialWhy: {
      'co-b7': 'Test not covered by the lab\'s CLIA certificate on the date of service',
      'co-16': 'Missing CLIA number, ordering provider or other required claim data',
      'co-50': 'Diagnosis does not meet the lab NCD or the payer coverage policy',
      'co-4': 'Missing QW on a waived test, or a wrong 90 or 91 modifier',
    },
    faqs: [
      { question: 'What are laboratory billing services?', answer: 'Laboratory billing services cover coding lab tests, adding CLIA numbers and modifiers, checking medical necessity, sending claims, posting payments and working denials for clinical labs, physician office labs and reference labs.' },
      { question: 'Why do lab claims need a CLIA number?', answer: 'Medicare and many payers require the CLIA number of the lab that performed the test. Without it, or when the test is outside the lab\'s CLIA certificate type, the claim is rejected or denied, often with B7 or CO-16.' },
      { question: 'When is modifier QW used?', answer: 'Modifier QW tells the payer the test is CLIA-waived. Medicare requires it on many waived tests, such as rapid strep tests, when performed by a lab with a certificate of waiver.' },
      { question: 'What is the difference between modifier 90 and 91?', answer: 'Modifier 90 means the test was performed by an outside reference lab. Modifier 91 means the same test was repeated on the same day to get a new result, not to confirm a result or fix an error.' },
      { question: 'How is drug testing billed?', answer: 'Presumptive drug screens use 80305–80307, based on the method. Definitive drug testing uses 80320–80377 for most payers and G0480–G0483 for Medicare, based on the number of drug classes tested. Payers often limit frequency and require the order to explain the medical need.' },
    ],
  },
  'urgent-care': {
    intro:
      'Urgent care billing changes by payer. Some commercial and Medicaid plans pay a flat case rate under S9083, some pay S9088 on top of the visit, and others pay E/M and procedure codes like an office. Medicare does not pay S codes, and many visits combine an E/M with in-house labs, X-rays, injections or wound repair on the same day.',
    codes: [
      { code: '99202–99215', desc: 'New and established patient office or outpatient visits (E/M)' },
      { code: 'S9083', desc: 'Global fee for urgent care centers (used by some commercial and Medicaid payers)' },
      { code: 'S9088', desc: 'Services provided in an urgent care center, billed in addition to the service code' },
      { code: '99051', desc: 'Service during regularly scheduled evening, weekend or holiday hours' },
      { code: '12001–12007', desc: 'Simple repair of superficial wounds by total length' },
      { code: '96372', desc: 'Therapeutic, prophylactic or diagnostic injection, intramuscular or subcutaneous' },
      { code: '87880 / 87804', desc: 'Rapid strep antigen test / influenza immunoassay' },
      { code: '71046', desc: 'Chest X-ray, 2 views' },
    ],
    modifiers: [
      { mod: '25', use: 'Significant, separately identifiable E/M on the same day as a procedure such as wound repair or an injection' },
      { mod: 'QW', use: 'CLIA-waived in-house tests such as rapid strep and flu' },
      { mod: '26 / TC', use: 'X-ray split when an outside radiologist reads the image taken at the center' },
      { mod: '59 / XS', use: 'Distinct procedure on a separate site, such as two wound repairs on different body areas' },
    ],
    denials: [
      'E/M on the same day as a procedure without modifier 25',
      'S9083 or S9088 billed to a payer that does not accept them, including Medicare',
      'Place of service on the claim does not match the payer contract (for example POS 11 vs POS 20)',
      'After-hours code 99051 billed to a payer that bundles it',
      'Waived in-house tests billed without QW or without the CLIA number',
    ],
    documentation: [
      'Chief complaint, history, exam and medical decision making that support the E/M level',
      'A separate note for each procedure, with wound length, site and repair type',
      'Lab and X-ray orders and results, and who interpreted the X-ray',
      'Visit time and date when after-hours codes are billed',
    ],
    payerRules: [
      'Medicare does not pay HCPCS S codes; bill Medicare with E/M and procedure codes.',
      'Payer contracts decide whether an urgent care center bills S9083, S9088, or E/M and procedure codes, so each payer needs its own billing setup.',
      'POS 20 (urgent care facility) is the CMS place of service code for urgent care, but some payers require the office POS 11 by contract.',
      'Plans often set a separate urgent care copay, so checking benefits at check-in prevents patient balance surprises.',
    ],
    denialCodes: ['co-4', 'co-97', 'co-5', 'co-16'],
    denialWhy: {
      'co-4': 'Missing modifier 25 on the E/M with a same-day procedure, or missing QW on a waived test',
      'co-97': 'After-hours codes or S9088 bundled into the visit by the payer',
      'co-5': 'Place of service on the claim does not match the payer contract or the code billed',
      'co-16': 'Missing CLIA number, referring provider or other required data',
    },
    faqs: [
      { question: 'What are urgent care billing services?', answer: 'Urgent care billing services cover eligibility checks, coding visits and procedures, sending claims with the right payer setup, posting payments and working denials for urgent care centers and walk-in clinics.' },
      { question: 'What is S9083 and who pays it?', answer: 'S9083 is a HCPCS code for a global urgent care center fee. Some commercial and Medicaid plans pay it as a flat case rate by contract. Medicare does not pay S codes, so Medicare visits are billed with E/M and procedure codes.' },
      { question: 'Which place of service code is used for urgent care?', answer: 'POS 20 is the CMS code for an urgent care facility. Some payers require POS 11 (office) under their contract, so the POS should follow each payer\'s rules.' },
      { question: 'When is modifier 25 needed in urgent care?', answer: 'Add modifier 25 to the E/M when the provider does a significant, separately documented evaluation on the same day as a procedure such as wound repair, an injection or splinting.' },
      { question: 'Can urgent care centers bill after-hours codes?', answer: 'Some payers pay 99051 for services during regularly scheduled evening, weekend or holiday hours, while others bundle it. Check each payer\'s policy before billing it.' },
    ],
  },
  'dental-billing': {
    intro:
      'Dental billing uses CDT codes from the American Dental Association, not CPT, and is sent on the ADA claim form or the 837D. Dental plans pay within annual maximums and frequency limits, and many major services need X-rays, perio charting or a narrative. Some dental services, such as oral surgery after an injury, are billed to the patient\'s medical plan with CPT and ICD-10 codes instead.',
    codes: [
      { code: 'D0120', desc: 'Periodic oral evaluation, established patient' },
      { code: 'D0140', desc: 'Limited oral evaluation, problem focused' },
      { code: 'D0150', desc: 'Comprehensive oral evaluation, new or established patient' },
      { code: 'D0210', desc: 'Intraoral complete series of radiographic images' },
      { code: 'D0274', desc: 'Bitewings, four radiographic images' },
      { code: 'D1110 / D1120', desc: 'Prophylaxis, adult / child' },
      { code: 'D4341 / D4342', desc: 'Periodontal scaling and root planing, four or more teeth / one to three teeth, per quadrant' },
      { code: 'D2740', desc: 'Crown, porcelain/ceramic' },
      { code: 'D3330', desc: 'Endodontic therapy, molar tooth (excluding final restoration)' },
      { code: 'D7140', desc: 'Extraction, erupted tooth or exposed root' },
    ],
    modifiersTitle: 'Claim details that matter',
    modifiers: [
      { mod: 'Tooth and surface', use: 'Tooth number and surfaces for restorations, crowns, endodontics and extractions; a missing or wrong tooth number is a common rejection' },
      { mod: 'Quadrant or arch', use: 'Quadrant for scaling and root planing, arch for dentures and some appliances' },
      { mod: 'Attachments', use: 'Pre-operative X-rays, perio charting with pocket depths, or intraoral photos when the plan asks for them' },
      { mod: 'Narrative', use: 'A short clinical reason for crowns, buildups, replacements and anything outside the plan\'s usual frequency' },
    ],
    denials: [
      'Frequency limits, such as cleanings, bitewings or full-mouth X-rays billed sooner than the plan allows',
      'Annual maximum reached, so the plan stops paying for the year',
      'Crowns and scaling and root planing sent without X-rays, perio charting or a narrative',
      'Alternate benefit: a posterior composite paid at the amalgam rate, with the difference left to the patient',
      'Missing tooth clause or waiting periods on new dental plans',
    ],
    documentation: [
      'Clinical notes with tooth numbers, surfaces and the reason for treatment',
      'Dated X-rays and, for periodontal care, a full perio chart with pocket depths',
      'Signed treatment plan and financial agreement for the patient\'s share',
      'Pre-treatment estimate (predetermination) results for major work when the plan offers one',
    ],
    payerRules: [
      'Dental plans set frequency limits per code, for example on cleanings, exams and X-rays, which vary by plan.',
      'Most dental plans have an annual maximum and may have waiting periods for basic and major services.',
      'Many plans apply an alternate benefit (least expensive alternative treatment) and pay a lower-cost option, such as amalgam instead of a posterior composite.',
      'Medical plans may cover some dental-related care, such as treatment after an accident or oral surgery, when billed with CPT and ICD-10 codes on a CMS-1500 claim.',
    ],
    denialCodes: ['co-119', 'co-151', 'co-16', 'co-50'],
    denialWhy: {
      'co-119': 'Annual dental maximum reached for the benefit year',
      'co-151': 'Cleanings, exams or X-rays billed more often than the plan frequency allows',
      'co-16': 'Missing tooth number, surface, X-ray or narrative',
      'co-50': 'Scaling and root planing or a crown not supported by the X-rays or perio chart',
    },
    faqs: [
      { question: 'What are dental billing services?', answer: 'Dental billing services cover insurance verification, CDT coding, sending claims with X-rays and narratives, posting payments, working denials and following up on unpaid claims for dental practices.' },
      { question: 'What is the difference between CDT and CPT codes?', answer: 'CDT codes are published by the American Dental Association and are used on dental claims. CPT codes are published by the AMA and are used on medical claims. Some dental-related care is billed to medical plans with CPT and ICD-10 codes.' },
      { question: 'Why do dental claims for crowns get denied?', answer: 'Common reasons are a missing pre-operative X-ray or narrative, a replacement within the plan\'s replacement limit (often several years), a missing tooth clause, or a plan that downgrades the crown under an alternate benefit.' },
      { question: 'When can dental procedures be billed to medical insurance?', answer: 'Medical plans may cover dental-related care such as treatment after an accident, oral surgery, biopsies or oral appliances for sleep apnea, depending on the plan. These are billed with CPT or HCPCS and ICD-10 codes on a CMS-1500 claim.' },
      { question: 'What does scaling and root planing need for approval?', answer: 'Most plans want a full perio chart showing pocket depths, current X-rays showing bone loss, and the quadrants treated. D4341 is for four or more teeth in a quadrant and D4342 for one to three teeth.' },
    ],
  },
  'physical-therapy': {
    intro:
      'Physical therapy billing is built on timed CPT codes, so units, minutes and the plan of care decide payment. Medicare counts units under the 8-minute rule, requires modifier GP on therapy services, and needs modifier KX once yearly therapy costs pass the CMS threshold. Commercial plans add visit limits and authorizations.',
    codes: [
      { code: '97161 / 97162 / 97163', desc: 'Physical therapy evaluation, low / moderate / high complexity' },
      { code: '97164', desc: 'Physical therapy re-evaluation' },
      { code: '97110', desc: 'Therapeutic exercise, each 15 minutes' },
      { code: '97112', desc: 'Neuromuscular re-education, each 15 minutes' },
      { code: '97116', desc: 'Gait training, each 15 minutes' },
      { code: '97140', desc: 'Manual therapy techniques, each 15 minutes' },
      { code: '97530', desc: 'Therapeutic activities, each 15 minutes' },
      { code: 'G0283', desc: 'Unattended electrical stimulation (Medicare)' },
    ],
    modifiers: [
      { mod: 'GP', use: 'Services delivered under an outpatient physical therapy plan of care; required by Medicare on every therapy line' },
      { mod: 'KX', use: 'Therapy is medically necessary above the yearly Medicare threshold amount, with documentation to support it' },
      { mod: 'CQ', use: 'Service furnished in whole or in part by a physical therapist assistant; Medicare pays these at a reduced rate' },
      { mod: '59 / XU', use: 'Separate time intervals when NCCI pairs codes such as 97530 and 97140 on the same day' },
    ],
    denials: [
      'Units that do not match the timed minutes under the 8-minute rule',
      'Missing GP, KX or CQ modifiers on Medicare claims',
      'Visits past the authorized number or the plan\'s yearly visit limit',
      'No signed or certified plan of care, or a recertification that was missed',
      'NCCI pairs such as 97530 and 97140 billed without modifier 59 or XU',
    ],
    documentation: [
      'Initial evaluation with measurable goals, and a plan of care signed by the physician or NPP',
      'Total timed minutes and minutes per code for each visit',
      'Progress reports at least every 10 treatment days for Medicare patients',
      'Recertification of the plan of care when it changes or at least every 90 days',
    ],
    payerRules: [
      'Medicare counts timed units with the 8-minute rule: a unit needs at least 8 minutes, and units are based on total timed minutes for the visit.',
      'Medicare requires modifier KX once a patient\'s yearly therapy costs pass the CMS threshold amount, and claims above a higher level may be reviewed.',
      'Medicare pays services by a physical therapist assistant (modifier CQ) at a reduced rate.',
      'Commercial and Medicaid plans often require prior authorization and set visit limits per year or per condition.',
    ],
    denialCodes: ['co-198', 'co-4', 'co-97', 'co-50'],
    denialWhy: {
      'co-198': 'Visits past the number the authorization approved',
      'co-4': 'Missing GP, KX or CQ modifier',
      'co-97': '97530 and 97140, or other NCCI pairs, bundled on the same day',
      'co-50': 'Plan of care or progress notes do not show skilled therapy is still needed',
    },
    faqs: [
      { question: 'What are physical therapy billing services?', answer: 'Physical therapy billing services cover eligibility and authorization checks, CPT coding with timed units and modifiers, sending claims, posting payments and working denials for outpatient physical therapy practices.' },
      { question: 'What is the 8-minute rule in physical therapy billing?', answer: 'Medicare bills timed codes in 15-minute units, and a unit counts only when at least 8 minutes are provided. Units are based on the total timed minutes in the visit, so the minutes per code must be documented.' },
      { question: 'When is modifier KX used?', answer: 'Medicare requires KX when a patient\'s yearly therapy costs pass the CMS threshold amount and the services are still medically necessary. Without KX, claims above the threshold are denied.' },
      { question: 'What does modifier CQ mean?', answer: 'CQ shows the service was furnished in whole or in part by a physical therapist assistant. Medicare pays these services at a reduced rate.' },
      { question: 'Why are 97530 and 97140 denied together?', answer: 'NCCI pairs these codes on the same day. They can be paid together when they are done in separate time intervals, documented separately and billed with modifier 59 or XU.' },
    ],
  },
}
