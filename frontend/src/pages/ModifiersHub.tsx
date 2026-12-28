import React from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, ChevronDown } from 'lucide-react'
import PageTitle from '../components/PageTitle'
import LeadSection from '../components/LeadSection'
import { modifiers, modifierBlogGuides, MODIFIER_HUB_PATH } from '../data/modifiers'
import { DENIAL_HUB_PATH } from '../data/denialCodes'
import '../styles/landing.css'
import '../styles/blog.css'
import '../styles/denial.css'

const FAQS = [
  { question: 'What is a modifier in medical billing?', answer: 'A modifier is a two-character code added to a CPT or HCPCS code. It tells the payer that a service was changed by a specific circumstance, such as being done on both sides of the body, during a global period or by telehealth, without changing the code itself.' },
  { question: 'What is the difference between CPT and HCPCS modifiers?', answer: 'CPT (Level I) modifiers are two digits, such as 25, 51 or 59, and are maintained by the AMA. HCPCS Level II modifiers are letters or a letter and a number, such as KX, XU, RT or GP, and are maintained by CMS.' },
  { question: 'How many modifiers can be on one claim line?', answer: 'The CMS-1500 and 837P claim formats allow up to four modifiers per line. Put the payment-affecting (pricing) modifier first, followed by informational modifiers, unless the payer says otherwise.' },
  { question: 'Do modifiers change payment?', answer: 'Some do. Modifiers such as 50, 51, 22 and 26 change how much is paid. Others, such as 24, 25, 57, 59 and the X modifiers, decide whether a service is paid at all. Informational modifiers such as RT and LT add detail.' },
  { question: 'Why are claims denied for modifiers?', answer: 'The most common reasons are a missing modifier where a payer rule needs one, a modifier that is not valid for the code, or a modifier that the documentation does not support. These often show as CO-4 or CO-97 denials.' },
]

const ModifiersHub: React.FC = () => (
  <>
    <PageTitle
      title="Medical Billing Modifiers: 24, 51, 95, KX, XU & More"
      description="Plain-English guides to billing modifiers 24, 51, 95, KX, XU, 22, 50, 57, 76 and 79: when to use each, documentation needed and the denials each prevents."
    />
    <div className="bp dc">
      <header className="bp-header">
        <div className="container bp-header-inner">
          <nav className="lp-breadcrumb" aria-label="Breadcrumb">
            <span><Link to="/">Home</Link><span className="lp-sep">/</span></span>
            <span aria-current="page">Modifiers</span>
          </nav>
          <p className="lp-eyebrow">Reference</p>
          <h1>Medical Billing Modifiers: When to Use Each One</h1>
          <p className="dc-answer">
            A modifier is a two-character code added to a CPT or HCPCS code to show that a special circumstance changed the
            service, such as a bilateral procedure, a visit during a global period or a telehealth visit. The right modifier
            decides whether a line is paid and how much; a missing or unsupported one is a common cause of denials.
          </p>
        </div>
      </header>

      <div className="container dc-hub">
        <section className="bp-section">
          <h2>Modifier guides</h2>
          <ul className="dc-code-grid">
            {modifiers.map((m) => (
              <li key={m.slug}>
                <Link to={`${MODIFIER_HUB_PATH}/${m.slug}`} className="dc-code-card">
                  <span className="dc-badge dc-badge-oa">{m.code}</span>
                  <strong>{m.name}</strong>
                  <span className="dc-code-def">{m.codeSet} modifier · {m.glance[1]?.value}</span>
                  <span className="dc-code-more">Read the guide <ArrowRight size={15} aria-hidden="true" /></span>
                </Link>
              </li>
            ))}
            {modifierBlogGuides.map((g) => (
              <li key={g.path}>
                <Link to={g.path} className="dc-code-card">
                  <span className="dc-badge dc-badge-oa">{g.code}</span>
                  <strong>{g.label}</strong>
                  <span className="dc-code-def">In-depth article</span>
                  <span className="dc-code-more">Read the guide <ArrowRight size={15} aria-hidden="true" /></span>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section className="bp-section">
          <h2>Modifiers at a glance</h2>
          <div className="lp-table-wrap">
            <table className="lp-table dc-table">
              <thead><tr><th scope="col">Modifier</th><th scope="col">Meaning</th><th scope="col">Code set</th></tr></thead>
              <tbody>
                {modifiers.map((m) => (
                  <tr key={m.slug}>
                    <th scope="row"><Link to={`${MODIFIER_HUB_PATH}/${m.slug}`}>{m.code}</Link></th>
                    <td>{m.descriptor}</td>
                    <td>{m.codeSet}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="dc-more">
            Global period modifiers work as a set: <Link to={`${MODIFIER_HUB_PATH}/modifier-57`}>57</Link> for the decision for
            surgery, <Link to={`${MODIFIER_HUB_PATH}/modifier-24`}>24</Link> for unrelated visits and{' '}
            <Link to={`${MODIFIER_HUB_PATH}/modifier-79`}>79</Link> for unrelated procedures after surgery. For denials caused by
            modifier errors, see our <Link to={DENIAL_HUB_PATH}>denial codes guide</Link> and{' '}
            <Link to="/medical-coding-services">medical coding services</Link>. For code-level rules, see our{' '}
            <Link to="/cpt-codes">CPT code billing guides</Link>.
          </p>
        </section>

        <section className="bp-section">
          <h2>Modifiers FAQ</h2>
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
        title="Get a free coding and denial review"
        intro="Send us a few details. We will review how your claims use modifiers and show which denied claims can still be recovered."
      />
    </div>
  </>
)

export default ModifiersHub
