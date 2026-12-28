import React from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, ChevronDown } from 'lucide-react'
import PageTitle from '../components/PageTitle'
import LeadSection from '../components/LeadSection'
import { cptGuides, CPT_HUB_PATH } from '../data/cptCodes'
import { MODIFIER_HUB_PATH } from '../data/modifiers'
import { DENIAL_HUB_PATH } from '../data/denialCodes'
import '../styles/landing.css'
import '../styles/blog.css'
import '../styles/denial.css'

const FAQS = [
  { question: 'What is the difference between CPT and HCPCS codes?', answer: 'CPT (HCPCS Level I) codes are five-digit codes maintained by the AMA for procedures and services, such as 99214 or 90791. HCPCS Level II codes are maintained by CMS and start with a letter, such as G0439 for the Annual Wellness Visit; many are used mainly by Medicare.' },
  { question: 'When do CPT codes change?', answer: 'The AMA publishes the CPT code set every fall and it takes effect on January 1. Medicare payment rules for the same year come from the physician fee schedule final rule, released in early November.' },
  { question: 'What are the biggest coding changes for 2027?', answer: 'For Medicare, G2211 is replaced by modifiers B1 and B2, and an E/M billed with modifier 25 on the same day as a 0-day global procedure is paid at a reduced rate. In CPT 2027, maternity care is now reported by phase instead of global codes.' },
  { question: 'Which date decides the code to use?', answer: 'The date of service. A visit on December 30, 2026 is billed with the 2026 rules even if the claim is sent in January 2027.' },
]

const CptCodesHub: React.FC = () => (
  <>
    <PageTitle
      title="CPT Code Billing Guides: G2211, 90791, AWV, E/M, POS"
      description="In-depth CPT and HCPCS billing guides updated for 2027: G2211 and modifiers B1/B2, 90791, Annual Wellness Visit G0438/G0439 and 99213 vs 99214 vs 99215, and place of service codes."
    />
    <div className="bp dc">
      <header className="bp-header">
        <div className="container bp-header-inner">
          <nav className="lp-breadcrumb" aria-label="Breadcrumb">
            <span><Link to="/">Home</Link><span className="lp-sep">/</span></span>
            <span aria-current="page">CPT Codes</span>
          </nav>
          <p className="lp-eyebrow">Reference · Updated for 2027</p>
          <h1>CPT, HCPCS and Place of Service Code Guides</h1>
          <p className="dc-answer">
            These guides explain how to bill the codes practices ask about most: who can bill them, how often, which codes cannot
            go on the same day, and what changes on January 1, 2027. Each guide lists the Medicare rule, where commercial payers
            differ, a worked example and the denials to watch for.
          </p>
        </div>
      </header>

      <div className="container dc-hub">
        <section className="bp-section">
          <h2>Code guides</h2>
          <ul className="dc-code-grid">
            {cptGuides.map((g) => (
              <li key={g.slug}>
                <Link to={`${CPT_HUB_PATH}/${g.slug}`} className="dc-code-card">
                  <span className="dc-badge dc-badge-oa">{g.code}</span>
                  <strong>{g.name}</strong>
                  <span className="dc-code-def">{g.glance[0]?.label}: {g.glance[0]?.value}</span>
                  <span className="dc-code-more">Read the guide <ArrowRight size={15} aria-hidden="true" /></span>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section className="bp-section">
          <h2>What changes on January 1, 2027</h2>
          <div className="lp-table-wrap">
            <table className="lp-table dc-table">
              <thead><tr><th scope="col">Change</th><th scope="col">What to do</th></tr></thead>
              <tbody>
                <tr><th scope="row"><Link to={`${CPT_HUB_PATH}/g2211`}>G2211 retired</Link></th><td>Append modifier B1 (or B2 for Shared Savings Program and LEAD ACO clinicians) to the E/M code instead.</td></tr>
                <tr><th scope="row"><Link to={`${CPT_HUB_PATH}/99213-vs-99214-vs-99215`}>Modifier 25 with 0-day global procedures</Link></th><td>Expect the lower-valued of the E/M and procedure to be paid at 80% by Medicare when billed by the same physician or same specialty group.</td></tr>
                <tr><th scope="row"><Link to="/blog/annual-cpt-code-updates-how-practices-should-prepare">CPT 2027 maternity codes</Link></th><td>Global obstetric codes are deleted; report care by phase.</td></tr>
              </tbody>
            </table>
          </div>
          <p className="dc-more">
            Codes are only part of a clean claim. See our <Link to={MODIFIER_HUB_PATH}>modifier guides</Link>, the{' '}
            <Link to={DENIAL_HUB_PATH}>denial codes list</Link> and our <Link to="/medical-coding-services">medical coding services</Link>.
          </p>
        </section>

        <section className="bp-section">
          <h2>CPT codes FAQ</h2>
          <div className="lp-faqs lp-accordion">
            {FAQS.map((f, i) => (
              <details key={f.question} className="lp-faq" open={i === 0}>
                <summary>
                  <h3 data-faq-q>{f.question}</h3>
                  <ChevronDown size={20} aria-hidden="true" className="lp-faq-chev" />
                </summary>
                <p data-faq-a>{f.answer}</p>
              </details>
            ))}
          </div>
        </section>
      </div>

      <LeadSection
        title="Get a free coding review"
        intro="Send us a few details. We will review how your claims use E/M, preventive and add-on codes and show what to change for 2027."
      />
    </div>
  </>
)

export default CptCodesHub
