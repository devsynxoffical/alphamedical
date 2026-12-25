import React from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, ChevronDown } from 'lucide-react'
import PageTitle from '../components/PageTitle'
import LeadSection from '../components/LeadSection'
import { denialCodes, otherCodes, DENIAL_HUB_PATH } from '../data/denialCodes'
import '../styles/landing.css'
import '../styles/blog.css'
import '../styles/denial.css'

const GROUPS = [
  { code: 'CO', name: 'Contractual Obligation', text: 'The provider is responsible under the payer contract; do not bill the patient.' },
  { code: 'PR', name: 'Patient Responsibility', text: 'The amount may be billed to the patient (deductible, coinsurance, copay).' },
  { code: 'OA', name: 'Other Adjustment', text: 'An adjustment that fits neither CO nor PR, often seen with coordination of benefits.' },
  { code: 'PI', name: 'Payer Initiated', text: 'A reduction the payer applied that is not the patient\'s responsibility.' },
]

const FAQS = [
  { question: 'What is a denial code in medical billing?', answer: 'A denial code is the Claim Adjustment Reason Code (CARC) on a remittance that explains why a claim or service line was denied or paid differently than billed. It is combined with a group code (CO, PR, OA or PI) that says who is responsible for the amount.' },
  { question: 'What is the difference between a CARC and a RARC?', answer: 'A CARC gives the reason for the adjustment. A Remittance Advice Remark Code (RARC) adds detail, such as which piece of information is missing. Some CARCs, like 16, always need a RARC.' },
  { question: 'What are the most common denial codes?', answer: 'Practices commonly see CO-16 (missing information), CO-97 (bundled service), CO-45 (charge above the allowed amount), PR-1 (deductible), CO-18 (duplicate), CO-29 (timely filing), CO-50 (medical necessity) and CO-197 (missing authorization).' },
  { question: 'What do PR-1, PR-2 and PR-3 mean in medical billing?', answer: 'They are patient responsibility amounts. PR-1 is the deductible, PR-2 is coinsurance (a percentage of the allowed amount) and PR-3 is the copay (a fixed amount). All three can be billed to the patient or their secondary insurance.' },
  { question: 'What does CO-253 mean on a Medicare remittance?', answer: 'CO-253 is sequestration, the mandatory 2% reduction to Medicare fee-for-service payments. It is not a denial, cannot be appealed and cannot be billed to the patient; post it as a contractual adjustment.' },
  { question: 'What should I do first when a claim is denied?', answer: 'Read the group code to see who is responsible, then the reason code (CARC) and any remark code (RARC) to see what to fix. Many denials are fixed with a corrected claim; appeal only when the claim was right and the records support it.' },
  { question: 'Who maintains denial codes?', answer: 'CARC and RARC code lists are maintained by X12 code committees and updated several times a year. Always check the current list when a code is new to you.' },
]

const DenialCodesHub: React.FC = () => (
  <>
    <PageTitle
      title="Denial Codes List: CARC Meanings and How to Fix Them"
      description="Full list of claim denial codes (CARC) in plain English: what each code means, who pays under group codes CO, PR, OA and PI, and a fix guide for each."
    />
    <div className="bp dc">
      <header className="bp-header">
        <div className="container bp-header-inner">
          <nav className="lp-breadcrumb" aria-label="Breadcrumb">
            <span><Link to="/">Home</Link><span className="lp-sep">/</span></span>
            <span aria-current="page">Denial Codes</span>
          </nav>
          <p className="lp-eyebrow">Reference</p>
          <h1>Denial Codes in Medical Billing: Meanings and Fixes</h1>
          <p className="dc-answer">
            A denial code is the Claim Adjustment Reason Code (CARC) on a remittance that explains why a payer denied or
            reduced a claim. Read it together with its group code (CO, PR, OA or PI) to know who pays, and with any remark
            code (RARC) to know exactly what to fix.
          </p>
        </div>
      </header>

      <div className="container dc-hub">
        <section className="bp-section">
          <h2>Detailed guides by code</h2>
          <ul className="dc-code-grid">
            {denialCodes.map((d) => (
              <li key={d.slug}>
                <Link to={`${DENIAL_HUB_PATH}/${d.slug}`} className="dc-code-card">
                  <span className={`dc-badge dc-badge-${d.group.toLowerCase()}`}>{d.code}</span>
                  <strong>{d.name}</strong>
                  <span className="dc-code-def">{d.glance.find((g) => g.label === 'Usual fix')?.value}</span>
                  <span className="dc-code-more">Read the guide <ArrowRight size={15} aria-hidden="true" /></span>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section className="bp-section">
          <h2>First, read the group code</h2>
          <ul className="dc-groups">
            {GROUPS.map((g) => (
              <li key={g.code}>
                <span className={`dc-badge dc-badge-${g.code.toLowerCase()}`}>{g.code}</span>
                <div><strong>{g.name}</strong><p>{g.text}</p></div>
              </li>
            ))}
          </ul>
        </section>


        <section className="bp-section">
          <h2>PR-1 vs PR-2 vs PR-3: deductible, coinsurance and copay</h2>
          <p>These three patient responsibility codes appear on most remittances. All three can be billed to the patient or to their secondary insurance.</p>
          <div className="lp-table-wrap">
            <table className="lp-table dc-table">
              <caption className="dc-caption">Patient responsibility codes compared</caption>
              <thead><tr><th scope="col">Code</th><th scope="col">What it is</th><th scope="col">How it is set</th><th scope="col">Guide</th></tr></thead>
              <tbody>
                <tr><th scope="row">PR-1</th><td>Deductible</td><td>The amount the patient pays each plan year before the plan starts paying</td><td><Link to={`${DENIAL_HUB_PATH}/pr-1`}>PR-1 guide</Link></td></tr>
                <tr><th scope="row">PR-2</th><td>Coinsurance</td><td>A percentage of the allowed amount, for example 20%</td><td><Link to={`${DENIAL_HUB_PATH}/pr-2`}>PR-2 guide</Link></td></tr>
                <tr><th scope="row">PR-3</th><td>Copay</td><td>A fixed amount per visit, for example $40, usually collected at check-in</td><td><Link to={`${DENIAL_HUB_PATH}/pr-3`}>PR-3 guide</Link></td></tr>
              </tbody>
            </table>
          </div>
        </section>

        <section className="bp-section">
          <h2>Other common denial codes</h2>
          <div className="lp-table-wrap">
            <table className="lp-table dc-table">
              <thead><tr><th scope="col">Code</th><th scope="col">Meaning</th><th scope="col">What to do</th></tr></thead>
              <tbody>
                {otherCodes.map((c) => <tr key={c.code}><th scope="row">{c.code}</th><td>{c.meaning}</td><td>{c.action}</td></tr>)}
              </tbody>
            </table>
          </div>
          <p className="dc-more">
            Remark codes (RARC) such as N130, M127 and N115 have their own guides: see{' '}
            <Link to="/remark-codes">remittance advice remark codes</Link>. Many CO-4 and CO-97 denials come from modifier errors; see our{' '}
            <Link to="/modifiers">medical billing modifier guides</Link>. Codes change several times a year, so check the current X12 lists for anything new. For help working denials at
            scale, see our{' '}<Link to="/denial-management-services">denial management services</Link>{' '}and the{' '}
            <Link to="/blog/top-10-reasons-for-medical-claim-denials-and-how-to-fix-them">top 10 reasons claims are denied</Link>.
          </p>
        </section>

        <section className="bp-section">
          <h2>Denial codes FAQ</h2>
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
        title="Get a free denial assessment"
        intro="Send us a few details. We will review your denials by reason code and show which claims can still be recovered."
      />
    </div>
  </>
)

export default DenialCodesHub
