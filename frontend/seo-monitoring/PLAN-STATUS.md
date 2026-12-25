# SEO Plan (20 Nov 2026): implementation status

Source: "Alpha Medi Assist SEO Plan", prepared by DEVSYNX on 20 Nov 2026. Keyword map: `keyword-map-2026-11-20.csv` (Semrush US volumes and KD as supplied in the plan).
Rule kept from the recovery plan: nothing is published that needs facts we do not have (no invented case studies, credentials, client names or partnerships).

## Done (20 Nov 2026)

| Plan item | What was done | URLs | How to validate |
|---|---|---|---|
| www fix (wk 1-2) | Already live since Nov: www → bare domain 301 and matching canonical. Checked in every deploy | all | Deploy log "www → bare domain redirect: 301" |
| Denial code pages (wk 3-4, first 4) | New hub plus 4 code pages. Each has a one-sentence definition first (AEO), an at-a-glance box, the official CARC wording, causes, remark codes, fix steps, appeal and prevention guidance, FAQ (FAQPage schema), sources and a lead form | /denial-codes, /denial-codes/co-16, /co-97, /co-45, /pr-1 | GSC impressions for "co 16 denial code" (1,600/mo), "co 97 denial code" (1,600), "co 45 denial code" (1,000), "pr 1 denial code" (320) |
| Internal links to the new pages | Footer "Denial Codes Guide", specialty related links, the denial management page and the old denial-codes blog post all point to the new pages | site-wide | Prerender output |
| Rebuild /medical-billing-services (wk 3-4, partial) | Added: pricing models table, what affects price, monthly metrics with definitions, signs it is time to outsource, first-90-days timeline, 3 new FAQs. Main content is now about 1,700 words | /medical-billing-services | Position for "medical billing services" (4,400/mo, KD 10) and "outsourced medical billing" |
| FAQ schema on specialty pages | Already on 15 specialty pages via the specialty billing guides | /specialties/* | Rich results test |
| Specialty page upgrades (wk 5-8, 6 pages) | Dermatology, orthopedics, pain management, internal medicine, urology and radiology each gained a "Payer and coverage rules" card (Medicare global periods, LCDs, prior authorization, frequency rules, 26/TC ownership) and links to the 4 denial-code guides most relevant to that specialty. Orthopedics title and H1 retargeted to "Orthopedic Billing Services" (480/mo). These pages already had codes, modifiers, denial drivers, documentation and FAQ schema. Mini case studies are still blocked (need real client data) | /specialties/dermatology, /orthopedics, /pain-management, /internal-medicine, /urology, /radiology | Positions for each page's keyword-map target over 4–8 weeks |
| Denial code pages (wk 5-8, 4 more) | CO-4 (modifier), CO-11 (diagnosis vs procedure), CO-18/OA-18 (duplicate), CO-22 (coordination of benefits). Same template as the first 4; the hub now lists 8 guides | /denial-codes/co-4, /co-11, /co-18, /co-22 | GSC impressions per code page |
| Denial code pages (wk 9-12, 4 more) | CO-29 (timely filing), CO-50 (medical necessity, incl. ABN / PR-50), CO-109 (wrong payer or contractor), CO-197 (authorization absent, vs CO-198). The hub now lists 12 guides. Radiology links to CO-197, pain management to CO-50 and CO-197 | /denial-codes/co-29, /co-50, /co-109, /co-197 | GSC impressions per code page |
| Blogs (wk 9-12) | New: "In-house vs. outsourced medical billing" and "Annual CPT, ICD-10 & HCPCS updates". Two topics overlapped existing ranking posts, so those posts were expanded instead of creating competing URLs: the billing cost guide gained a "cost by specialty" section, and the credentialing guide gained a "timelines by payer type" section | /blog/in-house-vs-outsourced-medical-billing, /blog/annual-cpt-code-updates-how-practices-should-prepare, /blog/how-much-does-medical-billing-cost, /blog/how-long-does-medical-credentialing-take | GSC impressions; queries per post |

## Blocked: needs facts or decisions from the owner

| Plan item | What is needed |
|---|---|
| Case study on /medical-billing-services and specialty pages | Real before/after numbers from a client, ideally with written permission to name them (or an anonymised version they approve) |
| Proof for "98% net collection rate" and "90+ specialties" | The source for these figures. If they cannot be shown, we should soften the wording |
| EHR/software section (Kareo/Tebra, AdvancedMD, eClinicalWorks, athenahealth) | Confirmation of which systems the team actually works in today |
| Author and reviewer box with credentials (CPC, CPB) | Real names and credentials of the people who write or review the guides |
| Certifications and trust page (AAPC, HFMA, HIPAA) | Which certifications and memberships the company and staff actually hold; HIPAA policies, such as training and risk assessment, that can be described |
| Separate phone number and address | A dedicated number for this brand. Confirm whether the Spotsylvania, VA office is a real staffed office (needed before a Google Business Profile) |
| Disavow file | A backlink export from Semrush (Backlinks → Referring domains). Upload the resulting `disavow.txt` in Search Console's Disavow tool; I can prepare the file from the export |
| Stop paid link packages | Owner action |
| Behavioral health, physical therapy and chiropractic pages | Confirm these are services you sell. Behavioral health must be scoped against the existing psychiatry and mental-health pages to avoid cannibalization |
| Dental billing page | Only if dental billing is offered |

## Next (per plan timeline)
- Weeks 5-8 remaining: 3 new specialty pages (waiting for owner confirmation); 6 clean links (need owner accounts and outreach).
- Weeks 9-12: done (see above); review rankings against the targets at day 30.
- Clean links: healthcare directories, EHR marketplaces, guest posts. These need owner accounts and outreach.

## Targets (from the plan) vs. measurement
Day 30 / 60 / 90: ranking keywords 60 / 150 / 300; top-20 keywords 3 / 15 / 40; organic visits 50 / 300 / 900; leads 1 / 4 / 10.
Leads cannot be measured until GA4 (`VITE_GA_MEASUREMENT_ID`) is set; form emails are the fallback count.

---

# Detailed SEO Plan (23 Nov 2026): implementation status

Source: `CLAUDE_CODE_PLAN_alphamediassist_com.md` by DEVSYNX. Rules applied: no em dashes; titles of 60 characters or fewer; descriptions of 155 or fewer; one H1; 7-day rule (pages edited in the last 7 days get only title, meta and FAQ changes now); IndexNow/Bing only.

## Done on 23 Nov 2026

| Plan item | Before | After | Validation |
|---|---|---|---|
| Titles of 60 characters or fewer (sitewide) | 21 titles over 60 (up to 68) | 0 over 60 | Build audit script over dist/*.html |
| No em dashes | 25 in specialty data (repeated testimonial quote, general surgery intro) | 0 in src | grep |
| Week 1: orthopedic merge | /specialties/orthopedic-surgery and /specialties/orthopedics competed | 301 from orthopedic-surgery to orthopedics; the surgery billing guide is shown on orthopedics; removed from sitemap, hub and menu | .htaccess rule; deploy check follows redirect to 200 |
| Week 1: prerender check | already prerendered | unchanged: 73 pages, each with its own title, meta, canonical, one H1 and text | Build output; GSC URL Inspection |
| Week 1: bot-check check | not monitored | Deploy now requests 3 pages as Googlebot and Bingbot and warns if "One moment, please" is served (warning only, because runner IPs are not real crawler IPs) | Deploy log; confirm with Search Console URL Inspection, Live test |
| Week 2: /medical-billing-services (7-day rule: meta and FAQs only) | meta from 19 Nov | Plan meta; 3 new FAQs (small-practice ROI, switching time, who owns the A/R) | FAQ schema rebuilt from visible text |
| Specialty FAQs to 5 (7-day rule) | 3 specialty-specific FAQs each | 5 for radiology (teleradiology, TC vs 26), pain management (UDT 80305-80307 / G0480-G0483, opioid documentation), rheumatology (E/M on infusion day, JW/JZ), orthopedics (57/58/78/79, workers' comp and auto) | FAQ schema 397 to 402 Q&As |
| Titles matching the keyword map | e.g. "Anesthesia Billing Company & Coding Services" | "Anesthesia Billing Services & Coding" (keyword-map target, pos 11); pain management keeps "Pain Management Billing Company" (top query) | GSC positions |
| Already done before this plan | | Denial hub and 12 guides, /denial-management-services, cost guide (/blog/how-much-does-medical-billing-cost, kept at its URL instead of a new /medical-billing-cost to avoid two pages competing), reversal/recoupment and prior-auth posts, ProfessionalService + Service + BreadcrumbList + FAQPage schema, IndexNow | |

## Scheduled by the 7-day rule

| From | Page | Work |
|---|---|---|
| 25 Nov | Homepage | Add links to /medical-billing-services, the top 8 specialty pages and /denial-codes; proof notes next to each percentage (needs owner sources) |
| 27 Nov | 12 denial-code guides | Add an example scenario and links to 2 specialty pages to each guide |
| 27 Nov | Radiology, pain management, rheumatology, orthopedics | Turn the "denial codes ... see most often" box into a "Common denials in [specialty]" table; new body sections (teleradiology, drug testing, infusion E/M, global surgery and DME) |
| 27 Nov | /medical-billing-services | H1 "Medical Billing Services for Independent Practices and Groups"; "Onboarding in 30 days" section; software and results sections once the owner confirms |

## Owner decisions and TODOs (nothing invented in the meantime)
- **Homepage figures:** sources for 98%, 92%, 99%, "up to 10%" and "12% within six months". Without a source, the plan says to remove the figure.
- **Testimonials:** the same three testimonials ("Dr. Theo James", "Emilia Munro", "Dr. Branden Griffiths") appear on about 23 specialty pages. If they are not real, attributable clients, they should be replaced with real reviews or removed. This is a trust and FTC risk on a health/money site.
- **Pricing:** the real pricing model. **Software:** which EHR/PM systems the team uses. **Reviewer:** a coder or billing manager with CPC/CCS credentials.
- **Services offered:** chiropractic and dental billing (yes/no). Confirm behavioral health and physical therapy before those pages are built (weeks 7 to 8).
- **Disavow (week 1):** a Semrush or Search Console backlinks export so the disavow file can be built.
- **Directories and reviews:** Clutch, GoodFirms, Crunchbase, MGMA, HFMA, and Google reviews from current practices.

---

# Site Structure & Location Pages Plan (24 Nov 2026): implementation status

Source: `CLAUDE_CODE_STRUCTURE_medi.md` + `Alpha_Medi_Assist_Page_Map_24-Nov-2026.csv`. Governing rule: **no location page is published until the owner confirms the office, clients in that state, and the state facts are verified from official sources.**

## Done on 24 Nov 2026 (week 1)

| Item | Before | After | Validation |
|---|---|---|---|
| 301 /specialties/orthopedic-surgery | two competing pages | 301 to /specialties/orthopedics (done 23 Nov); not in sitemap | Deploy check follows redirect to 200 |
| 301 /virtual-medical-assistant/ | 301 since 19 Nov | unchanged; not in sitemap. It still shows in GSC from older impressions, which will fade | Deploy check |
| Sitemap clean-up and lastmod | 58 of 73 URLs got the build date on every deploy | lastmod comes from a per-page content fingerprint (`src/seo/lastmod.json`) and changes only when a page's title, description or main text changes | Two consecutive builds give an identical manifest |
| HTML sitemap | none | /sitemap lists every indexable page in 6 groups, built from the route registry; linked in the footer | Prerendered, 1 H1, title 27 chars, no mobile overflow |

## Blocked: owner confirmation and official-source verification needed

| Pages (from the page map) | Needs |
|---|---|
| /locations hub | Confirmation that the Spotsylvania, VA office is real and staffed (the plan targets "near me", which needs a real office). Decide whether the St. Petersburg "Ste 23684" address is a mailbox |
| 14 state pages (TX, CA, NY, PA, NJ, GA, NC, MD, OH, MI, IL, AZ, CO) | Which states have current clients. The state facts (Medicaid program, MAC jurisdiction, prompt-pay and surprise-billing rules) must be verified on cms.gov and state sites; cms.gov is not reachable from the build sandbox, so verification needs a reachable environment or a reviewer |
| 5 city pages (Houston, Dallas, Miami, Los Angeles, Chicago) | Same, plus real local knowledge; the plan forbids name-swap pages |
| Florida (Miami, Tampa sections) and Virginia upgrades | Owner confirmation; the 7-day rule also applies (FL/VA changed 19 to 22 Nov, so not before 26 to 29 Nov) |
| Header "Locations" dropdown, homepage links to /locations and top state pages | After the state pages exist |
| Separate phone number | Owner decision. +1 424-542-7170 is shared with zingoassist.us and alphaaheadllc.com |
| Behavioral health, physical therapy, chiropractic | Confirm the services are offered |
| Results per state, pricing model, credentialed reviewer | From the owner |

## Internal-link map (section 6): status
- Specialty pages link to /medical-billing-services and the denial-code hub (related links). The 6 upgraded specialties link to 4 code guides each.
- Denial-code pages link to /denial-management-services and the hub. Links to 2 specialty pages are scheduled for 27 Nov (7-day rule).
- Blog: the ADHD post should link to the psychiatry and mental-health pages (behavioral health once it exists). Scheduled for 30 Nov (ADHD post edited 23 Nov).
- Footer: both offices, the FL/VA pages and the HTML sitemap are linked. Homepage links scheduled for 25 Nov.

## 24 Nov 2026 (owner instruction: do the scheduled items now; the 7-day rule was waived)

| Item | Before | After |
|---|---|---|
| Denial-code guides (12) | no example; linked only to the hub and the service page | "Example" section on each (labelled illustrative, not a client case) plus links to 2 relevant specialty pages and the denial management service |
| Specialty pages: common denials | link box | "Common denials in [specialty] billing" table on the 6 upgraded pages, with the specialty reason for each code and a link to the guide |
| Specialty pages: 2 denial guides each | 6 pages | All specialty pages: related links now include CO-16 and CO-97 |
| Homepage links | /medical-billing-services only (hero) | "Explore our billing services" block: billing, denial management, credentialing, denial codes, 8 specialties, FL and VA |
| /medical-billing-services H1 | "Outsourced Medical Billing Services for Healthcare Practices" | "Medical Billing Services for Independent Practices and Groups" (plan) |
| ADHD and anxiety posts | linked only to services | Also link to psychiatry billing, mental health billing and medical coding |
| Descriptions of 155 characters or fewer | 33 over 155 (the earlier audit missed them because of the meta tag attribute order) | 0 over 155; all titles 60 or fewer; one H1 per page |

Still with the owner: the "onboarding in 30 days" section (the site currently says "within a few days"; needs the owner's real process), software/results sections, all state and city pages, the /locations hub, phone number, testimonials and homepage figures.

---

# On-page plan, group 1: click-through on page-1 articles (30 Nov 2026)

Data: Search Console, last 14 days (pages) and 28 days (queries). These pages rank on or near page 1 but get almost no clicks.

| Page | Position / impressions / clicks (14 days) | Before | After |
|---|---|---|---|
| /blog/what-is-void-claim-in-medical-billing | 5.6 / 306 / 2 | "Void Claim in Medical Billing: Frequency Code 8 Explained" | Title "Void Claim in Medical Billing: Meaning, Code 8 vs Code 7"; new description; "Claim frequency codes at a glance" table (1, 7, 8); FAQs for "claim voided" on an EOB, voided vs denied, rebilling after a void (queries: claim voided meaning, voided claim code, voided claim rebill) |
| /blog/rendering-vs-referring-provider | 12.2 / 285 / 0 | "Rendering vs. Referring Provider: Meaning in Billing" | Title "Rendering Provider Meaning vs Referring and Billing" (most impressions are "rendering provider meaning/definition" at #20 to #49); "Provider roles at a glance" table with CMS-1500 items and 837P loops; FAQs for referring = rendering, servicing provider, requesting vs servicing on prior authorization (queries at #1 to #20) |
| /blog/can-an-health-insurance-company-reverse-a-paid-claim | 9.9 / 103 / 0 | "Can an Insurance Company Reverse a Paid Claim? (Yes)": the answer was in the title, so no reason to click | Title "Can Insurance Reverse a Paid Claim? Reasons and Limits"; description promises reasons, time limits, disputes; FAQs for duplicate payments and spotting a reversal on the 835 |

All three: dateModified 2026-11-30 (Article schema), FAQ schema rebuilt from the visible FAQs (7, 7 and 6 Q&As), titles 51 to 56 characters, descriptions 148 to 151, one H1, no em dashes, no mobile overflow, no console errors.

Template: blog sections now support an optional `table` (caption, head, rows), rendered as a real HTML table inside a horizontal-scroll wrapper. Tables give search and AI answer engines clean facts to quote.

Check on 7 and 14 December: CTR and clicks for these 3 pages in Search Console (compare with the numbers above).

---

# On-page plan, group 2: specialty pages ranking on pages 3 to 8 (30 Nov 2026)

Data: Search Console, 28 days. The queries are commercial ("radiology billing company", "outsource imaging centers billing", "pain management billing company", "gastroenterology billing services", "hepatology billing services", "rheumatology billing company", "dermatology medical billing").

Main finding: on every specialty page the unique content (the "billing at a glance" block with codes, modifiers, denial drivers, payer rules, common denials and specialty FAQs) sat at the bottom, below generic sections shared by all specialty pages (About, Why choose, process, testimonials). The hero text was generic too.

| Page | Position (28 days) | Changes |
|---|---|---|
| /specialties/radiology | "radiology billing services" #42 (54 impr), "radiology billing company" #29 | Title "Radiology Billing Services \| Imaging Center Billing Company"; H1 "Radiology Billing Services for Radiologists and Imaging Centers"; description names teleradiology and imaging centers |
| /specialties/pain-management | "pain management billing company" #79 (32 impr) | Title kept (already matches); H1 "Pain Management Billing Company for Pain Clinics" |
| /specialties/gastroenterology | "gastroenterology billing services" #79 (26), "hepatology billing services" #74 | Title and H1 "Gastroenterology and Hepatology Billing Services"; new description (old one was generic) |
| /specialties/rheumatology | "rheumatology billing company" #61 (16), "services" #61 (15) | Title "Rheumatology Billing Company & Services \| Alpha Medi Assist"; H1 for practices and infusion suites; new description |
| /specialties/dermatology | "dermatology medical billing" #51 | Title kept; new description (biopsy, excision, Mohs, modifier 25, cosmetic vs. covered) |

All five:
- Hero paragraph rewritten answer-first: who the service is for and what is billed, in two sentences (AEO and GEO: the first text on the page now answers "who does X billing").
- The specialty block moved directly below the hero, so codes, modifiers, payer rules, common denials and FAQs come first.
- Titles 48 to 59 characters, descriptions 151 to 155, one H1, FAQ schema unchanged (9 to 11 Q&As), no mobile overflow, no console errors.

Not changed (owner decision): the hero badge "Dr. Samuel, 5/5, 6 years working with AlphaMedi Assist" and the shared testimonials. If they are not real, attributable clients, they should be removed.

Check on 14 December: position for the queries above.

---

# On-page plan, group 3: contextual links from articles to service pages (30 Nov 2026)

Data: the 26 articles had 2,000+ impressions in 14 days, while /medical-billing-services, /revenue-cycle-management-services and /denial-management-services had under 5 each. Every page already links to the service pages from the header menu; what was missing were links inside the article text, with descriptive anchors, where the reader's next step is.

| Change | Detail |
|---|---|
| Service callout after each article's introduction (`src/data/blogServiceLinks.ts`) | All 26 articles. One or two sentences matched to the article: denial articles → denial management; void, CMS-1500, timely filing → medical billing; ERA, reversal, recoupment → payment posting; prior authorization and billing cycle → RCM; modifiers and CPT updates → medical coding; ICD-10 behavioral health articles → mental health and psychiatry billing; credentialing → credentialing; cost and in-house vs outsourced → medical billing and small practices |
| Inline links in article text | Intro, paragraphs, bullets and closing now render `[anchor](/path)` as links (`src/utils/inlineLinks.tsx`), so future articles can link in context |
| New in-content links | medical billing 8, psychiatry 7, mental health 6, denial management 5, medical coding 5, RCM 4, payment posting 3, credentialing 2 |

Checks: 26 of 26 articles have a callout, 0 broken links, no mobile overflow, no console errors, client-side navigation from a callout link works.

Check on 14 December: impressions and positions for the service pages above.

---

# On-page plan, group 4: denial codes cannibalization (30 Nov 2026)

Data: Search Console, 28 days. /blog/common-claim-denial-codes-and-how-to-fix-them (171 impressions in 14 days, position 72) showed for the same queries as the code pages ("co 16 denial code", "co 97", "co 197", "co 29"), with both URLs at positions 60 to 98. It also drew queries for codes without their own page: "co 253 denial code" (about 30 impressions), CO-216, CO-107, CO-5, CO-58, CO-226, CO-A1, OA-133. "pr 1 2 3 in medical billing" was split across the PR-1, PR-2 and PR-3 pages.

| Change | Detail |
|---|---|
| 301 /blog/common-claim-denial-codes-and-how-to-fix-them → /denial-codes | Post removed; redirect emitted to .htaccess, _redirects and web.config; out of sitemap and llms.txt. Internal links in 4 data files and the hub now point to /denial-codes |
| New guide /denial-codes/co-253 (sequestration) | Same template as the other code guides: 2% Medicare fee-for-service reduction, history (April 2013 start, May 2020 to March 2022 suspension, 1% April to June 2022, 2% from July 2022), applied after deductible and coinsurance, not billable or appealable, worked example ($80 Medicare share, $1.60 reduction), 5 FAQs. Sources: X12 CARC, CMS Claims Processing Manual |
| Hub: PR-1 vs PR-2 vs PR-3 table | Deductible, coinsurance, copay with links to each guide (answers "pr 1 2 3 in medical billing") |
| Hub: "Other common denial codes" table | Extended from 3 to 9 codes the blog post ranked for (CO-5, CO-58, CO-107, CO-167, CO-198, CO-216, CO-226, CO-A1, OA-133), with a new "What to do" column. Meanings are paraphrased in plain English |
| Hub: FAQs | 3 new (PR-1/2/3, CO-253, first step when a claim is denied): 7 in total, in FAQ schema |
| Hub: description | Names PR-2, PR-3 and CO-253 |

Checks: 94 pages built (one post removed, one guide added), 0 broken internal links, titles 51 and 58 characters, descriptions 139 and 152, one H1, no em dashes, no mobile overflow, no console errors.

Check on 14 December: the old blog URL should leave Search Console; impressions and positions for /denial-codes, /denial-codes/co-253 and the code pages.

---

# On-page plan, group 5: ICD-10 ADHD and anxiety articles (30 Nov 2026)

Data: Search Console, 14 days. ADHD 879 impressions at position 29, anxiety 494 at position 44 (the two highest-impression pages on the site, 0 clicks). Many ADHD queries use the DSM-5-TR wording ("adhd combined presentation f90.2", "adhd inattentive presentation icd 10", positions 25 to 57); the article's code list used only the ICD-10-CM "type" wording. Anxiety queries include "unspecified anxiety disorder" (#60), "other specified anxiety disorder" (#22) and "gad icd 10".

| Page | Changes |
|---|---|
| /blog/what-is-the-icd-10-code-for-adhd | "At a glance" bullets replaced by a table: code, ICD-10-CM description, DSM-5-TR presentation, when to use (F90.0 to F90.9). Title "ADHD ICD-10: F90.0 Inattentive, F90.2 Combined Presentation"; description names the presentations. 3 FAQs: combined presentation (F90.2), predominantly inattentive presentation (F90.0), other specified ADHD (F90.8). dateModified 30 Nov |
| /blog/what-is-the-icd-10-code-for-anxiety | F41 and F40 bullet lists replaced by two tables (code, description, DSM-5-TR diagnosis, notes). Title "Anxiety ICD-10 Code: F41.9 Unspecified, F41.1 GAD & More"; description leads with unspecified, GAD and other specified. 3 FAQs: unspecified anxiety disorder (F41.9), other specified anxiety disorder (F41.8), panic attacks (F41.0, F40.01 with agoraphobia). dateModified added (30 Nov) |

Checks: titles 59 and 56 characters, descriptions 142 and 150, one H1, FAQ schema 12 and 14 Q&As, no em dashes, no mobile overflow, no console errors. Codes and descriptors are unchanged from the existing article text (ICD-10-CM FY2027 and DSM-5-TR); only the format and query wording changed.

Check on 14 December: positions for "adhd combined presentation", "adhd inattentive presentation", "unspecified anxiety disorder", "other specified anxiety disorder", "anxiety icd 10", "adhd icd 10".

---

# On-page round 2 (30 Nov 2026)

Data: Search Console, 28 days.

| Page | Queries (position) | Changes |
|---|---|---|
| /specialties/neurology | "neurology billing services" (#62), "neurology billing company" (#59) | New "billing at a glance" block (it had none): EEG 95816/95819, nerve conduction 95907 to 95913, needle EMG add-ons 95885/95886, chemodenervation 64615 with J0585, modifiers 26/TC, 25, JW/JZ, denial drivers, documentation, payer rules (Medicare LCDs for NCS/EMG, prior authorization for botulinum toxin), common denials table (CO-151, CO-197, CO-50, CO-4) and 3 FAQs. Title "Neurology Billing Company & Services"; H1 and description rewritten; answer-first hero text |
| /specialties/anesthesiology | "anesthesiology billing companies" (#81), "anesthesia billing services" (#46) | Title "Anesthesia Billing Company & Services"; description; answer-first hero text (base and time units, AA/QK/QX/QY/QZ, concurrency) |
| /virtual-medical-receptionist-services | "medical virtual receptionist" (#36), "medical receptionist service" (#38), "virtual medical receptionist services" (#32) | Opening paragraph starts with a definition ("A virtual medical receptionist is..."); 3 FAQs: what a virtual medical receptionist does, vs. an answering service, insurance verification |
| Cardiology, orthopedics, psychiatry, mental health counseling, urology, OB-GYN, internal medicine | (positions 26 to 64) | Specialty block moved directly below the hero, as done for 5 pages in group 2. Specialty block now first on 15 pages |

Not changed: the homepage gets only brand queries ("alpha medi", #3); ranking it for "medical billing company" needs authority (links, reviews), and its title/description still carry the owner-gated "98%" and "HIPAA-compliant" claims.

Checks: 0 broken links, titles 47 to 60 characters, descriptions 128 to 154, one H1, FAQ schema 552 Q&As site-wide (+6), no em dashes, no mobile overflow, no console errors.

---

# On-page round 3 (3 Dec 2026)

| Page | Changes |
|---|---|
| Emergency medicine, plastic surgery, pediatrics, allergy and immunology, general surgery, hematology-oncology, reproductive endocrinology, nurse practitioner | New "billing at a glance" block directly below the hero (none of the 8 had one): common codes, modifiers, denial drivers, documentation, payer rules, common denials table linked to the /denial-codes guides, and 3 FAQs each. Specialty block now on all 22 specialty pages |
| /specialties/reproductive-endocrinology | Title "Reproductive Endocrinology & IVF Billing" (was "Endocrinology Medical Billing Services", which did not match the H1 or the page) |
| ICD-10 articles: depression, PTSD, bipolar disorder, autism, insomnia | Code bullet lists replaced by tables (code, ICD-10-CM description, DSM-5-TR diagnosis, when to use), as done for ADHD and anxiety. Codes and descriptors unchanged from the existing text. dateModified 3 Dec |

Not changed: titles of the 7 other specialty pages and the 5 ICD-10 articles. Search Console was not connected in this session, so there was no query data to match titles to; review them on 7 December with Search Console data.

Checks: build OK, 94 pages, FAQ schema 576 Q&As (+24), one H1 per page, no em dashes.

Check on 7 and 14 December: impressions and positions for the 8 specialty pages and the 5 ICD-10 articles.
