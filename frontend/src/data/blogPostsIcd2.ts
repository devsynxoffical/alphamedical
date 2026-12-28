// ICD-10-CM articles for schizophrenia, alcohol use disorder and opioid use
// disorder (keyword research 24 Dec 2026: "icd 10 code for schizophrenia"
// 2,900, "f10.20" 2,400, "icd 10 code for opioid use disorder" 1,300 US
// searches a month). Not covered by the earlier ICD-10 series.
//
// Codes checked against the FY2027 ICD-10-CM code set (effective October 1,
// 2026); no FY2027 changes were found for F10, F11 or F20. Re-check after each
// October update. Diagnosis must always come from the treating clinician's
// documentation; these articles explain coding, not diagnosis.
import type { BlogPost } from './blogPosts'

const CDC_ICD10CM_GUIDELINES = {
  label: 'CDC/NCHS: ICD-10-CM Official Guidelines for Coding and Reporting, FY2027',
  url: 'https://ftp.cdc.gov/pub/Health_Statistics/NCHS/Publications/ICD10CM/2027/ICD-10-CM-October-1-2026-FY27-Guidelines.pdf',
}
const CMS_ICD10 = { label: 'CMS: ICD-10 code sets and annual updates', url: 'https://www.cms.gov/medicare/coding-billing/icd-10-codes' }
const APA_DSM = { label: 'American Psychiatric Association: DSM-5-TR', url: 'https://www.psychiatry.org/psychiatrists/practice/dsm' }
const NIMH_SCZ = { label: 'NIMH: Schizophrenia', url: 'https://www.nimh.nih.gov/health/topics/schizophrenia' }
const NIAAA_AUD = { label: 'NIAAA: Understanding alcohol use disorder', url: 'https://www.niaaa.nih.gov/publications/brochures-and-fact-sheets/understanding-alcohol-use-disorder' }
const NIDA_OPIOIDS = { label: 'NIDA: Opioids', url: 'https://nida.nih.gov/research-topics/opioids' }

export const icdPosts2: BlogPost[] = [
  {
    slug: 'what-is-the-icd-10-code-for-schizophrenia',
    datePublished: '2026-12-28',
    category: 'Coding',
    codeSetChecked: 'FY2027 ICD-10-CM code set (effective October 1, 2026)',
    title: 'What Is the ICD-10 Code for Schizophrenia? F20.0 to F20.9 and Related Codes',
    seoTitle: 'Schizophrenia ICD-10 Code: F20.9, F20.0, F25 Explained',
    seoDescription:
      'ICD-10-CM codes for schizophrenia: F20.9 and the F20.0-F20.89 subtypes, schizoaffective disorder (F25), other psychotic disorders (F21-F29), DSM-5-TR mapping and billing tips.',
    excerpt:
      'Schizophrenia is coded in ICD-10-CM category F20. Which code to use when the note follows DSM-5-TR, how F20 differs from F25 and F29, and claim tips.',
    references: [CDC_ICD10CM_GUIDELINES, CMS_ICD10, APA_DSM, NIMH_SCZ],
    intro: [
      'Short answer: schizophrenia is coded in ICD-10-CM category F20. F20.9 (schizophrenia, unspecified) is the code most often used, because DSM-5-TR no longer divides schizophrenia into subtypes and maps the diagnosis to F20.9. ICD-10-CM still has subtype codes, such as F20.0 (paranoid schizophrenia), which can be used when the clinician documents the subtype. Category F20 itself is not billable; every claim needs a code with a fourth character (and F20.81 or F20.89 a fifth).',
      'Schizophrenia sits in the block F20–F29 (schizophrenia, schizotypal, delusional and other non-mood psychotic disorders), next to schizoaffective disorder (F25) and unspecified psychosis (F29). Picking the right one depends on what the clinician documents, not on the medication or the setting.',
    ],
    sections: [
      {
        heading: 'Schizophrenia ICD-10-CM codes',
        table: {
          caption: 'ICD-10-CM category F20 (schizophrenia)',
          head: ['Code', 'ICD-10-CM description', 'Notes'],
          rows: [
            ['F20.0', 'Paranoid schizophrenia', 'Subtype documented by the clinician'],
            ['F20.1', 'Disorganized schizophrenia', 'Subtype documented by the clinician'],
            ['F20.2', 'Catatonic schizophrenia', 'Subtype documented by the clinician'],
            ['F20.3', 'Undifferentiated schizophrenia', 'Subtype documented by the clinician'],
            ['F20.5', 'Residual schizophrenia', 'Subtype documented by the clinician'],
            ['F20.81', 'Schizophreniform disorder', 'Symptoms present for less than six months'],
            ['F20.89', 'Other schizophrenia', 'Other specified form'],
            ['F20.9', 'Schizophrenia, unspecified', 'The DSM-5-TR schizophrenia diagnosis maps here'],
          ],
        },
        paragraphs: ['There is no F20.4 (post-schizophrenic depression) or F20.6 (simple schizophrenia) in ICD-10-CM; those codes exist in the WHO ICD-10 but not in the U.S. clinical modification, so do not copy them from international references.'],
      },
      {
        heading: 'F20 vs F25 vs F29: related psychotic disorder codes',
        table: {
          caption: 'Psychotic disorders often confused with schizophrenia',
          head: ['Code', 'Condition', 'How it differs'],
          rows: [
            ['F25.0', 'Schizoaffective disorder, bipolar type', 'Psychotic symptoms plus manic episodes'],
            ['F25.1', 'Schizoaffective disorder, depressive type', 'Psychotic symptoms plus major depressive episodes only'],
            ['F25.9', 'Schizoaffective disorder, unspecified', 'Type not documented'],
            ['F21', 'Schizotypal disorder', 'A personality pattern, without sustained psychosis'],
            ['F22', 'Delusional disorder', 'Delusions without the other symptoms of schizophrenia'],
            ['F23', 'Brief psychotic disorder', 'Psychosis lasting less than one month'],
            ['F29', 'Unspecified psychosis not due to a substance or known physiological condition', 'Psychosis documented without a specific diagnosis yet'],
          ],
        },
        paragraphs: [
          'Psychosis caused by a substance or a medical condition is not coded in F20–F29. Substance-induced psychotic disorder is coded in the substance category (for example F10.259 or F11.259), and psychosis due to a medical condition is coded F06.2 or F06.0 with the condition coded first.',
          'Depression with psychotic features is a mood disorder, coded in the [depression codes](/blog/what-is-the-icd-10-code-for-depression) (for example F32.3 or F33.3), and bipolar disorder with psychotic features is in the [bipolar codes](/blog/what-is-the-icd-10-code-for-bipolar-disorder).',
        ],
      },
      {
        heading: 'Coding tips',
        bullets: [
          'Code from the clinician\'s diagnosis. "Rule out schizophrenia" or "possible schizophrenia" is not coded in outpatient settings; code the symptoms or F29 if the clinician documents unspecified psychosis.',
          'Use a subtype code only when the clinician documents the subtype. A DSM-5-TR diagnosis of schizophrenia without a subtype is F20.9.',
          'Schizophreniform disorder (F20.81) is used while symptoms have lasted less than six months; when the clinician later diagnoses schizophrenia, update the code.',
          'Code tobacco, alcohol or other substance use disorders separately when documented; they are common and affect care planning.',
          'For long-term antipsychotic monitoring, Z79.899 (other long-term drug therapy) can be added as a secondary code.',
        ],
      },
      {
        heading: 'Billing services for patients with schizophrenia',
        bullets: [
          'The intake assessment is usually [CPT 90791 or 90792](/cpt-codes/90791); 90792 when the clinician provides medical services such as medication management.',
          'Medication management visits are billed with E/M codes; see [99213 vs 99214 vs 99215](/cpt-codes/99213-vs-99214-vs-99215). Managing antipsychotics with monitoring for side effects often supports moderate or high medical decision making.',
          'Long-acting injectable antipsychotics are billed with the drug\'s HCPCS J-code and units plus the injection administration code (often 96372). Check the payer\'s rules for who may bill the drug and whether prior authorization is needed.',
          'Psychotherapy and psychotherapy add-on codes (90833, 90836, 90838) can be billed with a same-day E/M when the documentation shows separate time.',
        ],
      },
    ],
    related: [
      { label: 'Psychiatry billing services', path: '/specialties/psychiatry' },
      { label: 'CPT 90791: psychiatric diagnostic evaluation', path: '/cpt-codes/90791' },
      { label: 'ICD-10 codes for bipolar disorder', path: '/blog/what-is-the-icd-10-code-for-bipolar-disorder' },
      { label: 'ICD-10 codes for depression', path: '/blog/what-is-the-icd-10-code-for-depression' },
      { label: 'CO-11 denial: diagnosis inconsistent with procedure', path: '/denial-codes/co-11' },
    ],
    faqs: [
      { question: 'What is the ICD-10 code for schizophrenia?', answer: 'Schizophrenia is coded in ICD-10-CM category F20. F20.9 (schizophrenia, unspecified) is the most common code and is the code DSM-5-TR maps schizophrenia to. Subtype codes such as F20.0 (paranoid schizophrenia) are used when the clinician documents the subtype.' },
      { question: 'What is F20.9?', answer: 'F20.9 is schizophrenia, unspecified. It is used when the clinician diagnoses schizophrenia without documenting a subtype, which is the usual case because DSM-5-TR dropped the subtypes.' },
      { question: 'What is the ICD-10 code for paranoid schizophrenia?', answer: 'F20.0, paranoid schizophrenia. Use it only when the clinician documents the paranoid subtype.' },
      { question: 'What is the difference between F20 and F25?', answer: 'F20 is schizophrenia. F25 is schizoaffective disorder, in which psychotic symptoms occur together with major mood episodes: F25.0 for the bipolar type and F25.1 for the depressive type.' },
      { question: 'What is the ICD-10 code for unspecified psychosis?', answer: 'F29, unspecified psychosis not due to a substance or known physiological condition. It is used when psychosis is documented without a more specific diagnosis.' },
      { question: 'Is F20 a billable code?', answer: 'No. F20 is a category. Claims need a complete code such as F20.0, F20.81 or F20.9.' },
    ],
    closing: [
      'Most schizophrenia claims use F20.9, but the codes around it (F20.81, F25, F29 and substance-induced psychosis) are where errors happen. Code exactly what the clinician documents, update the code as the diagnosis changes, and link it to every service on the claim.',
    ],
  },
  {
    slug: 'icd-10-code-for-alcohol-use-disorder-f10-20',
    datePublished: '2026-12-28',
    category: 'Coding',
    codeSetChecked: 'FY2027 ICD-10-CM code set (effective October 1, 2026)',
    title: 'ICD-10 Code for Alcohol Use Disorder: F10.20, F10.10 and the DSM-5-TR Mapping',
    seoTitle: 'F10.20 ICD-10 Code: Alcohol Use Disorder Codes Explained',
    seoDescription:
      'F10.20 and other ICD-10-CM codes for alcohol use disorder: mild (F10.10), moderate or severe (F10.20), remission (F10.11, F10.21), withdrawal and the coding hierarchy.',
    excerpt:
      'F10.20 means alcohol dependence, uncomplicated. How DSM-5-TR severity maps to F10.10 and F10.20, remission and withdrawal codes, and the use-abuse-dependence hierarchy.',
    references: [CDC_ICD10CM_GUIDELINES, CMS_ICD10, APA_DSM, NIAAA_AUD],
    intro: [
      'Short answer: F10.20 is the ICD-10-CM code for alcohol dependence, uncomplicated. Because DSM-5-TR uses one diagnosis, alcohol use disorder, graded by severity, a moderate or severe alcohol use disorder is coded F10.20 and a mild alcohol use disorder is coded F10.10 (alcohol abuse, uncomplicated). In early or sustained remission, the codes are F10.21 (moderate or severe) and F10.11 (mild).',
      'Category F10 also has codes for intoxication, withdrawal and alcohol-induced disorders. Those combination codes replace the "uncomplicated" code: a patient with moderate alcohol use disorder in withdrawal is coded F10.230, not F10.20 plus a withdrawal code.',
    ],
    sections: [
      {
        heading: 'DSM-5-TR severity to ICD-10-CM code',
        table: {
          caption: 'Alcohol use disorder: DSM-5-TR to ICD-10-CM',
          head: ['DSM-5-TR diagnosis', 'ICD-10-CM code', 'ICD-10-CM description'],
          rows: [
            ['Alcohol use disorder, mild', 'F10.10', 'Alcohol abuse, uncomplicated'],
            ['Alcohol use disorder, mild, in early or sustained remission', 'F10.11', 'Alcohol abuse, in remission'],
            ['Alcohol use disorder, moderate', 'F10.20', 'Alcohol dependence, uncomplicated'],
            ['Alcohol use disorder, severe', 'F10.20', 'Alcohol dependence, uncomplicated'],
            ['Alcohol use disorder, moderate or severe, in early or sustained remission', 'F10.21', 'Alcohol dependence, in remission'],
          ],
        },
        paragraphs: ['DSM-5-TR grades severity by the number of criteria met in the past 12 months: 2–3 is mild, 4–5 moderate and 6 or more severe. The clinician\'s documented severity decides the code.'],
      },
      {
        heading: 'Withdrawal, intoxication and other F10 codes',
        table: {
          caption: 'Common F10 combination codes (dependence)',
          head: ['Code', 'Description'],
          rows: [
            ['F10.220', 'Alcohol dependence with intoxication, uncomplicated'],
            ['F10.230', 'Alcohol dependence with withdrawal, uncomplicated'],
            ['F10.231', 'Alcohol dependence with withdrawal delirium'],
            ['F10.239', 'Alcohol dependence with withdrawal, unspecified'],
            ['F10.24', 'Alcohol dependence with alcohol-induced mood disorder'],
            ['F10.259', 'Alcohol dependence with alcohol-induced psychotic disorder, unspecified'],
            ['F10.29', 'Alcohol dependence with unspecified alcohol-induced disorder'],
          ],
        },
        paragraphs: ['The same structure exists for abuse (F10.1-) and for use, unspecified (F10.9-). Use the combination code that matches what the clinician documents; do not add F10.20 next to it.'],
      },
      {
        heading: 'The use, abuse and dependence hierarchy',
        bullets: [
          'When the record documents more than one of use, abuse and dependence for the same substance, code only one, following the official guidelines: dependence over abuse, and abuse over use.',
          'Use codes (F10.9-) are assigned only when the clinician documents that the use is linked to a substance-related disorder or a medical condition; do not code casual drinking.',
          'Code remission (F10.11, F10.21) only when the clinician documents remission. "History of alcohol use disorder" alone is not enough.',
          'For alcohol use in pregnancy, a code from O99.31 comes first, with an F10 code for the manifestation.',
          'Blood alcohol level codes (Y90.-) can be added as secondary codes when documented.',
        ],
      },
      {
        heading: 'Billing alcohol use disorder services',
        bullets: [
          'Screening and brief intervention: CPT 99408 (15–30 minutes) or 99409 (over 30 minutes); Medicare uses G0396, G0397 or G2011 by time.',
          'Assessment and treatment by behavioral health clinicians: [90791](/cpt-codes/90791) for the evaluation and psychotherapy codes for therapy; many Medicaid plans use HCPCS H codes such as H0001 (alcohol and/or drug assessment).',
          'Medication management (for example naltrexone or acamprosate) is billed with E/M codes; see [99213 vs 99214 vs 99215](/cpt-codes/99213-vs-99214-vs-99215).',
          'Substance use disorder records have extra privacy rules (42 CFR Part 2) for many programs; share claims data only as those rules allow.',
        ],
      },
    ],
    related: [
      { label: 'ICD-10 codes for opioid use disorder', path: '/blog/icd-10-code-for-opioid-use-disorder' },
      { label: 'Mental health and behavioral health billing', path: '/specialties/mental-health-counseling' },
      { label: 'CPT 90791: psychiatric diagnostic evaluation', path: '/cpt-codes/90791' },
      { label: 'ICD-10 codes for depression', path: '/blog/what-is-the-icd-10-code-for-depression' },
      { label: 'CO-11 denial: diagnosis inconsistent with procedure', path: '/denial-codes/co-11' },
    ],
    faqs: [
      { question: 'What is ICD-10 code F10.20?', answer: 'F10.20 is alcohol dependence, uncomplicated. It is used for a DSM-5-TR diagnosis of moderate or severe alcohol use disorder without intoxication, withdrawal or another alcohol-induced disorder.' },
      { question: 'What is the ICD-10 code for mild alcohol use disorder?', answer: 'F10.10, alcohol abuse, uncomplicated. DSM-5-TR maps a mild alcohol use disorder to the abuse code.' },
      { question: 'What is the ICD-10 code for alcohol use disorder in remission?', answer: 'F10.21 for moderate or severe alcohol use disorder in early or sustained remission, and F10.11 for mild alcohol use disorder in remission.' },
      { question: 'What is the ICD-10 code for alcohol withdrawal?', answer: 'With dependence, F10.230 (withdrawal, uncomplicated), F10.231 (with withdrawal delirium), F10.232 (with perceptual disturbance) or F10.239 (unspecified). These replace F10.20; do not report both.' },
      { question: 'What is the difference between F10.10 and F10.20?', answer: 'F10.10 is alcohol abuse, uncomplicated, used for mild alcohol use disorder. F10.20 is alcohol dependence, uncomplicated, used for moderate or severe alcohol use disorder.' },
      { question: 'Can F10.20 and F10.10 be coded together?', answer: 'No. When abuse and dependence are both documented, the guidelines say to code only the dependence code.' },
    ],
    closing: [
      'For alcohol use disorder, the code follows the clinician\'s severity and course: F10.10 or F10.20 when active, F10.11 or F10.21 in remission, and a combination code when withdrawal, intoxication or an alcohol-induced disorder is present.',
    ],
  },
  {
    slug: 'icd-10-code-for-opioid-use-disorder',
    datePublished: '2026-12-28',
    category: 'Coding',
    codeSetChecked: 'FY2027 ICD-10-CM code set (effective October 1, 2026)',
    title: 'ICD-10 Code for Opioid Use Disorder: F11.20, F11.10, Remission and Withdrawal',
    seoTitle: 'Opioid Use Disorder ICD-10: F11.20, F11.10, F11.21',
    seoDescription:
      'ICD-10-CM codes for opioid use disorder: F11.20, F11.10, remission codes, withdrawal (F11.23, F11.13), Z79.891 vs F11 for pain patients, and OUD treatment billing.',
    excerpt:
      'How to code opioid use disorder in ICD-10-CM: DSM-5-TR severity mapping, remission and withdrawal codes, when Z79.891 is used instead, and billing for OUD treatment.',
    references: [CDC_ICD10CM_GUIDELINES, CMS_ICD10, APA_DSM, NIDA_OPIOIDS],
    intro: [
      'Short answer: opioid use disorder is coded in ICD-10-CM category F11. A moderate or severe opioid use disorder is coded F11.20 (opioid dependence, uncomplicated), and a mild one F11.10 (opioid abuse, uncomplicated). In early or sustained remission, use F11.21 or F11.11. When withdrawal is documented, a combination code such as F11.23 (opioid dependence with withdrawal) replaces the uncomplicated code.',
      'The most common error is coding opioid use disorder for a patient who takes prescribed opioids for pain without a use disorder. That patient is coded Z79.891 (long-term current use of opiate analgesic), not F11.',
    ],
    sections: [
      {
        heading: 'Opioid use disorder ICD-10-CM codes',
        table: {
          caption: 'Opioid use disorder: DSM-5-TR to ICD-10-CM',
          head: ['Situation documented', 'ICD-10-CM code', 'Description'],
          rows: [
            ['Opioid use disorder, mild', 'F11.10', 'Opioid abuse, uncomplicated'],
            ['Mild, in early or sustained remission', 'F11.11', 'Opioid abuse, in remission'],
            ['Opioid use disorder, moderate or severe', 'F11.20', 'Opioid dependence, uncomplicated'],
            ['Moderate or severe, in early or sustained remission', 'F11.21', 'Opioid dependence, in remission'],
            ['Moderate or severe, with withdrawal', 'F11.23', 'Opioid dependence with withdrawal'],
            ['Mild, with withdrawal', 'F11.13', 'Opioid abuse with withdrawal'],
            ['Moderate or severe, with intoxication', 'F11.220–F11.229', 'Opioid dependence with intoxication, by type'],
          ],
        },
      },
      {
        heading: 'F11 vs Z79.891: pain patients on prescribed opioids',
        table: {
          caption: 'Choosing between F11 and Z79.891',
          head: ['Patient', 'Code'],
          rows: [
            ['Takes prescribed opioids for chronic pain as directed, no use disorder documented', 'Z79.891 (with the pain diagnosis)'],
            ['Takes prescribed opioids and the clinician diagnoses opioid use disorder', 'F11.- (the Z79.891 code is not needed for the use disorder)'],
            ['Physiological dependence or tolerance only, from appropriate medical use', 'Not opioid use disorder; DSM-5-TR does not count tolerance or withdrawal from prescribed use toward the diagnosis'],
          ],
        },
        paragraphs: ['See our [pain management billing](/specialties/pain-management) page for how practices document long-term opioid therapy and drug testing.'],
      },
      {
        heading: 'Remission and maintenance treatment',
        bullets: [
          'Code remission (F11.11, F11.21) only when the clinician documents early or sustained remission.',
          'DSM-5-TR adds "on maintenance therapy" as a separate specifier for patients taking an agonist such as methadone or buprenorphine. Follow the clinician\'s documented diagnosis and remission status; being on medication does not by itself mean remission.',
          'Follow the same hierarchy as for alcohol: code dependence over abuse, and abuse over use, when more than one is documented for opioids.',
          'Code other substances separately when documented, for example F10.20 for a co-occurring [alcohol use disorder](/blog/icd-10-code-for-alcohol-use-disorder-f10-20).',
        ],
      },
      {
        heading: 'Billing opioid use disorder treatment',
        bullets: [
          'Office-based treatment with buprenorphine is billed with E/M visits ([99213 vs 99214 vs 99215](/cpt-codes/99213-vs-99214-vs-99215)) or, for Medicare, the office-based OUD treatment bundle codes G2086–G2088.',
          'Opioid treatment programs (OTPs) bill Medicare weekly bundles in the G2067–G2080 range; many Medicaid plans use H0020 for methadone services.',
          'Behavioral health intake and therapy use [90791](/cpt-codes/90791) and psychotherapy codes, with the F11 code linked.',
          'Many substance use disorder programs must follow 42 CFR Part 2 for records and claims data, which is stricter than HIPAA.',
          'Payers often require prior authorization for some OUD medications; a missing authorization leads to [CO-197](/denial-codes/co-197).',
        ],
      },
    ],
    related: [
      { label: 'ICD-10 codes for alcohol use disorder (F10.20)', path: '/blog/icd-10-code-for-alcohol-use-disorder-f10-20' },
      { label: 'Pain management billing', path: '/specialties/pain-management' },
      { label: 'Psychiatry billing services', path: '/specialties/psychiatry' },
      { label: 'CPT 90791: psychiatric diagnostic evaluation', path: '/cpt-codes/90791' },
      { label: 'CO-197 denial: authorization missing', path: '/denial-codes/co-197' },
    ],
    faqs: [
      { question: 'What is the ICD-10 code for opioid use disorder?', answer: 'Opioid use disorder is coded in category F11. F11.20 (opioid dependence, uncomplicated) is used for moderate or severe opioid use disorder and F11.10 (opioid abuse, uncomplicated) for mild.' },
      { question: 'What is F11.20?', answer: 'F11.20 is opioid dependence, uncomplicated. It is the code for a DSM-5-TR diagnosis of moderate or severe opioid use disorder without withdrawal, intoxication or another opioid-induced disorder.' },
      { question: 'What is the ICD-10 code for opioid use disorder in remission?', answer: 'F11.21 for moderate or severe opioid use disorder in early or sustained remission, and F11.11 for mild opioid use disorder in remission.' },
      { question: 'What is the ICD-10 code for opioid withdrawal?', answer: 'F11.23 for opioid dependence with withdrawal and F11.13 for opioid abuse with withdrawal. These combination codes replace the uncomplicated code.' },
      { question: 'What is the difference between F11.20 and Z79.891?', answer: 'F11.20 is opioid use disorder (dependence). Z79.891 is long-term current use of an opiate analgesic, used for patients who take prescribed opioids for pain without a use disorder.' },
      { question: 'Is a patient on buprenorphine coded as in remission?', answer: 'Not automatically. Use a remission code only when the clinician documents early or sustained remission; maintenance therapy is a separate DSM-5-TR specifier.' },
    ],
    closing: [
      'Opioid use disorder coding comes down to three questions the clinician\'s note must answer: what is the severity, is the patient in remission, and is there withdrawal or intoxication. Answer those, keep Z79.891 for pain patients without a use disorder, and the code follows.',
    ],
  },
]
