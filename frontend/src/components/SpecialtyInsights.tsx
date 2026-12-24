import React from 'react'
import { Link } from 'react-router-dom'
import { AlertTriangle, ClipboardCheck, ArrowRight, Landmark, FileWarning } from 'lucide-react'
import { specialtyInsights } from '../data/specialtyInsights'
import { denialCodes, DENIAL_HUB_PATH } from '../data/denialCodes'
import { renderInline } from '../utils/inlineLinks'
import { specialtyMedia } from '../data/specialtyMedia'
import '../styles/landing.css'

// Keyword anchors back to the core service pages. The variant is picked per
// specialty so the 22 pages do not all repeat the same anchor text.
const BILLING_ANCHORS = ['outsourced medical billing services', 'medical billing services', 'medical billing outsourcing', 'full-service medical billing']
const DENIAL_ANCHORS = ['denial management services', 'denial management team', 'claim denial management']
const pick = (list: string[], id: string) => list[[...id].reduce((n, c) => n + c.charCodeAt(0), 0) % list.length]

const serviceLine = (id: string, name: string) =>
  `Alpha Medi Assist runs ${name.toLowerCase()} billing as part of our [${pick(BILLING_ANCHORS, id)}](/medical-billing-services): ` +
  `claims are reviewed by certified coders through our [medical coding services](/medical-coding-services), ` +
  `every denial is worked by our [${pick(DENIAL_ANCHORS, id)}](/denial-management-services), ` +
  `and new providers are enrolled with payers through [provider credentialing services](/medical-credentialing-service).`

/**
 * Specialty-specific billing knowledge (codes, modifiers, denial drivers,
 * documentation, FAQs). Renders nothing for specialties without data yet.
 */
const SpecialtyInsights: React.FC<{ id: string; name: string }> = ({ id, name }) => {
  const data = specialtyInsights[id]
  if (!data) return null

  return (
    <section className="si" aria-labelledby={`si-${id}`}>
      <div className="container si-inner">
        <p className="lp-eyebrow">Billing guide</p>
        <h2 id={`si-${id}`}>{name} billing at a glance</h2>
        {specialtyMedia[id] ? (
          <div className="si-lead">
            <p className="si-intro">{data.intro}</p>
            <img src={specialtyMedia[id].photo} alt={specialtyMedia[id].photoAlt} width={720} height={480} loading="lazy" decoding="async" className="si-photo" />
          </div>
        ) : (
          <p className="si-intro">{data.intro}</p>
        )}
        {specialtyMedia[id] && data.denialCodes && (
          <figure className="si-figure">
            <picture>
              <source media="(max-width: 640px)" srcSet={`/images/infographics/specialty/${id}-denials-mobile.svg`} />
              <img
                src={`/images/infographics/specialty/${id}-denials.svg`}
                alt={`${name} billing: ${data.denialCodes.length} denial codes to prevent (${data.denialCodes.map((c) => c.toUpperCase()).join(', ')}) and how to stop each one`}
                width={1200}
                height={specialtyMedia[id].infographicHeight}
                loading="lazy"
                decoding="async"
              />
            </picture>
          </figure>
        )}

        <div className="si-grid">
          <div className="si-card si-card-wide">
            <h3>Common {name.toLowerCase()} codes we bill</h3>
            <div className="lp-table-wrap">
              <table className="lp-table">
                <thead>
                  <tr><th scope="col">Code</th><th scope="col">What it covers</th></tr>
                </thead>
                <tbody>
                  {data.codes.map((c) => (
                    <tr key={c.code}><th scope="row">{c.code}</th><td>{c.desc}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="si-card">
            <h3>{data.modifiersTitle ?? 'Modifiers that matter'}</h3>
            <dl className="si-dl">
              {data.modifiers.map((m) => (
                <div key={m.mod}>
                  <dt>{m.mod}</dt>
                  <dd>{renderInline(m.use)}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="si-card">
            <h3><AlertTriangle size={18} aria-hidden="true" /> Top denial drivers</h3>
            <ul className="si-list">
              {data.denials.map((d) => <li key={d}>{d}</li>)}
            </ul>
          </div>

          <div className="si-card">
            <h3><ClipboardCheck size={18} aria-hidden="true" /> Documentation checklist</h3>
            <ul className="si-list">
              {data.documentation.map((d) => <li key={d}>{d}</li>)}
            </ul>
          </div>
        </div>

        {data.payerRules && (
          <div className="si-card si-card-wide si-payer">
            <h3><Landmark size={18} aria-hidden="true" /> Payer and coverage rules to know</h3>
            <ul className="si-list">
              {data.payerRules.map((r) => <li key={r}>{r}</li>)}
            </ul>
          </div>
        )}

        {data.extraSection && (
          <div className="si-card si-card-wide si-extra">
            <h3><ClipboardCheck size={18} aria-hidden="true" /> {data.extraSection.title}</h3>
            <p>{renderInline(data.extraSection.intro)}</p>
            <ol className="si-steps">
              {data.extraSection.steps.map((st) => (
                <li key={st.title}><strong>{st.title}.</strong> {st.text}</li>
              ))}
            </ol>
            {data.extraSection.note && <p className="si-extra-note">{renderInline(data.extraSection.note)}</p>}
          </div>
        )}

        {data.denialCodes && (
          <div className="si-card si-card-wide si-denials-table">
            <h3><FileWarning size={18} aria-hidden="true" /> Common denials in {name.toLowerCase()} billing</h3>
            <div className="lp-table-wrap">
              <table className="lp-table">
                <thead>
                  <tr><th scope="col">Code</th><th scope="col">Why it happens in {name.toLowerCase()}</th><th scope="col">Guide</th></tr>
                </thead>
                <tbody>
                  {data.denialCodes.map((slug) => {
                    const d = denialCodes.find((c) => c.slug === slug)
                    if (!d) return null
                    return (
                      <tr key={slug}>
                        <th scope="row">{d.code}</th>
                        <td>{data.denialWhy?.[slug] ?? d.name}</td>
                        <td><Link to={`${DENIAL_HUB_PATH}/${slug}`}>How to fix {d.code}</Link></td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}

        <p className="si-services">{renderInline(serviceLine(id, name))}</p>

        <h3 className="si-faq-title">{name} billing questions</h3>
        <div className="lp-faqs">
          {data.faqs.map((f) => (
            <div key={f.question} className="lp-faq">
              <h4 data-faq-q>{f.question}</h4>
              <p data-faq-a>{f.answer}</p>
            </div>
          ))}
        </div>

        {data.seeAlso && (
          <p className="si-seealso">
            {data.seeAlso.note}{' '}
            <Link to={data.seeAlso.path}>{data.seeAlso.label} <ArrowRight size={14} aria-hidden="true" /></Link>
          </p>
        )}

        <p className="si-note">
          Code descriptions are simplified summaries. CPT® is a registered trademark of the American Medical
          Association. Coding rules and payer policies change every year; verify against current code sets and payer policies.
        </p>
      </div>
    </section>
  )
}

export default SpecialtyInsights
