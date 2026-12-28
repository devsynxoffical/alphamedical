import React from 'react'
import { Link } from 'react-router-dom'
import { BookOpen, CalendarClock, CheckCircle2, FileSearch, Mail, ShieldCheck } from 'lucide-react'
import PageTitle from '../components/PageTitle'
import { BRAND } from '../seo/site'
import '../styles/landing.css'
import '../styles/blog.css'
import '../styles/denial.css'

const UPDATED = 'December 28, 2026'

const EditorialPolicy: React.FC = () => (
  <>
    <PageTitle
      title="Editorial Policy: How Our Billing Guides Are Made"
      description="How Alpha Medi Assist writes and updates its medical billing and coding guides: primary sources, annual code-set checks, what we do not publish and how to report an error."
    />
    <div className="bp dc">
      <header className="bp-header">
        <div className="container bp-header-inner">
          <nav className="lp-breadcrumb" aria-label="Breadcrumb">
            <span><Link to="/">Home</Link><span className="lp-sep">/</span></span>
            <span aria-current="page">Editorial Policy</span>
          </nav>
          <p className="lp-eyebrow">About our content · Last updated {UPDATED}</p>
          <h1>Editorial Policy</h1>
          <p className="dc-answer">
            The guides on this site (denial codes, remark codes, modifiers, CPT and ICD-10 codes and billing articles) are written by
            the {BRAND.name} billing team to explain medical billing rules in plain English. Every guide is built from the primary
            source for the rule it explains, lists those sources, and is re-checked when the code set or the Medicare rule changes.
          </p>
        </div>
      </header>

      <div className="container dc-hub">
        <section className="bp-section">
          <h2><FileSearch size={22} aria-hidden="true" /> Sources we use</h2>
          <p>We rely on the organizations that publish the rules and code sets, not on other websites&apos; summaries. Each guide lists the sources it relies on at the end.</p>
          <ul className="lp-list">
            <li><CheckCircle2 size={18} aria-hidden="true" /> <span>CMS: Medicare manuals, physician fee schedule final rules, NCCI edits, MLN articles and coverage articles</span></li>
            <li><CheckCircle2 size={18} aria-hidden="true" /> <span>CDC/NCHS: the ICD-10-CM code set and the Official Guidelines for Coding and Reporting</span></li>
            <li><CheckCircle2 size={18} aria-hidden="true" /> <span>AMA: the CPT code set and E/M guidelines</span></li>
            <li><CheckCircle2 size={18} aria-hidden="true" /> <span>X12: claim adjustment reason codes (CARC) and remittance advice remark codes (RARC)</span></li>
            <li><CheckCircle2 size={18} aria-hidden="true" /> <span>Other primary bodies where relevant, such as CAQH, the American Psychiatric Association (DSM-5-TR) and NIH institutes</span></li>
          </ul>
        </section>

        <section className="bp-section">
          <h2><CalendarClock size={22} aria-hidden="true" /> How often guides are checked</h2>
          <div className="lp-table-wrap">
            <table className="lp-table dc-table cpt-table">
              <thead><tr><th scope="col">Topic</th><th scope="col">When it changes</th><th scope="col">What we do</th></tr></thead>
              <tbody>
                <tr><th scope="row">ICD-10-CM diagnosis codes</th><td>Every October 1</td><td>Re-check every ICD-10 guide against the new code set and guidelines</td></tr>
                <tr><th scope="row">CPT and HCPCS codes</th><td>January 1 (HCPCS also quarterly)</td><td>Re-check CPT, HCPCS and modifier guides against the new code set</td></tr>
                <tr><th scope="row">Medicare payment rules</th><td>Physician fee schedule final rule, usually early November, effective January 1</td><td>Update guides affected by the new rule, such as E/M, add-on codes and telehealth</td></tr>
                <tr><th scope="row">Denial and remark codes</th><td>X12 code list updates several times a year</td><td>Check new, changed and deactivated codes</td></tr>
              </tbody>
            </table>
          </div>
          <p>Guides that have been checked against a specific code-set year say so on the page, for example &ldquo;codes checked against the FY2027 ICD-10-CM code set.&rdquo; We change a page&apos;s updated date only when its content changes.</p>
        </section>

        <section className="bp-section">
          <h2><ShieldCheck size={22} aria-hidden="true" /> How we write</h2>
          <ul className="lp-list">
            <li><CheckCircle2 size={18} aria-hidden="true" /> <span>We start each guide with a short, direct answer, then explain the rule, give a worked example and list the denials it can cause.</span></li>
            <li><CheckCircle2 size={18} aria-hidden="true" /> <span>CPT descriptors are summarized in our own words; the official wording is in the AMA CPT code book.</span></li>
            <li><CheckCircle2 size={18} aria-hidden="true" /> <span>We say when a rule is Medicare-only and when commercial or Medicaid payers set their own policies.</span></li>
            <li><CheckCircle2 size={18} aria-hidden="true" /> <span>We avoid dollar amounts that change every year or by locality, and we do not publish invented statistics or client results.</span></li>
            <li><CheckCircle2 size={18} aria-hidden="true" /> <span>Diagnosis guides explain how to code what a clinician documents. They do not explain how to diagnose a condition.</span></li>
          </ul>
        </section>

        <section className="bp-section">
          <h2><BookOpen size={22} aria-hidden="true" /> What our guides are not</h2>
          <p>Our guides are general information for practices and billing staff. They are not legal, medical or payer-specific advice. Payer contracts and policies differ, so always check the payer&apos;s current policy and your remittance before you correct, appeal or bill a claim.</p>
        </section>

        <section className="bp-section">
          <h2><Mail size={22} aria-hidden="true" /> Corrections</h2>
          <p>
            If you find an error or an out-of-date rule, email us at <a href={`mailto:${BRAND.email}`}>{BRAND.email}</a> with the page
            address and the source that shows the correct rule. We review every report and update the page when a correction is needed.
          </p>
          <p className="dc-more">
            Browse the guides: <Link to="/denial-codes">denial codes</Link>, <Link to="/remark-codes">remark codes</Link>,{' '}
            <Link to="/modifiers">modifiers</Link>, <Link to="/cpt-codes">CPT codes</Link> and the <Link to="/blog">blog</Link>.
          </p>
        </section>
      </div>
    </div>
  </>
)

export default EditorialPolicy
