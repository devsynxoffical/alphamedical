import React from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, ChevronDown } from 'lucide-react'
import PageTitle from '../components/PageTitle'
import LeadSection from '../components/LeadSection'
import { remarkCodes, REMARK_HUB_PATH } from '../data/remarkCodes'
import { DENIAL_HUB_PATH } from '../data/denialCodes'
import '../styles/landing.css'
import '../styles/blog.css'
import '../styles/denial.css'

const FAQS = [
  { question: 'What are remittance advice remark codes?', answer: 'Remittance Advice Remark Codes (RARCs) are codes on an ERA or paper remittance that add detail to a claim adjustment reason code (CARC). The CARC gives the reason for the adjustment; the RARC explains it further, for example which information is missing.' },
  { question: 'What is the difference between a CARC and a RARC?', answer: 'A CARC, such as CO-16 or CO-97, is the reason a claim line was denied or paid differently. A RARC, such as N130 or M127, adds detail. Some CARCs always need a RARC.' },
  { question: 'What do the letters in remark codes mean?', answer: 'RARCs starting with M were first created for Medicare Part B, MA codes for Medicare Part A and both parts, and N codes were added later for all payers. Today any payer can use them.' },
  { question: 'Who maintains remark codes?', answer: 'The RARC list is maintained by CMS and published by X12, and it is updated several times a year. Check the current list when a code is new to you.' },
  { question: 'What should I do first with a remark code?', answer: 'Read it together with the group code and CARC on the same line. The group code says who is responsible, the CARC says why, and the RARC says what to fix or where to look.' },
]

const RemarkCodesHub: React.FC = () => (
  <>
    <PageTitle
      title="Remittance Advice Remark Codes (RARC): N130, M127, N115"
      description="Plain-English guides to remittance advice remark codes: N130, M127, N115, M15, MA130 and N290, which reason codes they come with, and how to fix each."
    />
    <div className="bp dc">
      <header className="bp-header">
        <div className="container bp-header-inner">
          <nav className="lp-breadcrumb" aria-label="Breadcrumb">
            <span><Link to="/">Home</Link><span className="lp-sep">/</span></span>
            <span aria-current="page">Remark Codes</span>
          </nav>
          <p className="lp-eyebrow">Reference</p>
          <h1>Remittance Advice Remark Codes (RARC): Meanings and Fixes</h1>
          <p className="dc-answer">
            A remittance advice remark code (RARC) adds detail to the claim adjustment reason code (CARC) on a remittance.
            The CARC says why a claim line was denied or reduced; the RARC says what was missing or where to look. Read both,
            with the group code, before you correct, appeal or bill.
          </p>
        </div>
      </header>

      <div className="container dc-hub">
        <section className="bp-section">
          <h2>Remark code guides</h2>
          <ul className="dc-code-grid">
            {remarkCodes.map((r) => (
              <li key={r.slug}>
                <Link to={`${REMARK_HUB_PATH}/${r.slug}`} className="dc-code-card">
                  <span className="dc-badge dc-badge-oa">{r.code}</span>
                  <strong>{r.name}</strong>
                  <span className="dc-code-def">{r.glance.find((g) => g.label === 'Usual fix')?.value}</span>
                  <span className="dc-code-more">Read the guide <ArrowRight size={15} aria-hidden="true" /></span>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section className="bp-section">
          <h2>Remark codes and the reason codes they come with</h2>
          <div className="lp-table-wrap">
            <table className="lp-table dc-table">
              <thead><tr><th scope="col">Remark code</th><th scope="col">Meaning</th><th scope="col">Common reason codes</th></tr></thead>
              <tbody>
                {remarkCodes.map((r) => (
                  <tr key={r.slug}>
                    <th scope="row"><Link to={`${REMARK_HUB_PATH}/${r.slug}`}>{r.code}</Link></th>
                    <td>{r.official}</td>
                    <td>
                      {r.pairedCarcs.map((p, i) => (
                        <React.Fragment key={p.slug}>
                          {i > 0 && ', '}
                          <Link to={`${DENIAL_HUB_PATH}/${p.slug}`}>{p.slug.toUpperCase()}</Link>
                        </React.Fragment>
                      ))}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="dc-more">
            For the reason codes themselves, see our <Link to={DENIAL_HUB_PATH}>denial codes guide</Link>. For help working
            denials at scale, see our <Link to="/denial-management-services">denial management services</Link>.
          </p>
        </section>

        <section className="bp-section">
          <h2>Remark codes FAQ</h2>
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
        intro="Send us a few details. We will review your denials by reason and remark code and show which claims can still be recovered."
      />
    </div>
  </>
)

export default RemarkCodesHub
