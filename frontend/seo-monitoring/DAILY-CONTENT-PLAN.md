# Daily content, indexing and landing-page plan (from 29 Nov 2026)

The 7-day rule is waived by the owner (29 Nov 2026). Recently edited pages may be improved again when the data justifies it.

## 1. Where we stand (measured 29 Nov 2026)

**Google Search Console, last 7 days**
- About 420–500 impressions a day (record 497 on 28 Nov).
- About 1 click every two days.
- Average position about 30–40.

**Pages close to the top**

| Page | Position |
|---|---|
| void claim | 5.4 |
| paid-claim reversal | 8.5 |
| rendering vs referring | 9.8 |

**Highest-impression pages:** ICD-10 for ADHD (627 a week, #30) and anxiety (393, #44). They have impressions but no clicks, because they sit on pages 3–5.

**Index status**
- About 51 of 83 pages indexed at the last full inspection (25 Nov).
- New pages are "Discovered, not indexed" or "unknown" for 1–2 weeks.

**Lighthouse, mobile, simulated slow 4G**

| Page | Before | After the 29 Nov fix |
|---|---|---|
| Homepage | 56 | 75 |
| Billing services | 56 | 75 |
| ADHD article | 56 | 79 |
| CO-97 guide | 56 | 79 |

- LCP went from about 10 s to about 4 s.
- The main JavaScript bundle went from 1.47 MB to 314 KB.

**AI answers (AEO/GEO): not measured yet.**
- OpenSEO AI-visibility tracking needs credits, and the account has 2 left.
- "Zero" has not been measured; it means we have no baseline.
- How to measure: section 6.

## 2. Daily cadence (automated, 12-hour scheduled runs)

**Morning run (about 00:40 UTC): one new article**
1. Take the top item from the calendar below, or from CONTENT-BACKLOG.md "Ready".
2. Verify every fact against an official source: CMS, eCFR, CDC/NCHS ICD-10-CM, AMA, X12, NUCC.
3. If a fact cannot be verified, leave it out.
4. Write it in the house format:
   - a "Short answer" in the first 2 sentences;
   - definition, then sections, then a table or bullets;
   - an "Illustrative example" where it helps;
   - 5–6 FAQs that match real queries;
   - a Sources list.
5. Link it from at least 2 related existing pages (denial guide extras, related lists, landing pages) and from the blog hub. The blog hub link is automatic.
6. Build and audit:
   - title 60 characters or fewer, description 155 or fewer;
   - one H1, no em dashes;
   - FAQ schema present, no console errors, no mobile overflow.
7. Push to main and confirm the deploy, including the citation link check.
8. Submit through IndexNow (Bing, Yandex and others; Bing also feeds ChatGPT search and Copilot).
9. Log it in LOG.md.

**Evening run (about 12:40 UTC): one landing page enhancement plus monitoring**
1. Pull Search Console data (date, page, query), striking-distance queries and cannibalization; inspect key URLs.
2. Make up to 3 data-justified fixes: titles and descriptions for low-CTR pages, FAQs for unanswered queries, internal links.
3. Enhance the next landing page on the roadmap (section 4).
4. Build, push, IndexNow, log.

## 3. Indexing workflow (every new or changed page)

**Automatic**
- The sitemap.xml lastmod changes only when content changes.
- IndexNow is submitted on every run.
- The internal links in step 5 above, plus the HTML sitemap.

**Owner (needed for Google)**
1. Add the GitHub secret `GOOGLE_SA_JSON`.
   - Use a newly created service-account key, since the one pasted in chat must be rotated.
   - Add the service account as a user on the Search Console property.
   - The deploy job then submits the sitemap to Google automatically. Today the log says "GOOGLE_SA_JSON not set: skipping Search Console sync".
2. In Search Console, URL Inspection, "Request indexing" (about 10 a day):
   - each new article the day it is published;
   - `/denial-management-services`, `/denial-codes`, `/revenue-cycle-management-services` and `/medical-credentialing-service`, which are still not indexed.
3. Bing Webmaster Tools: verify the site (import from Search Console) and submit the sitemap. ChatGPT search and Copilot rely on Bing's index.
4. The Google Indexing API is not used. Google limits it to job-posting and livestream pages.

## 4. Landing page roadmap (one per evening run)

| # | Page | Status | Enhancement |
|---|---|---|---|
| 1 | /revenue-cycle-management-services | **Done 29 Nov** (841 → 1,758 words, 5 → 10 FAQs) | Process steps, KPI formula table, in-house vs outsourced table, problems we fix, onboarding |
| 2 | /medical-billing-for-small-practices | **Done 29 Nov** (737 → 1,168 words, 4 → 7 FAQs) | Cost-to-collect worksheet, how we work, what to look for |
| 3 | Homepage | **Done 29 Nov** | 8 visible FAQs with FAQPage schema, entity definition ("What is Alpha Medi Assist?") |
| 4 | /denial-management-services | Next | Denial workflow by CARC group, top 10 codes table linking all 22 guides, appeal levels (Medicare 5 levels), prevention checklist |
| 5 | /medical-credentialing-service | **Done 30 Nov** (1,355 → 2,242 words, 6 → 11 FAQs) | Credentialing vs enrollment vs privileging table, 8-step enrollment process, documents checklist, maintenance table, denial causes; template now supports guide sections |
| 6 | /medical-coding-services | Next | Code sets table, audit process, E/M MDM vs time, modifier links (25, 59), coding accuracy FAQs |
| 7 | /medical-payment-posting-services | Next | ERA vs EOB, CARC/RARC posting rules, underpayment detection, credit balances |
| 8 | /medical-billing-services | Next | Comparison table vs in-house, pricing models, specialty table |
| 9 | /virtual-medical-receptionist-services, /virtual-medical-assistant-services | Next | Task lists, HIPAA, hours/coverage FAQs, "best virtual medical receptionist in Florida" query |
| 10 | Top specialty pages by impressions: radiology, pain management, gastroenterology, rheumatology | Next | Specialty CPT families, payer rules, denial table links, specialty FAQs |
| 11 | /medical-billing-services-florida, -virginia | **Blocked** | Only with state facts verified from official sources (owner rule) |

## 5. 30-day article calendar

Picked from demand the site already shows in Search Console:
- ICD-10 mental health codes: the most impressions on the site;
- claims and A/R terms: void, reversal, recoupment and rendering already rank top 10;
- denial codes;
- modifiers.

| Day | Article | Cluster |
|---|---|---|
| 1 | ERA vs EOB: how to read a remittance | Claims & A/R |
| 2 | ICD-10 code for insomnia | ICD-10 |
| 3 | Corrected claim (frequency code 7): when and how to send one | Claims & A/R |
| 4 | ICD-10 code for OCD (F42) | ICD-10 |
| 5 | CO-204: service not covered under the patient's benefit plan | Denial codes |
| 6 | Modifier 26 and TC: professional vs technical component | Modifiers |
| 7 | ~~ICD-10 code for adjustment disorder~~ covered by the PTSD page (FAQ added 30 Nov); use CO-216 instead (5 impressions for "co 216 denial code") | Denial codes |
| 8 | Coordination of benefits: primary vs secondary insurance | Claims & A/R |
| 9 | ICD-10 code for schizophrenia (F20) | ICD-10 |
| 10 | NPI Type 1 vs Type 2 | Credentialing |
| 11 | CO-167: diagnosis not covered | Denial codes |
| 12 | ICD-10 code for alcohol use disorder (F10) | ICD-10 |
| 13 | Place of service codes: the most used POS codes | Claims |
| 14 | Medicare ABN: when it is required | Medicare |
| 15 | ICD-10 code for eating disorders (F50) | ICD-10 |
| 16 | Modifier 95 and telehealth billing | Modifiers |
| 17 | CO-198, CO-216 or CO-253 (whichever has more impressions) | Denial codes |
| 18 | ICD-10 code for dementia (F03, G30) | ICD-10 |
| 19 | Credit balances and patient refunds | Claims & A/R |
| 20 | ICD-10 code for hypertension (I10) | ICD-10 |
| 21 | Clean claim rate: how to calculate and improve it | KPIs |
| 22 | ICD-10 code for type 2 diabetes (E11) | ICD-10 |
| 23 | Modifier 57 vs 24 vs 25 | Modifiers |
| 24 | Provider taxonomy codes | Credentialing |
| 25 | ICD-10 code for low back pain (M54.5x) | ICD-10 |
| 26 | Medicare crossover claims | Claims & A/R |
| 27 | CO-170 / CO-185 provider-type denials | Denial codes |
| 28 | ICD-10 code for obesity and BMI Z68 codes | ICD-10 |
| 29 | Medical necessity denials (CO-50) vs. non-covered (CO-96) | Denial codes |
| 30 | Write-offs in medical billing: contractual vs bad debt | Claims & A/R |

Order can change when Search Console shows a new query with demand. New demand wins over the calendar.

## 6. AEO and GEO: what is in place and what is missing

**In place on the site**
- robots.txt allows GPTBot, OAI-SearchBot, ChatGPT-User, ClaudeBot, Claude-SearchBot, PerplexityBot, Google-Extended, Applebot-Extended and Bingbot.
- llms.txt (23 KB) and llms-full.txt contain key facts and every page.
- Organization and ProfessionalService schema, with knowsAbout, sameAs and two offices.
- FAQPage schema on 83 pages (512 Q&As), built from the visible FAQ text.
- Answer-first "Short answer" paragraphs on every article and guide.
- Sources lists that point to CMS, eCFR, CDC, AMA and X12.
- A preferred-source button for Google.

**Missing: these need the owner, because AI engines cite brands that other sites mention**
- Business listings, with the same name, address and phone (NAP) everywhere:
  - Google Business Profile for both offices;
  - Bing Places;
  - Apple Business Connect;
  - Yelp;
  - healthcare billing directories.
- Real client reviews on Google and Clutch or G2. Do not reuse the 3 repeated site testimonials until the owner confirms they are real.
- Mentions and backlinks: guest articles on healthcare and practice-management sites, a local chamber of commerce, LinkedIn articles from the company page.
- A named, credentialed reviewer (for example a CPC or CCS coder) shown on the guides. This is an E-E-A-T and AI-trust signal, and it needs the person's consent and real credentials.
- Sources for the homepage figures: 98% net collection, 92% first-pass, 72-hour turnaround, 99%, 10%, 12%.

**Measurement (monthly)**
- Paid, when credits are added: OpenSEO AI visibility. Track 20 prompts, for example:
  - "best medical billing company for small practices";
  - "what does CO-97 mean";
  - "ICD-10 code for ADHD";
  - "outsourced RCM company Florida".
- Free, manual: ask the same 10 prompts in ChatGPT, Perplexity, Gemini and Copilot once a month, record whether alphamediassist.com is cited, and log the result in LOG.md.
- Google AI Overviews: Search Console counts AI Overview impressions under web search. Watch the striking-distance queries.

## 7. KPIs to watch (weekly, in LOG.md)

| KPI | 29 Nov baseline | 30-day target (realistic) |
|---|---|---|
| Impressions a day | 420–500 | 800+ |
| Clicks a week | about 3 | 20+ |
| Pages indexed (Google) | about 51 of 83 at the last check | 80+ of 120 |
| Queries in the top 10 | about 4 | 15+ |
| Lighthouse mobile performance | 75–79 | 85+ |
| AI citations (manual 10-prompt check) | not measured | first baseline recorded |

Targets depend on Google crawling and indexing the new pages. Rankings cannot be forced or guaranteed; the plan raises the odds with consistent, useful, well-linked content.
