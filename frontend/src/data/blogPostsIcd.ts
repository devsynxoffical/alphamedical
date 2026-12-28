// ICD-10-CM behavioral health articles (depression, PTSD). Written because the
// ADHD and anxiety code articles are the site's top pages in Search Console, so
// the same searcher intent for related behavioral health codes is proven.
//
// ICD-10-CM codes are revised every October 1. The codes below were checked
// against the code set in effect from October 1, 2026 (FY2027). Re-check the
// CMS/CDC files after each annual update and bump dateModified.
import type { BlogPost } from './blogPosts'

const CDC_ICD10CM_GUIDELINES = {
  label: 'CDC/NCHS: ICD-10-CM Official Guidelines for Coding and Reporting, FY2027',
  url: 'https://ftp.cdc.gov/pub/Health_Statistics/NCHS/Publications/ICD10CM/2027/ICD-10-CM-October-1-2026-FY27-Guidelines.pdf',
}
const CMS_ICD10 = { label: 'CMS: ICD-10 code sets and annual updates', url: 'https://www.cms.gov/medicare/coding-billing/icd-10-codes' }
const APA_DSM = { label: 'American Psychiatric Association: DSM-5-TR', url: 'https://www.psychiatry.org/psychiatrists/practice/dsm' }
const NHLBI_INSOMNIA = { label: 'NIH NHLBI: Insomnia', url: 'https://www.nhlbi.nih.gov/health/insomnia' }
const X12_CARC = { label: 'X12: Claim Adjustment Reason Codes (CARC)', url: 'https://x12.org/codes/claim-adjustment-reason-codes' }

export const icdPosts: BlogPost[] = [
  {
    slug: 'what-is-the-icd-10-code-for-depression',
    codeSetChecked: 'FY2027 ICD-10-CM code set (effective October 1, 2026)',
    datePublished: '2026-11-25',
    dateModified: '2026-12-03',
    category: 'Coding',
    title: 'What Is the ICD-10 Code for Depression? F32, F33 and F32.A',
    seoTitle: 'ICD-10 Code for Depression: F32.A, F32.9, F33 and F34.1',
    seoDescription:
      'Depression NOS is F32.A; MDD single episode unspecified is F32.9. F32 and F33 codes by severity and remission, F34.1 dysthymia, and claim denials.',
    excerpt:
      'Depression is coded by episode, severity and remission status. The F32, F33 and F34.1 codes, how they map to DSM-5-TR, and the errors behind depression claim denials.',
    intro: [
      'Short answer: depression that is documented without any further detail ("depression" or "depressive disorder NOS") is F32.A, depression, unspecified. Major depressive disorder is coded in category F32 for a single episode and F33 for recurrent episodes, with the fourth and fifth characters showing severity and remission status. F32.9 is major depressive disorder, single episode, unspecified. Persistent depressive disorder (dysthymia) is F34.1.',
      'The right code depends on three facts the clinician documents: whether this is a single or recurrent episode, how severe the current episode is, and whether the patient is in partial or full remission. This guide covers each code, the DSM-5-TR crosswalk, related codes for mixed anxiety and depression, adjustment disorder, postpartum depression and depression due to a medical condition, screening codes, and the claim problems behind most depression denials. Codes are revised every October 1, so always check the current CMS/CDC code files.',
    ],
    sections: [
      {
        heading: 'F32: major depressive disorder, single episode',
        paragraphs: [
          'Category F32 sits in the block F30-F39, mood [affective] disorders. F32 by itself is a category heading and is not billable; the claim needs the full code:',
        ],
        table: {
          caption: 'Major depressive disorder, single episode, and other F32 codes, with the matching DSM-5-TR diagnosis',
          head: ['Code', 'ICD-10-CM description', 'DSM-5-TR diagnosis', 'Use when the record documents'],
          rows: [
            ['F32.0', 'Major depressive disorder, single episode, mild', 'MDD, single episode, mild', 'First episode, mild severity'],
            ['F32.1', 'Major depressive disorder, single episode, moderate', 'MDD, single episode, moderate', 'First episode, moderate severity'],
            ['F32.2', 'Major depressive disorder, single episode, severe without psychotic features', 'MDD, single episode, severe', 'First episode, severe, no psychotic features'],
            ['F32.3', 'Major depressive disorder, single episode, severe with psychotic features', 'MDD, single episode, with psychotic features', 'First episode with psychotic features'],
            ['F32.4', 'Major depressive disorder, single episode, in partial remission', 'MDD, single episode, in partial remission', 'Symptoms reduced but criteria not fully gone'],
            ['F32.5', 'Major depressive disorder, single episode, in full remission', 'MDD, single episode, in full remission', 'No significant symptoms for the remission period'],
            ['F32.81', 'Premenstrual dysphoric disorder', 'Premenstrual dysphoric disorder', 'PMDD (Excludes1: premenstrual tension syndrome, N94.3)'],
            ['F32.89', 'Other specified depressive episodes', 'Other specified depressive disorder', 'A specified depressive presentation that does not meet full MDD criteria, with the reason documented'],
            ['F32.9', 'Major depressive disorder, single episode, unspecified', 'MDD, single episode, unspecified', 'MDD diagnosed but severity not documented'],
            ['F32.A', 'Depression, unspecified', 'Unspecified depressive disorder', 'Depression documented without an MDD diagnosis (depression NOS)'],
          ],
        },
      },
      {
        heading: 'F33: major depressive disorder, recurrent',
        paragraphs: [
          'F33.4 alone is a subcategory and is not billable; it needs the fifth character.',
        ],
        table: {
          caption: 'Major depressive disorder, recurrent (F33), with the matching DSM-5-TR diagnosis',
          head: ['Code', 'ICD-10-CM description', 'DSM-5-TR diagnosis', 'Use when the record documents'],
          rows: [
            ['F33.0', 'Major depressive disorder, recurrent, mild', 'MDD, recurrent episode, mild', 'Two or more episodes, current episode mild'],
            ['F33.1', 'Major depressive disorder, recurrent, moderate', 'MDD, recurrent episode, moderate', 'Two or more episodes, current episode moderate'],
            ['F33.2', 'Major depressive disorder, recurrent severe without psychotic features', 'MDD, recurrent episode, severe', 'Current episode severe, no psychotic features'],
            ['F33.3', 'Major depressive disorder, recurrent, severe with psychotic symptoms', 'MDD, recurrent episode, with psychotic features', 'Current episode with psychotic features'],
            ['F33.40', 'Major depressive disorder, recurrent, in remission, unspecified', 'None', 'Remission documented without partial or full'],
            ['F33.41', 'Major depressive disorder, recurrent, in partial remission', 'MDD, recurrent episode, in partial remission', 'Partial remission documented'],
            ['F33.42', 'Major depressive disorder, recurrent, in full remission', 'MDD, recurrent episode, in full remission', 'Full remission documented'],
            ['F33.8', 'Other recurrent depressive disorders', 'None', 'Other specified recurrent depressive disorder'],
            ['F33.9', 'Major depressive disorder, recurrent, unspecified', 'MDD, recurrent episode, unspecified', 'Recurrent MDD with severity not documented'],
          ],
        },
      },
      {
        heading: 'How episode, severity and remission drive the code',
        paragraphs: [
          'Think of the code as answering three questions in order. First, is this the first episode (F32) or has the patient had more than one (F33)? Second, if the patient is currently in an episode, is it mild, moderate or severe, and are psychotic features present? Third, if the patient is no longer in an episode, is the remission partial or full?',
          'A patient with a second major depressive episode of moderate severity is F33.1, not F32.1. A patient whose recurrent depression has resolved but who still has a few symptoms is F33.41. When the note says "major depressive disorder" with no episode, severity or remission detail, the code falls back to F32.9 for a single episode or F33.9 for recurrent. Those defaults are legitimate, but they tell the payer very little.',
        ],
      },
      {
        heading: 'F32.A vs. F32.9: they are not interchangeable',
        paragraphs: [
          'F32.A was added to ICD-10-CM on October 1, 2021. Before then, "depression" with no other detail indexed to F32.9, which meant patients without a major depressive disorder diagnosis were coded as having one. Now, depression NOS goes to F32.A, and F32.9 is reserved for major depressive disorder, single episode, when the severity is not documented.',
          'Pick the code that matches the diagnosis the provider actually wrote. If the assessment says "depression," use F32.A. If it says "major depressive disorder" and gives no further detail, use F32.9. Some quality measures and payer policies count only major depression codes, so using one for the other can affect both reporting and payment.',
        ],
      },
      {
        heading: 'Matching DSM-5-TR diagnoses to ICD-10-CM codes',
        paragraphs: [
          'Clinicians diagnose with DSM-5-TR, which uses the same ICD-10-CM codes on the claim. The most common crosswalks:',
        ],
        bullets: [
          'Major depressive disorder, single or recurrent episode, with severity and remission specifiers: the matching F32.0-F32.5 or F33.0-F33.42 code.',
          'Persistent depressive disorder: F34.1 (the ICD-10-CM title is dysthymic disorder; dysthymia and persistent depressive disorder are inclusion terms).',
          'Premenstrual dysphoric disorder: F32.81.',
          'Other specified depressive disorder: F32.89.',
          'Unspecified depressive disorder: F32.A (APA updated this from F32.9 in its October 2021 coding update).',
          'Depressive disorder due to another medical condition: F06.31 (with depressive features) or F06.32 (with major depressive-like episode), with the medical condition coded as well.',
          'Peripartum onset is a DSM-5-TR specifier for major depressive disorder, not a separate DSM diagnosis. See the postpartum section below for the ICD-10-CM side.',
        ],
      },
      {
        heading: 'Related codes coded outside F32 and F33',
        bullets: [
          'F34.1 - Dysthymic disorder, for depressed mood that is persistent over a long period. It has an Excludes2 note for anxiety depression that is mild or not persistent (F41.8).',
          'F41.8 - Other specified anxiety disorders. "Mixed anxiety and depressive disorder" indexes here in the U.S. code set. F41.2 is a WHO ICD-10 code and is not valid in ICD-10-CM, so a claim with F41.2 will be rejected. If the patient meets criteria for both a full anxiety disorder and a depressive disorder, code each one instead.',
          'F43.21 - Adjustment disorder with depressed mood, when symptoms follow an identifiable stressor and the clinician diagnoses an adjustment disorder rather than a depressive disorder.',
          'F06.31 and F06.32 - Mood disorder due to known physiological condition, with depressive features or with a major depressive-like episode. Code the underlying condition (for example hypothyroidism) first.',
          'F53.0 - Postpartum depression. It sits in category F53 (mental and behavioral disorders associated with the puerperium, not elsewhere classified) and has Excludes1 notes for mood disorders with psychotic features and for postpartum dysphoria (O90.6). Postpartum psychosis is F53.1.',
        ],
      },
      {
        heading: 'Screening codes: Z13.31 and Z13.32',
        bullets: [
          'Z13.31 - Encounter for screening for depression, for example a PHQ-9 given to a patient with no depression diagnosis at an annual visit.',
          'Z13.32 - Encounter for screening for maternal depression, used when a mother is screened, for example during prenatal or postpartum care. Some claim edits treat it as a female-only code, so check how your payer applies it when the screening happens at an infant visit.',
          'If the screen is positive and the provider diagnoses depression at the same visit, report the F code for the diagnosis.',
        ],
      },
      {
        heading: 'Documentation that supports a depression code',
        bullets: [
          'Single or recurrent episode, stated in the assessment.',
          'Current severity (mild, moderate, severe) and whether psychotic features are present, or remission status (partial or full).',
          'Measurement scores such as the PHQ-9 at intake and follow-up, which show both severity and response to treatment.',
          'Suicide risk assessment and safety planning when applicable.',
          'Coexisting conditions that were evaluated or treated, such as anxiety, ADHD or substance use.',
          'The treatment plan: medication management, psychotherapy, follow-up interval and goals. For psychotherapy (CPT 90832, 90834, 90837), record start and stop times or total time.',
          'An updated diagnosis whenever severity or remission status changes. A patient who started at F33.2 and improved should not still be billed as F33.2 a year later.',
        ],
      },
      {
        heading: 'Common depression claim denials and how to avoid them',
        bullets: [
          'Unspecified codes for ongoing psychotherapy: months of sessions billed under F32.A or F32.9 are more likely to draw medical-necessity reviews and are harder to defend on appeal than a specific diagnosis with a documented treatment plan.',
          'Mismatched severity: the claim says F32.0 (mild) while the note describes severe symptoms and a high PHQ-9 score, or the reverse. Reviewers compare the code with the record.',
          'Wrong episode category: billing F32 for a patient whose history shows prior episodes. Recurrent depression belongs in F33.',
          'Truncated or invalid codes: billing F32, F33 or F33.4 without the required characters, or using F41.2. Expect a rejection or a denial such as CARC 146 (diagnosis invalid for the date of service) or CARC 16 (claim lacks information or has billing errors).',
          'Diagnosis does not support the procedure: CARC 11, "the diagnosis is inconsistent with the procedure," for example a screening Z code linked to a psychotherapy code.',
        ],
      },
    ],
    faqs: [
      { question: 'What is the ICD-10 code for depression?', answer: 'Depression documented without further detail (depression NOS) is F32.A, depression, unspecified. Major depressive disorder is coded in F32 (single episode) or F33 (recurrent), with codes for severity and remission, for example F32.1 or F33.41.' },
      { question: 'What is the difference between F32.9 and F32.A?', answer: 'F32.9 is major depressive disorder, single episode, unspecified: the provider diagnosed major depressive disorder but did not document severity. F32.A is depression, unspecified, used when the provider documents depression without diagnosing major depressive disorder.' },
      { question: 'What is the ICD-10 code for recurrent major depressive disorder?', answer: 'Recurrent major depressive disorder is coded in category F33: F33.0 mild, F33.1 moderate, F33.2 severe without psychotic features, F33.3 severe with psychotic symptoms, F33.41 partial remission, F33.42 full remission and F33.9 unspecified.' },
      { question: 'What is the ICD-10 code for persistent depressive disorder (dysthymia)?', answer: 'Persistent depressive disorder is F34.1. The ICD-10-CM title is dysthymic disorder, and persistent depressive disorder is listed as an inclusion term.' },
      { question: 'What is the ICD-10 code for anxiety and depression?', answer: 'Mixed anxiety and depressive disorder, where neither condition meets full criteria, indexes to F41.8 in ICD-10-CM. F41.2 is not a valid U.S. code. If both a full anxiety disorder and a depressive disorder are diagnosed, code each one separately.' },
      { question: 'What is the ICD-10 code for depression screening?', answer: 'Screening for depression in a patient without a diagnosis is Z13.31, encounter for screening for depression. Maternal depression screening is Z13.32. If the screen leads to a diagnosis, report the F code.' },
    ],
    closing: [
      'Depression coding has more moving parts than most behavioral health diagnoses: episode, severity and remission all change the code, and F32.A and F32.9 are easy to mix up. Most denials come from codes that were never updated after the first visit, or that do not match what the note describes.',
      'Alpha Medi Assist\'s certified coders review psychiatry and counseling documentation before claims go out, so the diagnosis on the claim matches the record and supports the service billed.',
    ],
    related: [
      { label: 'ICD-10 code for alcohol use disorder (F10.20)', path: '/blog/icd-10-code-for-alcohol-use-disorder-f10-20' },
      { label: 'CPT 90791: psychiatric diagnostic evaluation', path: '/cpt-codes/90791' },
      { label: 'ICD-10 codes for insomnia', path: '/blog/what-is-the-icd-10-code-for-insomnia' },
      { label: 'ICD-10 code for bipolar disorder', path: '/blog/what-is-the-icd-10-code-for-bipolar-disorder' },
      { label: 'Psychiatry billing services', path: '/specialties/psychiatry' },
      { label: 'Mental health counseling billing', path: '/specialties/mental-health-counseling' },
      { label: 'Medical coding services', path: '/medical-coding-services' },
      { label: 'ICD-10 codes for anxiety', path: '/blog/what-is-the-icd-10-code-for-anxiety' },
      { label: 'ICD-10 codes for ADHD', path: '/blog/what-is-the-icd-10-code-for-adhd' },
      { label: 'Denial code CO-11: diagnosis inconsistent with procedure', path: '/denial-codes/co-11' },
      { label: 'Denial code CO-16: claim lacks information', path: '/denial-codes/co-16' },
    ],
    references: [
      CDC_ICD10CM_GUIDELINES,
      CMS_ICD10,
      { label: 'NIMH: Depression', url: 'https://www.nimh.nih.gov/health/topics/depression' },
      APA_DSM,
      { label: 'American Psychiatric Association: 2021 DSM-5 coding updates', url: 'https://www.psychiatry.org/psychiatrists/practice/dsm/updates-to-dsm/coding-updates/2021-coding-updates' },
      X12_CARC,
    ],
  },
  {
    slug: 'what-is-the-icd-10-code-for-ptsd',
    codeSetChecked: 'FY2027 ICD-10-CM code set (effective October 1, 2026)',
    datePublished: '2026-11-25',
    dateModified: '2026-12-03',
    category: 'Coding',
    title: 'What Is the ICD-10 Code for PTSD? F43.10, F43.11, F43.12',
    seoTitle: 'ICD-10 Code for PTSD: F43.10, F43.11, F43.12 and F43.0',
    seoDescription:
      'PTSD is F43.10 (unspecified), F43.11 (acute) or F43.12 (chronic). Acute stress reaction, prolonged grief, complex PTSD, trauma history and denials.',
    excerpt:
      'The PTSD codes in ICD-10-CM subcategory F43.1, how acute and chronic are documented, related stress and adjustment codes, complex PTSD, and how to avoid denials.',
    intro: [
      'Short answer: post-traumatic stress disorder is coded in ICD-10-CM subcategory F43.1. Use F43.10 for PTSD, unspecified, F43.11 for acute PTSD and F43.12 for chronic PTSD. F43.1 by itself is not billable; the claim needs the fifth character.',
      'PTSD sits in category F43, reaction to severe stress, and adjustment disorders, alongside acute stress reaction, prolonged grief disorder and adjustment disorders. This guide covers each code, how acute and chronic are usually documented, the DSM-5-TR crosswalk, how complex PTSD is handled in the U.S. code set, trauma history Z codes, and the claim problems behind most PTSD-related denials. Codes are revised every October 1, so always check the current CMS/CDC code files.',
    ],
    sections: [
      {
        heading: 'PTSD and stress-related codes at a glance (category F43)',
        paragraphs: [
          'F43, F43.1, F43.2 and F43.8 are headings and are not billable; the claim needs one of the codes below.',
        ],
        table: {
          caption: 'PTSD and stress-related codes in ICD-10-CM category F43, with the matching DSM-5-TR diagnosis',
          head: ['Code', 'ICD-10-CM description', 'DSM-5-TR diagnosis', 'Use when the record documents'],
          rows: [
            ['F43.0', 'Acute stress reaction', 'Acute stress disorder', 'Symptoms within the first month after a traumatic event'],
            ['F43.10', 'Post-traumatic stress disorder, unspecified', 'Posttraumatic stress disorder', 'PTSD without acute or chronic documented'],
            ['F43.11', 'Post-traumatic stress disorder, acute', 'None (DSM-5-TR uses F43.10)', 'Acute PTSD documented'],
            ['F43.12', 'Post-traumatic stress disorder, chronic', 'None (DSM-5-TR uses F43.10)', 'Chronic PTSD documented, with symptom duration'],
            ['F43.20 to F43.29', 'Adjustment disorders, by subtype', 'Adjustment disorders', 'Stressor-related symptoms that do not meet PTSD criteria (subtypes listed below)'],
            ['F43.81', 'Prolonged grief disorder', 'Prolonged grief disorder', 'Persistent grief beyond the expected period'],
            ['F43.89', 'Other reactions to severe stress', 'Other specified trauma- and stressor-related disorder', 'A specified stress reaction not covered above'],
            ['F43.9', 'Reaction to severe stress, unspecified', 'Unspecified trauma- and stressor-related disorder', 'Stress reaction without further detail'],
          ],
        },
      },
      {
        heading: 'Acute vs. chronic PTSD: what to document',
        paragraphs: [
          'The ICD-10-CM tabular list does not define how long symptoms must last for "acute" or "chronic." The widely used convention comes from DSM-IV, which specified acute PTSD when symptoms had lasted less than 3 months and chronic PTSD when they had lasted 3 months or more. Many payers and coding references still follow that 3-month line.',
          'DSM-5 and DSM-5-TR dropped the acute and chronic specifiers, and DSM-5-TR lists PTSD with F43.10. That is why so many claims carry the unspecified code. When the provider documents the duration of symptoms, or states acute or chronic, the more specific F43.11 or F43.12 can be used. If the note is silent, F43.10 is correct, and a provider query is better than guessing.',
          'The DSM-5-TR "with delayed expression" specifier (full criteria not met until at least 6 months after the event) does not have its own ICD-10-CM code. Record it in the note.',
        ],
      },
      {
        heading: 'Matching DSM-5-TR diagnoses to ICD-10-CM codes',
        bullets: [
          'Posttraumatic stress disorder: F43.10, or F43.11/F43.12 when acute or chronic duration is documented.',
          'Acute stress disorder: F43.0. In DSM-5-TR this applies to symptoms lasting 3 days to 1 month after the trauma; PTSD requires more than 1 month.',
          'Adjustment disorders: F43.20-F43.25 by subtype (see below).',
          'Prolonged grief disorder: F43.81.',
          'Other specified trauma- and stressor-related disorder: F43.89.',
          'Unspecified trauma- and stressor-related disorder: F43.9.',
          'Reactive attachment disorder (F94.1) and disinhibited social engagement disorder (F94.2) are trauma-related DSM-5-TR diagnoses coded with childhood-onset disorders.',
        ],
      },
      {
        heading: 'F43.8- changed: prolonged grief disorder and F43.89',
        paragraphs: [
          'Before October 1, 2022, "other reactions to severe stress" was the single code F43.8. The FY2023 update expanded it into F43.81 (prolonged grief disorder) and F43.89 (other reactions to severe stress). F43.8 is no longer a billable code, so a claim that still uses it will be rejected as invalid.',
          'Use F43.81 only when the provider diagnoses prolonged grief disorder. Normal grief that does not meet criteria is not a mental disorder diagnosis and should not be coded as one.',
        ],
      },
      {
        heading: 'Adjustment disorders as a differential',
        paragraphs: [
          'Adjustment disorders follow an identifiable stressor that does not have to be traumatic, and the symptoms are milder or shorter than PTSD. When the clinician diagnoses an adjustment disorder, use the subtype code:',
        ],
        bullets: [
          'F43.20 - Adjustment disorder, unspecified.',
          'F43.21 - Adjustment disorder with depressed mood.',
          'F43.22 - Adjustment disorder with anxiety.',
          'F43.23 - Adjustment disorder with mixed anxiety and depressed mood.',
          'F43.24 - Adjustment disorder with disturbance of conduct.',
          'F43.25 - Adjustment disorder with mixed disturbance of emotions and conduct.',
          'F43.29 - Adjustment disorder with other symptoms.',
          'If symptoms later meet PTSD criteria, update the diagnosis to the F43.1- code rather than billing both for the same symptoms.',
        ],
      },
      {
        heading: 'Complex PTSD in ICD-10-CM',
        paragraphs: [
          'There is no separate code for complex PTSD in the U.S. ICD-10-CM code set, and DSM-5-TR does not list it as a separate diagnosis. Complex PTSD is a distinct diagnosis in the WHO ICD-11, which is not used for U.S. claims.',
          'When a provider documents complex PTSD, code the PTSD with F43.10, F43.11 or F43.12 based on the documentation, and code coexisting conditions that the provider diagnoses and treats separately. The note should describe the symptoms and impairment that support the treatment plan, since the code alone will not show the added complexity.',
        ],
      },
      {
        heading: 'Trauma history Z codes',
        paragraphs: [
          'Z codes in subcategory Z91.4- (personal history of psychological trauma) describe a past trauma that affects care. They are not a substitute for a PTSD diagnosis, but they can be reported with one when the history is relevant:',
        ],
        bullets: [
          'Z91.41- - Personal history of adult abuse, with sixth characters for the type, for example Z91.410 (adult physical and sexual abuse) and Z91.411 (adult psychological abuse).',
          'Z91.42 - Personal history of forced labor or sexual exploitation.',
          'Z91.49 - Other personal history of psychological trauma, not elsewhere classified.',
          'Code to the full, most specific code in the subcategory; Z91.4 and Z91.41 are headings.',
        ],
      },
      {
        heading: 'Documentation that supports a PTSD code',
        bullets: [
          'The diagnosis stated in the assessment, with acute or chronic status or the duration of symptoms.',
          'The traumatic event in general terms, and how DSM-5-TR criteria were met (intrusion, avoidance, negative changes in mood and thinking, changes in arousal and reactivity, duration over 1 month, and impairment).',
          'Measurement scores such as the PCL-5 at intake and follow-up.',
          'Coexisting conditions that were evaluated or treated, such as depression, anxiety or substance use.',
          'The treatment plan and the therapy approach used. For psychotherapy (CPT 90832, 90834, 90837), record start and stop times or total time.',
        ],
      },
      {
        heading: 'Common PTSD claim denials and how to avoid them',
        bullets: [
          'Truncated or retired codes: billing F43.1 without a fifth character, or the retired F43.8. Expect a rejection or a denial such as CARC 146 (diagnosis invalid for the date of service) or CARC 16 (claim lacks information or has billing errors).',
          'Acute or chronic not supported: billing F43.12 when the note never documents duration. If audited, the record has to support the more specific code.',
          'Diagnosis does not support the procedure: CARC 11, "the diagnosis is inconsistent with the procedure," for example a Z91.4- history code listed as the primary diagnosis for psychotherapy.',
          'Missing prior authorization for intensive or extended therapy where the payer requires it: CARC 197 (precertification/authorization absent).',
          'Adjustment disorder and PTSD billed together for the same symptoms, which signals a documentation conflict.',
        ],
      },
    ],
    faqs: [
      { question: 'What is the ICD-10 code for adjustment disorder?', answer: 'Adjustment disorders are coded F43.20 to F43.29 by subtype: F43.20 unspecified, F43.21 with depressed mood, F43.22 with anxiety, F43.23 with mixed anxiety and depressed mood, F43.24 with disturbance of conduct, F43.25 with mixed disturbance of emotions and conduct, and F43.29 with other symptoms.' },
      { question: 'What is the ICD-10 code for PTSD?', answer: 'PTSD is coded in subcategory F43.1: F43.10 (post-traumatic stress disorder, unspecified), F43.11 (acute) and F43.12 (chronic). F43.1 alone is not billable.' },
      { question: 'What is the difference between F43.10 and F43.12?', answer: 'F43.10 is PTSD, unspecified, used when the record does not say whether it is acute or chronic. F43.12 is chronic PTSD. By the long-standing DSM-IV convention, chronic means symptoms lasting 3 months or more; document the duration to support F43.12.' },
      { question: 'What is the ICD-10 code for complex PTSD?', answer: 'There is no separate complex PTSD code in U.S. ICD-10-CM. Code the PTSD with F43.10, F43.11 or F43.12 based on the documentation, and code other diagnosed conditions separately. Complex PTSD has its own code only in the WHO ICD-11.' },
      { question: 'What is the ICD-10 code for acute stress disorder?', answer: 'Acute stress disorder (acute stress reaction) is F43.0. It applies to symptoms in the first month after a traumatic event. If symptoms continue past one month and meet criteria, the diagnosis becomes PTSD.' },
      { question: 'Is F43.8 still a valid code?', answer: 'No. Since October 1, 2022, F43.8 has been split into F43.81 (prolonged grief disorder) and F43.89 (other reactions to severe stress). Use one of those codes instead.' },
      { question: 'Is there a Z code for a history of trauma?', answer: 'Yes. Subcategory Z91.4- covers personal history of psychological trauma, including Z91.41- (adult abuse), Z91.42 (forced labor or sexual exploitation) and Z91.49 (other psychological trauma, not elsewhere classified). These describe history; they do not replace a PTSD diagnosis.' },
    ],
    closing: [
      'PTSD coding comes down to a few codes, but denials follow the same patterns: unspecified codes that were never updated, acute or chronic status the note does not support, retired codes such as F43.8, and missing authorizations for extended therapy.',
      'Alpha Medi Assist\'s certified coders review behavioral health documentation and claims before submission so the diagnosis, procedure and authorization line up the first time.',
    ],
    related: [
      { label: 'ICD-10 code for alcohol use disorder (F10.20)', path: '/blog/icd-10-code-for-alcohol-use-disorder-f10-20' },
      { label: 'Mental health counseling billing', path: '/specialties/mental-health-counseling' },
      { label: 'Psychiatry billing services', path: '/specialties/psychiatry' },
      { label: 'Medical coding services', path: '/medical-coding-services' },
      { label: 'ICD-10 codes for anxiety', path: '/blog/what-is-the-icd-10-code-for-anxiety' },
      { label: 'ICD-10 codes for ADHD', path: '/blog/what-is-the-icd-10-code-for-adhd' },
      { label: 'Denial code CO-11: diagnosis inconsistent with procedure', path: '/denial-codes/co-11' },
      { label: 'Denial code CO-16: claim lacks information', path: '/denial-codes/co-16' },
    ],
    references: [
      CDC_ICD10CM_GUIDELINES,
      CMS_ICD10,
      { label: 'NIMH: Post-Traumatic Stress Disorder', url: 'https://www.nimh.nih.gov/health/topics/post-traumatic-stress-disorder-ptsd' },
      APA_DSM,
      X12_CARC,
    ],
  },
  {
    slug: 'what-is-the-icd-10-code-for-bipolar-disorder',
    codeSetChecked: 'FY2027 ICD-10-CM code set (effective October 1, 2026)',
    datePublished: '2026-11-25',
    dateModified: '2026-12-03',
    category: 'Coding',
    title: 'What Is the ICD-10 Code for Bipolar Disorder? F31 Codes Explained',
    seoTitle: 'ICD-10 Code for Bipolar Disorder: F31.9, F31.81 and F31.x',
    seoDescription:
      'Bipolar disorder, unspecified is F31.9; bipolar II is F31.81. F31 codes by current episode, severity, psychotic features and remission, and denials.',
    excerpt:
      'Bipolar disorder is coded by the current episode, its severity, psychotic features and remission status. The F31 codes, the DSM-5-TR crosswalk, differentials and the errors behind bipolar claim denials.',
    intro: [
      'Short answer: bipolar disorder documented without further detail is F31.9, bipolar disorder, unspecified ("manic depression" indexes here). Bipolar II disorder is F31.81. Bipolar I disorder is coded in category F31 by the type of the current episode (hypomanic, manic, depressed or mixed), its severity, whether psychotic features are present, and whether the patient is in partial or full remission. F31 itself, and subcategories such as F31.1, F31.3, F31.6, F31.7 and F31.8, are not billable.',
      'Those facts change as the patient moves between episodes and remission, so the code often changes too. This guide covers every F31 code, the DSM-5-TR crosswalk, the differentials coded outside F31, documentation tips and the claim problems behind most bipolar denials. Codes are revised every October 1, so always check the current CMS/CDC code files.',
    ],
    sections: [
      {
        heading: 'F31 codes by current episode',
        paragraphs: [
          'Category F31 sits in the block F30-F39, mood [affective] disorders. Its inclusion terms are bipolar I disorder, bipolar type I disorder, manic-depressive illness, manic-depressive psychosis and manic-depressive reaction. It has Excludes1 notes for F30.-, F32.- and F33.-. The billable codes for an active episode:',
        ],
        table: {
          caption: 'Bipolar disorder codes for an active episode (F31.0 to F31.64)',
          head: ['Code', 'Current episode', 'Severity and features'],
          rows: [
            ['F31.0', 'Hypomanic', 'Any'],
            ['F31.10', 'Manic, without psychotic features', 'Unspecified'],
            ['F31.11', 'Manic, without psychotic features', 'Mild'],
            ['F31.12', 'Manic, without psychotic features', 'Moderate'],
            ['F31.13', 'Manic, without psychotic features', 'Severe'],
            ['F31.2', 'Manic', 'Severe, with psychotic features'],
            ['F31.30', 'Depressed', 'Mild or moderate severity, unspecified'],
            ['F31.31', 'Depressed', 'Mild'],
            ['F31.32', 'Depressed', 'Moderate'],
            ['F31.4', 'Depressed', 'Severe, without psychotic features'],
            ['F31.5', 'Depressed', 'Severe, with psychotic features'],
            ['F31.60', 'Mixed', 'Unspecified'],
            ['F31.61', 'Mixed', 'Mild'],
            ['F31.62', 'Mixed', 'Moderate'],
            ['F31.63', 'Mixed', 'Severe, without psychotic features'],
            ['F31.64', 'Mixed', 'Severe, with psychotic features'],
          ],
        },
      },
      {
        heading: 'F31.7: bipolar disorder in remission',
        paragraphs: [
          'When the patient is no longer in an episode, subcategory F31.7 (bipolar disorder, currently in remission) applies. The fifth character shows the type of the most recent episode and whether remission is partial or full:',
        ],
        table: {
          caption: 'Bipolar disorder in remission (F31.7)',
          head: ['Code', 'Remission', 'Most recent episode'],
          rows: [
            ['F31.70', 'In remission, not specified as partial or full', 'Unspecified'],
            ['F31.71', 'Partial', 'Hypomanic'],
            ['F31.72', 'Full', 'Hypomanic'],
            ['F31.73', 'Partial', 'Manic'],
            ['F31.74', 'Full', 'Manic'],
            ['F31.75', 'Partial', 'Depressed'],
            ['F31.76', 'Full', 'Depressed'],
            ['F31.77', 'Partial', 'Mixed'],
            ['F31.78', 'Full', 'Mixed'],
          ],
        },
      },
      {
        heading: 'F31.8 and F31.9: bipolar II, other and unspecified',
        paragraphs: [
          'F31.8 alone is a subcategory heading and is not billable.',
        ],
        table: {
          caption: 'Bipolar II, other and unspecified bipolar disorder, with the matching DSM-5-TR diagnosis',
          head: ['Code', 'ICD-10-CM description', 'DSM-5-TR diagnosis', 'Use when the record documents'],
          rows: [
            ['F31.81', 'Bipolar II disorder', 'Bipolar II disorder', 'Bipolar II, whatever the current episode, severity or remission status'],
            ['F31.89', 'Other bipolar disorder', 'Other specified bipolar and related disorder', 'A specified bipolar presentation that does not fit the other F31 codes'],
            ['F31.9', 'Bipolar disorder, unspecified', 'Unspecified bipolar and related disorder', 'Bipolar disorder (manic depression) with no type documented'],
          ],
        },
      },
      {
        heading: 'How the current episode, severity and remission drive the code',
        paragraphs: [
          'For bipolar I, the code answers four questions: is the patient in an episode or in remission; if in an episode, is it hypomanic, manic, depressed or mixed; how severe is it; and are psychotic features present? For a patient in remission, the questions become: what was the most recent episode, and is the remission partial or full?',
          'A patient with bipolar I in a current depressive episode of moderate severity is F31.32. The same patient six months later, with only a few residual symptoms after that depressive episode, is F31.75. A manic episode with psychotic features is F31.2. Hypomanic episodes have one code, F31.0, with no severity split.',
          'Bipolar II follows a different rule: it is always F31.81. Do not use the bipolar I depressed codes for a bipolar II patient.',
        ],
      },
      {
        heading: 'Matching DSM-5-TR diagnoses to ICD-10-CM codes',
        paragraphs: [
          'Clinicians diagnose with DSM-5-TR, which uses the same ICD-10-CM codes on the claim. The most common crosswalks:',
        ],
        bullets: [
          'Bipolar I disorder, current or most recent episode manic: F31.11 (mild), F31.12 (moderate), F31.13 (severe), F31.2 (with psychotic features), F31.73 (in partial remission) or F31.74 (in full remission).',
          'Bipolar I disorder, current or most recent episode hypomanic: F31.0, or F31.71 and F31.72 for partial and full remission.',
          'Bipolar I disorder, current or most recent episode depressed: F31.31 (mild), F31.32 (moderate), F31.4 (severe), F31.5 (with psychotic features), F31.75 (in partial remission) or F31.76 (in full remission).',
          'Bipolar II disorder: F31.81.',
          'Cyclothymic disorder: F34.0.',
          'Other specified bipolar and related disorder: F31.89.',
          'Unspecified bipolar and related disorder: F31.9.',
          'Bipolar and related disorder due to another medical condition: F06.33 (with manic features, or with a manic- or hypomanic-like episode) or F06.34 (with mixed features), with the medical condition coded as well.',
          '"With mixed features" is a DSM-5-TR specifier with no code of its own; record it in the note.',
        ],
      },
      {
        heading: 'Differentials coded outside F31',
        bullets: [
          'F30.- - Manic episode, for a single manic episode with no prior mood episodes: F30.10 through F30.13 by severity without psychotic symptoms, F30.2 with psychotic symptoms, F30.3 and F30.4 for partial and full remission, F30.8 and F30.9. Once there is another mood episode, the diagnosis moves to F31.',
          'F34.0 - Cyclothymic disorder, for chronic, fluctuating hypomanic and depressive symptoms that do not meet criteria for a hypomanic, manic or major depressive episode.',
          'F32.- and F33.- - Major depressive disorder, single episode or recurrent. A patient with any history of mania or hypomania is coded in F31 even when the current episode is depressed; F31 and F32/F33 exclude each other.',
          'F06.33 and F06.34 - Mood disorder due to known physiological condition, with manic features or with mixed features. Code the underlying condition first.',
          'Substance- or medication-induced bipolar and related disorder is coded with the substance codes in F10-F19, not with F31.',
        ],
      },
      {
        heading: 'Documentation that supports a bipolar code',
        bullets: [
          'Bipolar I or bipolar II, stated in the assessment.',
          'For bipolar I, the current episode type (hypomanic, manic, depressed or mixed) or, if in remission, the most recent episode type.',
          'Current severity (mild, moderate, severe) and whether psychotic features are present, or remission status (partial or full).',
          'Suicide risk assessment and safety planning when applicable.',
          'The treatment plan: medication management (including any lab monitoring the provider orders), psychotherapy, follow-up interval and goals. For psychotherapy (CPT 90832, 90834, 90837), record start and stop times or total time.',
          'An updated diagnosis whenever the episode or remission status changes. A patient billed at F31.2 during a hospitalization should not still carry F31.2 at an outpatient visit after recovery.',
        ],
      },
      {
        heading: 'Common bipolar claim denials and how to avoid them',
        bullets: [
          'Unspecified codes for ongoing treatment: months of psychotherapy or medication management billed under F31.9 are more likely to draw medical-necessity reviews and are harder to defend on appeal than a specific code with a documented treatment plan.',
          'Mismatch with the service billed: a remission code such as F31.76 on an intensive service while the note describes an acute episode, or F31.2 on a routine visit for a stable patient. Reviewers compare the code with the record.',
          'Bipolar II coded as bipolar I: billing F31.3- or F31.4 for a patient whose assessment says bipolar II. Use F31.81.',
          'Truncated or invalid codes: billing F31, F31.1, F31.3, F31.6, F31.7 or F31.8 without the required characters. Expect a rejection or a denial such as CARC 146 (diagnosis invalid for the date of service) or CARC 16 (claim lacks information or has billing errors).',
          'Diagnosis does not support the procedure: CARC 11, "the diagnosis is inconsistent with the procedure," for example when a psychotherapy or medication management line points to a secondary code instead of the bipolar diagnosis.',
        ],
      },
    ],
    faqs: [
      { question: 'What is the ICD-10 code for bipolar disorder?', answer: 'Bipolar disorder documented without further detail is F31.9, bipolar disorder, unspecified. Bipolar I disorder is coded in F31 by current episode, severity, psychotic features and remission status, for example F31.32 or F31.75. Bipolar II disorder is F31.81.' },
      { question: 'What is the ICD-10 code for bipolar II disorder?', answer: 'Bipolar II disorder is F31.81, one code regardless of the current episode, severity or remission status. F31.9 is used only when the type of bipolar disorder is not documented.' },
      { question: 'What is the ICD-10 code for bipolar disorder in remission?', answer: 'Remission is coded in subcategory F31.7 by the most recent episode and whether remission is partial or full, for example F31.73 (partial remission, most recent episode manic) or F31.76 (full remission, most recent episode depressed). F31.70 is used when the most recent episode is not documented.' },
      { question: 'What is the ICD-10 code for bipolar depression?', answer: 'Bipolar I disorder, current episode depressed, is coded F31.31 (mild), F31.32 (moderate), F31.30 (mild or moderate severity, unspecified), F31.4 (severe without psychotic features) or F31.5 (severe with psychotic features). Do not use F32 or F33 codes for a patient with bipolar disorder.' },
      { question: 'What is the ICD-10 code for cyclothymia?', answer: 'Cyclothymic disorder is F34.0. It is coded outside F31 and is used when mood swings do not meet full criteria for hypomanic, manic or major depressive episodes.' },
    ],
    closing: [
      'In bipolar coding, the current episode, severity, psychotic features and remission all change the code. Most denials come from codes that were never updated as the patient moved between episodes and remission, or that do not match what the note describes.',
      'Alpha Medi Assist\'s certified coders review psychiatry and counseling documentation before claims go out, so the diagnosis on the claim matches the record and supports the service billed.',
    ],
    related: [
      { label: 'ICD-10 code for schizophrenia (F20.9) and schizoaffective disorder', path: '/blog/what-is-the-icd-10-code-for-schizophrenia' },
      { label: 'Psychiatry billing services', path: '/specialties/psychiatry' },
      { label: 'Mental health counseling billing', path: '/specialties/mental-health-counseling' },
      { label: 'Medical coding services', path: '/medical-coding-services' },
      { label: 'ICD-10 codes for depression', path: '/blog/what-is-the-icd-10-code-for-depression' },
      { label: 'ICD-10 codes for anxiety', path: '/blog/what-is-the-icd-10-code-for-anxiety' },
      { label: 'ICD-10 codes for ADHD', path: '/blog/what-is-the-icd-10-code-for-adhd' },
      { label: 'Denial code CO-11: diagnosis inconsistent with procedure', path: '/denial-codes/co-11' },
    ],
    references: [
      CDC_ICD10CM_GUIDELINES,
      CMS_ICD10,
      { label: 'NIMH: Bipolar Disorder', url: 'https://www.nimh.nih.gov/health/topics/bipolar-disorder' },
      APA_DSM,
      X12_CARC,
    ],
  },
  {
    slug: 'what-is-the-icd-10-code-for-autism',
    codeSetChecked: 'FY2027 ICD-10-CM code set (effective October 1, 2026)',
    datePublished: '2026-11-26',
    dateModified: '2026-12-03',
    category: 'Coding',
    title: 'What Is the ICD-10 Code for Autism? F84.0 and Related Codes',
    seoTitle: 'ICD-10 Code for Autism Spectrum Disorder: F84.0 Explained',
    seoDescription:
      'Autism spectrum disorder is F84.0 in ICD-10-CM. F84.2, F84.3, F84.5, F84.8 and F84.9 explained, plus co-occurring codes, ABA billing and common denials.',
    excerpt:
      'Autism spectrum disorder is coded F84.0. The F84 codes, how DSM-5-TR maps to them, co-occurring conditions coded separately, screening and ABA context, and the errors behind autism claim denials.',
    intro: [
      'Short answer: autism spectrum disorder is F84.0, autistic disorder. In ICD-10-CM, autism spectrum disorder, infantile autism, infantile psychosis and Kanner\'s syndrome are all inclusion terms under F84.0, and DSM-5-TR assigns F84.0 to autism spectrum disorder. The rest of category F84 (pervasive developmental disorders) covers Rett\'s syndrome (F84.2), other childhood disintegrative disorder (F84.3), Asperger\'s syndrome (F84.5), other pervasive developmental disorders (F84.8) and pervasive developmental disorder, unspecified (F84.9). F84 itself is a category heading and is not billable.',
      'Autism claims are often for long courses of treatment, such as applied behavior analysis (ABA), speech therapy or psychiatric care, so the diagnosis is reviewed closely at authorization and on audit. This guide covers each F84 code, the DSM-5-TR crosswalk, co-occurring conditions that are coded separately, screening and treatment codes, documentation tips and the claim problems behind most autism denials. Codes are revised every October 1, so always check the current CMS/CDC code files.',
    ],
    sections: [
      {
        heading: 'F84: pervasive developmental disorders',
        paragraphs: [
          'Category F84 sits in the block F80-F89, pervasive and specific developmental disorders. It carries an instruction to use an additional code to identify any associated medical condition and intellectual disabilities. The billable codes:',
        ],
        table: {
          caption: 'Billable codes in ICD-10-CM category F84, with the matching DSM-5-TR diagnosis',
          head: ['Code', 'ICD-10-CM description', 'Inclusion terms and notes', 'DSM-5-TR diagnosis'],
          rows: [
            ['F84.0', 'Autistic disorder', 'Autism spectrum disorder, infantile autism, infantile psychosis, Kanner\'s syndrome. Excludes1: Asperger\'s syndrome (F84.5)', 'Autism spectrum disorder (all severity levels)'],
            ['F84.2', 'Rett\'s syndrome', 'Genetic disorder, coded separately from autism', 'None'],
            ['F84.3', 'Other childhood disintegrative disorder', 'Dementia infantilis, disintegrative psychosis, Heller\'s syndrome, symbiotic psychosis. Use an additional code for any associated neurological condition', 'None'],
            ['F84.5', 'Asperger\'s syndrome', 'Asperger\'s disorder, autistic psychopathy, schizoid disorder of childhood', 'None (included in autism spectrum disorder)'],
            ['F84.8', 'Other pervasive developmental disorders', 'Specified developmental disorders not covered above', 'None'],
            ['F84.9', 'Pervasive developmental disorder, unspecified', 'Atypical autism', 'None'],
          ],
        },
        bullets: [
          'There is no F84.1 in ICD-10-CM. The WHO version of ICD-10 uses F84.1 for atypical autism, and older crosswalks sometimes still show it, but a U.S. claim with F84.1 will be rejected.',
        ],
      },
      {
        heading: 'F84.0 vs. F84.5: autism and Asperger\'s',
        paragraphs: [
          'DSM-5 (2013) folded Asperger\'s disorder into autism spectrum disorder, and DSM-5-TR keeps that approach. ICD-10-CM did not follow: F84.5, Asperger\'s syndrome, is still a valid, billable code, and the Excludes1 note under F84.0 means the two codes are never reported together.',
          'Code what the provider documents. A current evaluation that diagnoses autism spectrum disorder is F84.0, even for a patient who was told years ago that they had Asperger\'s. If the provider\'s assessment still states Asperger\'s syndrome, F84.5 is the matching code, but some payer ABA and autism benefit policies list only certain F84 codes, so check the policy before treatment starts.',
        ],
      },
      {
        heading: 'Matching DSM-5-TR diagnoses to ICD-10-CM codes',
        paragraphs: [
          'Clinicians diagnose with DSM-5-TR, which uses the same ICD-10-CM codes on the claim. The crosswalks most often seen with autism:',
        ],
        bullets: [
          'Autism spectrum disorder: F84.0, at every severity level and with any combination of specifiers.',
          'Autism spectrum disorder with catatonia: F84.0, plus F06.1 for the catatonia, as DSM-5-TR instructs.',
          'Social (pragmatic) communication disorder: F80.82. It is a separate DSM-5-TR diagnosis, not a mild form of autism.',
          'Language disorder: F80.2.',
          'Intellectual developmental disorder (intellectual disability): F70 (mild), F71 (moderate), F72 (severe), F73 (profound) or F79 (unspecified).',
          'Attention-deficit/hyperactivity disorder: the F90 code for the documented presentation.',
          'DSM-5-TR has no separate diagnosis for Asperger\'s disorder, Rett syndrome or childhood disintegrative disorder. Those F84 codes come from ICD-10-CM and are used when the provider documents those diagnoses.',
        ],
      },
      {
        heading: 'Co-occurring conditions are coded separately',
        paragraphs: [
          'Many patients with autism have other diagnoses that drive part of their care. Code each one the provider documents and treats, in addition to F84.0:',
        ],
        bullets: [
          'ADHD - F90.0 (predominantly inattentive type), F90.1 (predominantly hyperactive type), F90.2 (combined type), F90.8 (other type) or F90.9 (unspecified type). Category F90 has an Excludes2 note for pervasive developmental disorders (F84.-), which means both can be reported when both are present.',
          'Intellectual disabilities - F70 through F79. The F84 "use additional code" note calls for these when intellectual disability is diagnosed.',
          'Language disorders - F80.x codes, such as F80.2 for language disorder, when the provider diagnoses a language disorder alongside autism. Speech-language claims often need both codes linked to the service.',
          'Associated medical or genetic conditions - code the condition itself, such as a seizure disorder or a genetic syndrome, as the F84 instruction requires.',
          'Anxiety, depression and other behavioral health conditions - the appropriate F code for each, when diagnosed and addressed.',
        ],
      },
      {
        heading: 'Screening and treatment codes',
        bullets: [
          'Z13.41 - Encounter for autism screening, for a screening done without an autism diagnosis. Z13.42 is encounter for screening for global developmental delays (milestones). At a well-child visit, the preventive exam code (Z00.121 or Z00.129) is usually reported first.',
          'CPT 96110 - Developmental screening (for example, a developmental milestone survey or speech and language delay screen), with scoring and documentation, per standardized instrument. Many payers also accept 96110 for standardized autism-specific screening instruments, but policies vary.',
          'CPT 96112 and 96113 - Developmental test administration, used for developmental testing rather than screening.',
          'CPT 97151 and 97152 - Behavior identification assessment by a qualified health care professional and behavior identification supporting assessment by a technician under that professional\'s direction.',
          'CPT 97153 through 97158 - Adaptive behavior treatment: by protocol, individual (97153) or group (97154); with protocol modification, individual (97155) or group (97158); and family adaptive behavior treatment guidance, single family (97156) or multiple-family group (97157). These are timed, 15-minute codes and most payers require prior authorization.',
          'Once the provider diagnoses autism, report F84.0 rather than the screening Z code for the services that follow.',
        ],
      },
      {
        heading: 'Documentation that supports an autism code',
        bullets: [
          'The diagnosis stated in the assessment, matching the code billed (autism spectrum disorder, Asperger\'s syndrome, Rett\'s syndrome and so on).',
          'The DSM-5-TR severity level, rated separately for social communication and for restricted, repetitive behaviors: Level 1 (requiring support), Level 2 (requiring substantial support) or Level 3 (requiring very substantial support).',
          'Specifiers: with or without accompanying intellectual impairment, with or without accompanying language impairment, associated with a known genetic or other medical condition or environmental factor, associated with a neurodevelopmental, mental or behavioral problem, and with catatonia. Code the associated conditions as well.',
          'The diagnostic evaluation: who performed it, the instruments used and the results. Many ABA policies require a diagnosis from a specific type of provider and a copy of the evaluation.',
          'For ABA, the treatment plan with measurable goals, the hours requested by code, caregiver involvement and progress data for reauthorization.',
          'Start and stop times or total time for timed services, and the rendering provider\'s credentials, since technician and qualified professional codes differ.',
        ],
      },
      {
        heading: 'Common autism claim denials and how to avoid them',
        bullets: [
          'No or expired authorization: ABA services billed without prior authorization, after the authorized units ran out, or past the authorization end date. Expect CARC 197 (precertification/notification/authorization/pre-treatment absent). Track units by code and request reauthorization early.',
          'Diagnosis does not support the service: CARC 11, "the diagnosis is inconsistent with the procedure," for example an ABA code linked to F90.2 or a screening Z code instead of F84.0, or a policy that covers ABA only for listed F84 codes.',
          'Unspecified F84.9 for ongoing treatment: many autism benefit and ABA policies expect a confirmed autism spectrum disorder diagnosis. When the evaluation supports autism spectrum disorder, code F84.0, not F84.9.',
          'Invalid codes: billing F84 without a fourth character, or F84.1, which does not exist in ICD-10-CM. Expect a rejection or a denial such as CARC 146 (diagnosis invalid for the date of service) or CARC 16 (claim lacks information or has billing errors).',
          'Conflicting codes: F84.0 and F84.5 on the same claim. The Excludes1 note means only one belongs there.',
        ],
      },
    ],
    faqs: [
      { question: 'What is the ICD-10 code for autism?', answer: 'Autism spectrum disorder is F84.0, autistic disorder, in ICD-10-CM. Autism spectrum disorder, infantile autism and Kanner\'s syndrome are inclusion terms under F84.0, and DSM-5-TR maps autism spectrum disorder to F84.0 at every severity level.' },
      { question: 'Is Asperger\'s syndrome still an ICD-10 code?', answer: 'Yes. F84.5, Asperger\'s syndrome, is still valid in ICD-10-CM, even though DSM-5-TR includes it in autism spectrum disorder. Code what the provider documents, and do not report F84.0 and F84.5 together; F84.0 has an Excludes1 note for F84.5.' },
      { question: 'What is the difference between F84.0 and F84.9?', answer: 'F84.0 is autistic disorder, which includes autism spectrum disorder. F84.9 is pervasive developmental disorder, unspecified, which includes atypical autism. Use F84.9 only when the documentation does not support a more specific F84 code; many ABA policies expect F84.0.' },
      { question: 'Can autism and ADHD be coded together?', answer: 'Yes. Category F90 has an Excludes2 note for pervasive developmental disorders (F84.-), which means both conditions can be reported when the provider documents both. Use F84.0 with the F90 code for the documented ADHD presentation.' },
      { question: 'What is the ICD-10 code for autism screening?', answer: 'Z13.41 is encounter for autism screening, used when a patient without an autism diagnosis is screened. The screening instrument is commonly billed with CPT 96110. If the provider diagnoses autism, report F84.0 instead.' },
      { question: 'Is there an ICD-10 code for autism severity level?', answer: 'No. DSM-5-TR severity levels (Level 1, 2 or 3) and specifiers do not change the code, which stays F84.0. Record them in the note, and code associated conditions such as intellectual disability or a language disorder separately.' },
    ],
    closing: [
      'Autism coding starts with one code, F84.0, but the claim usually needs more: co-occurring diagnoses, the right screening or treatment codes and an authorization that matches the diagnosis. Most denials come from missing or expired authorizations, unspecified codes and diagnoses that do not support the service billed.',
      'Alpha Medi Assist\'s certified coders review psychiatry, pediatrics and counseling documentation before claims go out, so the diagnosis on the claim matches the record and supports the service billed.',
    ],
    related: [
      { label: 'Psychiatry billing services', path: '/specialties/psychiatry' },
      { label: 'Pediatrics billing services', path: '/specialties/pediatrics' },
      { label: 'Mental health counseling billing', path: '/specialties/mental-health-counseling' },
      { label: 'Medical coding services', path: '/medical-coding-services' },
      { label: 'ICD-10 codes for ADHD', path: '/blog/what-is-the-icd-10-code-for-adhd' },
      { label: 'What is authorization in medical billing?', path: '/blog/what-is-authorization-in-medical-billing' },
      { label: 'Denial code CO-197: authorization absent', path: '/denial-codes/co-197' },
      { label: 'Denial code CO-11: diagnosis inconsistent with procedure', path: '/denial-codes/co-11' },
    ],
    references: [
      CDC_ICD10CM_GUIDELINES,
      CMS_ICD10,
      { label: 'NIMH: Autism Spectrum Disorder', url: 'https://www.nimh.nih.gov/health/topics/autism-spectrum-disorders-asd' },
      { label: 'CDC: Autism Spectrum Disorder', url: 'https://www.cdc.gov/autism/' },
      APA_DSM,
      X12_CARC,
    ],
  },
  {
    slug: 'what-is-the-icd-10-code-for-insomnia',
    codeSetChecked: 'FY2027 ICD-10-CM code set (effective October 1, 2026)',
    datePublished: '2026-11-30',
    dateModified: '2026-12-07',
    category: 'Coding',
    title: 'What Is the ICD-10 Code for Insomnia? G47.00, F51.01 and Related Codes',
    seoTitle: 'Insomnia ICD-10 Code: G47.00, F51.01 & Chronic Insomnia',
    seoDescription:
      'Insomnia ICD-10 codes: G47.00 unspecified, G47.01 due to a medical condition, F51.01 primary insomnia and DSM-5 insomnia disorder, and chronic insomnia.',
    excerpt:
      'Insomnia is coded in two places: G47.0- (organic or unspecified) and F51.0- (not due to a substance or known physiological condition). How to pick the right one.',
    intro: [
      'Short answer: unspecified insomnia is G47.00 in ICD-10-CM. Insomnia due to a medical condition is G47.01 and other insomnia is G47.09. Insomnia that is not due to a substance or a known physiological condition is coded in subcategory F51.0-, for example F51.01 primary insomnia, F51.02 adjustment insomnia and F51.05 insomnia due to other mental disorder. DSM-5-TR insomnia disorder maps to F51.01.',
      'The two families exist because ICD-10-CM separates sleep problems with a physical or unspecified cause (chapter 6, nervous system) from those classified as mental and behavioral (chapter 5). This guide lists every insomnia code, explains how to choose between them, and covers the documentation and claim problems behind most denials.',
    ],
    sections: [
      {
        heading: 'Insomnia codes at a glance',
        paragraphs: [
          'G47.0 and F51.0 are category headings and are not billable on their own; the claim needs one of the codes below.',
        ],
        table: {
          caption: 'Insomnia codes in ICD-10-CM, with the chapter and the DSM-5-TR match',
          head: ['Code', 'ICD-10-CM description', 'Chapter', 'Notes'],
          rows: [
            ['G47.00', 'Insomnia, unspecified', 'Nervous system (G)', 'Insomnia with no cause documented'],
            ['G47.01', 'Insomnia due to medical condition', 'Nervous system (G)', 'Code also the associated medical condition'],
            ['G47.09', 'Other insomnia', 'Nervous system (G)', 'Other specified organic insomnia'],
            ['F51.01', 'Primary insomnia', 'Mental and behavioral (F)', 'DSM-5-TR insomnia disorder maps here'],
            ['F51.02', 'Adjustment insomnia', 'Mental and behavioral (F)', 'Short-term insomnia linked to a stressor'],
            ['F51.03', 'Paradoxical insomnia', 'Mental and behavioral (F)', 'Sleep state misperception'],
            ['F51.04', 'Psychophysiologic insomnia', 'Mental and behavioral (F)', 'Conditioned or learned insomnia'],
            ['F51.05', 'Insomnia due to other mental disorder', 'Mental and behavioral (F)', 'Code also the associated mental disorder'],
            ['F51.09', 'Other insomnia not due to a substance or known physiological condition', 'Mental and behavioral (F)', 'Other specified nonorganic insomnia'],
          ],
        },
      },
      {
        heading: 'Which insomnia code to use: quick picker',
        paragraphs: [
          'Start from what the provider documented. ICD-10-CM has no separate code for chronic or acute insomnia: duration belongs in the note, and the code follows the cause.',
        ],
        table: {
          caption: 'Choosing the insomnia ICD-10 code from the documentation',
          head: ['What the provider documents', 'ICD-10-CM code', 'Also code'],
          rows: [
            ['Insomnia, no type or cause stated', 'G47.00', 'Nothing else needed'],
            ['Chronic insomnia or insomnia disorder, no other cause (DSM-5-TR)', 'F51.01', 'Any comorbid conditions being treated'],
            ['Chronic insomnia due to pain, reflux, menopause or another physical condition', 'G47.01', 'The medical condition'],
            ['Short-term insomnia after a stressor (acute or adjustment insomnia)', 'F51.02', 'Nothing else needed'],
            ['Insomnia due to anxiety, depression or another mental disorder', 'F51.05', 'The mental disorder, such as F41.1'],
            ['Learned or conditioned insomnia', 'F51.04', 'Nothing else needed'],
            ['Insomnia caused by alcohol, drugs or medication', 'F10 to F19 sleep disorder codes', 'Not G47.0- or F51.0-'],
          ],
        },
      },
      {
        heading: 'G47.0- or F51.0-: how to choose',
        paragraphs: [
          'The choice follows the cause the provider documents, not the setting or the specialty:',
        ],
        bullets: [
          'Insomnia linked to a physical condition, such as chronic pain, sleep-disrupting reflux or menopause: G47.01, plus a code for that condition.',
          'Insomnia documented without a stated cause or type: G47.00.',
          'Insomnia the provider describes as primary, psychophysiologic, paradoxical or related to a stressor: the matching F51.0- code.',
          'Insomnia caused by a mental disorder such as depression or generalized anxiety: F51.05, plus the code for that disorder.',
          'Insomnia caused by alcohol or drugs: neither family. It is coded with the substance-induced sleep disorder codes in the F10 to F19 categories.',
        ],
      },
      {
        heading: 'Excludes notes: can G47.0- and F51.0- be reported together?',
        paragraphs: [
          'The G47.0 and F51.0 subcategories point to each other with Excludes2 notes. Excludes2 means "not included here": the conditions are different, and both codes may be reported when the patient actually has both and the provider documents both. In practice that is rare. For a single insomnia problem, choose the one code that matches the documented cause.',
          'Always check the current year\'s tabular list in your coding software, because ICD-10-CM is revised every October 1.',
        ],
      },
      {
        heading: 'DSM-5 and DSM-5-TR insomnia disorder codes',
        paragraphs: [
          'Behavioral health clinicians who diagnose using DSM-5 or DSM-5-TR will find insomnia disorder listed with ICD-10-CM code F51.01 (primary insomnia). DSM-5-TR specifiers, such as episodic, persistent or recurrent, and comorbid mental or medical conditions, belong in the clinical note; any comorbid disorders are coded separately.',
        ],
        table: {
          caption: 'DSM-5 and DSM-5-TR insomnia diagnoses mapped to ICD-10-CM claim codes',
          head: ['DSM-5 / DSM-5-TR diagnosis', 'ICD-10-CM code', 'Billing and documentation note'],
          rows: [
            ['Insomnia disorder (episodic, persistent or recurrent)', 'F51.01', 'Record duration/course specifier in the note; code comorbid conditions separately'],
            ['Other specified insomnia disorder', 'F51.09', 'Document the reason full insomnia disorder criteria are not met'],
            ['Unspecified insomnia disorder', 'G47.00', 'Use when criteria are not met and no cause or reason is specified'],
            ['Substance/medication-induced sleep disorder, insomnia type', 'F10 to F19 sleep disorder codes', 'Use the substance-specific code rather than G47.0- or F51.0-'],
          ],
        },
      },
      {
        heading: 'Related sleep codes that are often confused with insomnia',
        bullets: [
          'G47.30 - Sleep apnea, unspecified; G47.33 - Obstructive sleep apnea.',
          'G47.10 - Hypersomnia, unspecified; F51.11 - Primary hypersomnia.',
          'G47.2- - Circadian rhythm sleep disorders, such as delayed sleep phase type.',
          'G47.9 - Sleep disorder, unspecified.',
          'Z72.820 - Sleep deprivation, for lack of sleep that is not a disorder.',
          'R40.0 - Somnolence, a symptom code for drowsiness.',
        ],
      },
      {
        heading: 'Documentation that supports an insomnia code',
        bullets: [
          'The type or cause of the insomnia, in the provider\'s words: primary, due to a named medical condition, due to a named mental disorder, adjustment-related.',
          'Duration and frequency, and how the sleep problem affects daytime functioning.',
          'Related conditions that are being treated, coded alongside the insomnia code where the tabular says "code also".',
          'The treatment plan: sleep hygiene, cognitive behavioral therapy for insomnia (CBT-I), medication or referral.',
          'For follow-up visits, whether the insomnia is improving, stable or worsening.',
        ],
      },
      {
        heading: 'Common insomnia claim denials and how to avoid them',
        bullets: [
          'Header codes: billing G47.0 or F51.0 without the final character. Expect a rejection or a denial such as CARC 16 (claim lacks information) or CARC 146 (diagnosis invalid for the date of service).',
          'Diagnosis does not support the service: CARC 11 when, for example, a sleep study or a therapy service is linked to a code the payer\'s policy does not list for that service.',
          'Missing "code also" condition: G47.01 or F51.05 billed without the medical condition or mental disorder causing the insomnia.',
          'Unspecified G47.00 used for ongoing treatment when the record clearly states a type or cause. Update the code as the diagnosis becomes more specific.',
        ],
      },
    ],
    faqs: [
      { question: 'What is the ICD-10 code for insomnia?', answer: 'Unspecified insomnia is G47.00. Insomnia due to a medical condition is G47.01 and other insomnia is G47.09. Insomnia not due to a substance or known physiological condition is coded in F51.0-, such as F51.01 primary insomnia.' },
      { question: 'What is the difference between G47.00 and F51.01?', answer: 'G47.00 is insomnia, unspecified, in the nervous system chapter. F51.01 is primary insomnia, in the mental and behavioral chapter, for insomnia not due to a substance or known physiological condition. Choose the code that matches the provider\'s documented cause.' },
      { question: 'What is the DSM-5 code for insomnia?', answer: 'In DSM-5 and DSM-5-TR, insomnia disorder maps to ICD-10-CM code F51.01 (primary insomnia). Other specified insomnia disorder maps to F51.09, and unspecified insomnia disorder maps to G47.00. Record DSM-5 specifiers such as episodic, persistent or recurrent in the note, and code comorbid mental or medical conditions separately.' },
      { question: 'What ICD-10 code is used for DSM-5-TR insomnia disorder?', answer: 'DSM-5-TR lists insomnia disorder with ICD-10-CM code F51.01. Comorbid mental or medical conditions are coded separately.' },
      { question: 'What is the ICD-10 code for insomnia due to anxiety or depression?', answer: 'Insomnia due to another mental disorder is F51.05. Code also the mental disorder itself, such as F41.1 for generalized anxiety disorder or the appropriate F32 or F33 code for depression.' },
      { question: 'Can G47.00 and F51.01 be billed together?', answer: 'The two subcategories have Excludes2 notes, so both can be reported only if the patient has two different documented conditions. For a single insomnia problem, report the one code that matches the documented cause.' },
      { question: 'What is the ICD-10 code for chronic insomnia?', answer: 'ICD-10-CM has no code just for chronic insomnia. Code the cause: F51.01 for chronic insomnia or insomnia disorder with no other cause, G47.01 when a medical condition causes it, F51.05 when a mental disorder causes it, and G47.00 when no cause is documented. Record the duration in the note.' },
      { question: 'What is the ICD-10 code for insomnia, unspecified?', answer: 'Insomnia, unspecified is G47.00. Use it only when the record does not state a type or cause, and update the code once the provider documents one.' },
      { question: 'Is G47.0 a billable code?', answer: 'No. G47.0 is a subcategory heading. Use a complete code such as G47.00, G47.01 or G47.09.' },
    ],
    closing: [
      'Insomnia coding comes down to one decision: does the documentation point to a physical or unspecified cause (G47.0-) or to a non-physiological or mental cause (F51.0-)? Code to that documentation, add the "code also" condition, and avoid header codes.',
      'Alpha Medi Assist\'s certified coders review behavioral health, neurology and primary care documentation before claims go out, so the diagnosis supports the service billed.',
    ],
    related: [
      { label: 'ICD-10 codes for anxiety', path: '/blog/what-is-the-icd-10-code-for-anxiety' },
      { label: 'ICD-10 codes for depression', path: '/blog/what-is-the-icd-10-code-for-depression' },
      { label: 'Psychiatry billing services', path: '/specialties/psychiatry' },
      { label: 'Neurology billing services', path: '/specialties/neurology' },
      { label: 'Medical coding services', path: '/medical-coding-services' },
      { label: 'Denial code CO-11: diagnosis inconsistent with procedure', path: '/denial-codes/co-11' },
    ],
    references: [CDC_ICD10CM_GUIDELINES, CMS_ICD10, APA_DSM, NHLBI_INSOMNIA, X12_CARC],
  },
  {
    slug: 'what-is-the-icd-10-code-for-ocd',
    codeSetChecked: 'FY2027 ICD-10-CM code set (effective October 1, 2026)',
    datePublished: '2026-12-17',
    dateModified: '2026-12-17',
    category: 'Coding',
    title: 'What Is the ICD-10 Code for OCD? F42.2 to F42.9 Explained',
    seoTitle: 'OCD ICD-10 Code: F42.2, F42.8, F42.9 & Hoarding Disorder',
    seoDescription:
      'ICD-10-CM codes for obsessive-compulsive disorder (OCD): F42.2 mixed obsessional thoughts and acts, F42.3 hoarding, F42.4 skin picking, F42.8 and F42.9.',
    excerpt:
      'Category F42 covers OCD and related disorders in ICD-10-CM: F42.2, F42.3, F42.4, F42.8 and F42.9, how to separate OCD from OCPD and anxiety, and claim rules.',
    intro: [
      'Short answer: obsessive-compulsive disorder (OCD) is coded in ICD-10-CM category F42. F42.2 (mixed obsessional thoughts and acts) is the primary billable code for OCD when both obsessions and compulsions are present. Category F42 also includes F42.3 (hoarding disorder), F42.4 (excoriation / skin-picking disorder), F42.8 (other obsessive-compulsive disorder) and F42.9 (obsessive-compulsive disorder, unspecified). F42 alone is a category header and is not billable.',
      'In DSM-5-TR, OCD and related disorders sit in their own chapter separate from anxiety disorders (category F41). This guide covers each F42 code, how to distinguish OCD from obsessive-compulsive personality disorder (F60.5) and related conditions, psychotherapy CPT pairing, and the claim errors that trigger rejections.',
    ],
    sections: [
      {
        heading: 'OCD ICD-10-CM codes at a glance',
        paragraphs: [
          'All five billable codes in category F42 require the fourth character on claims:',
        ],
        table: {
          caption: 'Obsessive-compulsive and related disorder codes in ICD-10-CM category F42',
          head: ['Code', 'ICD-10-CM description', 'DSM-5-TR match', 'When to report'],
          rows: [
            ['F42.2', 'Mixed obsessional thoughts and acts', 'Obsessive-compulsive disorder', 'Intrusive obsessions and repetitive compulsions/rituals are both documented'],
            ['F42.3', 'Hoarding disorder', 'Hoarding disorder', 'Persistent difficulty discarding possessions causing distress or impairment'],
            ['F42.4', 'Excoriation (skin-picking) disorder', 'Excoriation (skin-picking) disorder', 'Recurrent skin picking resulting in skin lesions despite attempts to stop'],
            ['F42.8', 'Other obsessive-compulsive disorder', 'Other specified obsessive-compulsive and related disorder', 'Documented OCD-spectrum presentation not classified in F42.2-F42.4 (note: BDD and hair-pulling have their own codes)'],
            ['F42.9', 'Obsessive-compulsive disorder, unspecified', 'Unspecified obsessive-compulsive and related disorder', 'OCD symptoms documented without detail supporting a more specific F42 code'],
          ],
        },
      },
      {
        heading: 'Related conditions often confused with category F42',
        paragraphs: [
          'Several conditions look similar clinically or appear in the same DSM-5-TR chapter, yet belong in different ICD-10-CM categories:',
        ],
        table: {
          caption: 'Conditions related to or confused with OCD and their ICD-10-CM codes',
          head: ['Condition', 'ICD-10-CM code', 'Coding rule'],
          rows: [
            ['Obsessive-compulsive personality disorder (OCPD)', 'F60.5', 'Personality disorder marked by perfectionism and rigidity rather than ego-dystonic obsessions and compulsions'],
            ['Body dysmorphic disorder (BDD)', 'F45.22', 'Coded under somatoform disorders in ICD-10-CM, not F42'],
            ['Trichotillomania (hair-pulling disorder)', 'F63.3', 'Coded under impulse disorders in ICD-10-CM, not F42'],
            ['Generalized anxiety disorder', 'F41.1', 'Excessive everyday worry without true obsessions/compulsions; code both F42.2 and F41.1 when both disorders are diagnosed'],
            ['Major depressive disorder', 'F32.- / F33.-', 'Often co-occurs with OCD; sequence the primary focus of the visit first'],
          ],
        },
      },
      {
        heading: 'F42.2 vs. F42.9: avoiding unspecified denials',
        paragraphs: [
          'F42.9 is valid at an initial urgent or primary care evaluation before a full diagnostic intake is finished. Once a psychiatrist, psychologist or therapist completes an evaluation documenting obsessions, compulsions or both, update the diagnosis to F42.2, F42.3, F42.4 or F42.8.',
          'Long-term psychotherapy claims (such as exposure and response prevention under CPT 90834 or 90837) billed indefinitely under F42.9 draw more payer medical-necessity scrutiny than claims carrying a specific diagnosis.',
        ],
      },
      {
        heading: 'Documentation and CPT pairing for OCD claims',
        bullets: [
          'Document the specific obsessions, compulsions or hoarding/skin-picking behaviors and functional impairment in the assessment.',
          'Record DSM-5-TR insight specifiers (good/fair insight, poor insight, absent insight/delusional beliefs) and tic-related status in the note; they do not change the F42.2 code.',
          'Pair F42.- codes with the appropriate behavioral health CPT code: 90791 for psychiatric diagnostic evaluation, 90832/90834/90837 for individual psychotherapy with exact session minutes, or E/M codes (99202-99215) for medication management.',
          'Watch for truncated header code "F42" (rejected as CARC 146) and missing prior authorizations for high-frequency outpatient therapy (CARC 197).',
        ],
      },
    ],
    faqs: [
      { question: 'What is the ICD-10 code for OCD?', answer: 'Obsessive-compulsive disorder is coded in category F42. F42.2 (mixed obsessional thoughts and acts) is the primary billable code for OCD, while F42.8 covers other specified OCD and F42.9 covers unspecified OCD.' },
      { question: 'What is the difference between F42.2 and F42.9?', answer: 'F42.2 specifies mixed obsessional thoughts and acts and is the standard billable code for confirmed OCD with obsessions and compulsions. F42.9 is obsessive-compulsive disorder, unspecified, reserved for cases where documentation does not yet support a specific F42 code.' },
      { question: 'What are the ICD-10 codes for hoarding and skin-picking disorder?', answer: 'Hoarding disorder is F42.3, and excoriation (skin-picking) disorder is F42.4. Both sit inside category F42.' },
      { question: 'Is OCD coded under F41 anxiety disorders?', answer: 'No. OCD is coded in category F42, not F41. If a patient has both OCD and generalized anxiety disorder, report both F42.2 and F41.1 when both are documented.' },
      { question: 'What is the difference between OCD (F42.2) and OCPD (F60.5)?', answer: 'OCD (F42.2) involves intrusive obsessions and compulsions, whereas obsessive-compulsive personality disorder (F60.5) is a pervasive pattern of preoccupation with orderliness, perfectionism and control.' },
      { question: 'Is F42 a billable ICD-10-CM code?', answer: 'No. F42 is a category heading. Claims require a fourth character such as F42.2, F42.3, F42.4, F42.8 or F42.9.' },
    ],
    closing: [
      'Clean OCD coding starts with moving off header code F42 and unspecified F42.9 as soon as the diagnostic evaluation establishes the presentation.',
      'Alpha Medi Assist bills and codes for behavioral health clinics, psychiatrists and counselors, matching DSM-5-TR assessments to billable ICD-10-CM and CPT codes.',
    ],
    related: [
      { label: 'ICD-10 codes for anxiety', path: '/blog/what-is-the-icd-10-code-for-anxiety' },
      { label: 'ICD-10 codes for depression', path: '/blog/what-is-the-icd-10-code-for-depression' },
      { label: 'ICD-10 codes for ADHD', path: '/blog/what-is-the-icd-10-code-for-adhd' },
      { label: 'Psychiatry billing services', path: '/specialties/psychiatry' },
      { label: 'Mental health counseling billing', path: '/specialties/mental-health-counseling' },
      { label: 'Medical coding services', path: '/medical-coding-services' },
      { label: 'Denial management services', path: '/denial-management-services' },
    ],
    references: [CDC_ICD10CM_GUIDELINES, CMS_ICD10, APA_DSM, X12_CARC],
  },
]
