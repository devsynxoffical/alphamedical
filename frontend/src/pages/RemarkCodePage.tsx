import React from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowRight, BookOpen, ChevronDown, ExternalLink, FileWarning, Lightbulb, ShieldCheck, Phone } from 'lucide-react'
import PageTitle from '../components/PageTitle'
import LeadSection from '../components/LeadSection'
import PreferredSourceButton from '../components/PreferredSourceButton'
import NotFound from './NotFound'
import { remarkCodes, remarkCodeSources, REMARK_HUB_PATH } from '../data/remarkCodes'
import { denialCodes, DENIAL_HUB_PATH } from '../data/denialCodes'
import { renderInline } from '../utils/inlineLinks'
import { BRAND } from '../seo/site'
import '../styles/landing.css'
import '../styles/blog.css'
import '../styles/denial.css'

const UPDATED = '2026-12-24'

const RemarkCodePage: React.FC = () => {
  const { code } = useParams<{ code: string }>()
  const r = remarkCodes.find((c) => c.slug === code)
  if (!r) return <NotFound />

  const sources = remarkCodeSources[r.slug] ?? []
  const related = r.relatedRemarks.map((s) => remarkCodes.find((c) => c.slug === s)).filter(Boolean) as typeof remarkCodes
  const paired = r.pairedCarcs
    .map((p) => ({ ...p, d: denialCodes.find((c) => c.slug === p.slug) }))
    .filter((p) => p.d)
  const toc = [
    { id: 'meaning', label: `What ${r.code} means` },
    { id: 'paired', label: 'Reason codes it comes with' },
    { id: 'causes', label: 'Common causes' },
    { id: 'fix', label: `How to fix ${r.code}` },
    { id: 'prevent', label: 'How to prevent it' },
    { id: 'faq', label: 'FAQ' },
  ]

  return (
    <>
      <PageTitle
        title={r.seoTitle}
        description={r.seoDescription}
        image={`/images/covers/remark-codes/${r.slug}.jpg`}
        article={{
          headline: `${r.code} Remark Code: ${r.name}`,
          datePublished: UPDATED,
          section: 'Remark codes',
          citations: sources.map((s) => s.url),
        }}
      />
      <div className="bp dc">
        <header className="bp-header">
          <div className="container bp-header-inner">
            <nav className="lp-breadcrumb" aria-label="Breadcrumb">
              <span><Link to="/">Home</Link><span className="lp-sep">/</span></span>
              <span><Link to={REMARK_HUB_PATH}>Remark Codes</Link><span className="lp-sep">/</span></span>
              <span aria-current="page">{r.code}</span>
            </nav>
            <p className="lp-eyebrow">Remark code guide · RARC {r.code}</p>
            <h1>{r.code} Remark Code: {r.name}</h1>
            <p className="dc-answer" id="meaning">{r.definition}</p>
            <dl className="dc-glance">
              {r.glance.map((g) => (
                <div key={g.label}>
                  <dt>{g.label}</dt>
                  <dd>{g.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </header>

        <div className="container bp-layout">
          <article className="bp-article">
            <picture className="bp-cover">
              <source type="image/webp" srcSet={`/images/covers/remark-codes/${r.slug}.webp`} />
              <img src={`/images/covers/remark-codes/${r.slug}.jpg`} alt={`${r.code} remark code: ${r.name}. Meaning and how to fix it`} width={1200} height={630} fetchPriority="high" decoding="async" />
            </picture>
            <section className="bp-section">
              <h2>What {r.code} means</h2>
              <blockquote className="dc-official">
                <FileWarning size={20} aria-hidden="true" />
                <div>
                  <strong>Official description (RARC {r.code})</strong>
                  <p>{r.official}</p>
                </div>
              </blockquote>
              {r.intro.map((p, i) => <p key={i}>{renderInline(p)}</p>)}
            </section>

            <section className="bp-section" id="paired">
              <h2>Reason codes {r.code} is often paired with</h2>
              <p>A remark code adds detail to the claim adjustment reason code (CARC) on the same line. Read them together.</p>
              <div className="lp-table-wrap">
                <table className="lp-table dc-table">
                  <thead><tr><th scope="col">Reason code</th><th scope="col">What it means with {r.code}</th></tr></thead>
                  <tbody>
                    {paired.map((p) => (
                      <tr key={p.slug}>
                        <th scope="row"><Link to={`${DENIAL_HUB_PATH}/${p.slug}`}>{p.d!.code}</Link></th>
                        <td>{p.why}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            <section className="bp-section" id="causes">
              <h2>Common causes of {r.code}</h2>
              <ul className="lp-cards dc-cards">
                {r.causes.map((c) => (
                  <li key={c.title} className="lp-card">
                    <span className="lp-card-icon"><Lightbulb size={18} aria-hidden="true" /></span>
                    <span><strong>{c.title}.</strong> {c.text}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="bp-section" id="fix">
              <h2>How to fix a claim with remark code {r.code}</h2>
              <ol className="lp-timeline dc-steps">
                {r.fix.map((s, i) => (
                  <li key={s.title}>
                    <span className="lp-timeline-num" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                    <h3>{s.title}</h3>
                    <p>{s.text}</p>
                  </li>
                ))}
              </ol>
              <p>
                Our <Link to="/denial-management-services">denial management services</Link> work remark codes like {r.code} every day,
                and our <Link to="/medical-billing-services">outsourced medical billing</Link> team scrubs claims against payer rules before they go out.
              </p>
            </section>

            <section className="bp-section" id="prevent">
              <h2>How to prevent {r.code}</h2>
              <ul className="lp-list">
                {r.prevent.map((a) => <li key={a}><ShieldCheck size={18} aria-hidden="true" /> <span>{a}</span></li>)}
              </ul>
            </section>

            <section className="bp-section" id="faq">
              <h2>{r.code} remark code FAQ</h2>
              <div className="lp-faqs lp-accordion">
                {r.faqs.map((f, i) => (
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

            <section className="bp-section">
              <h2>Related remark codes</h2>
              <ul className="lp-related lp-related-cards">
                {related.map((x) => (
                  <li key={x.slug}>
                    <Link to={`${REMARK_HUB_PATH}/${x.slug}`}>
                      <span className="lp-related-icon"><BookOpen size={18} aria-hidden="true" /></span>
                      <span className="lp-related-label">{x.code}: {x.name}</span>
                      <ArrowRight size={16} aria-hidden="true" />
                    </Link>
                  </li>
                ))}
                <li>
                  <Link to={REMARK_HUB_PATH}>
                    <span className="lp-related-icon"><BookOpen size={18} aria-hidden="true" /></span>
                    <span className="lp-related-label">All remark codes</span>
                    <ArrowRight size={16} aria-hidden="true" />
                  </Link>
                </li>
                <li>
                  <Link to={DENIAL_HUB_PATH}>
                    <span className="lp-related-icon"><BookOpen size={18} aria-hidden="true" /></span>
                    <span className="lp-related-label">Denial codes (CARC)</span>
                    <ArrowRight size={16} aria-hidden="true" />
                  </Link>
                </li>
              </ul>
            </section>

            {sources.length > 0 && (
              <section className="bp-section bp-sources" id="sources">
                <h2>Sources</h2>
                <ol>
                  {sources.map((s) => (
                    <li key={s.url}>
                      <a href={s.url} target="_blank" rel="noopener noreferrer">{s.label} <ExternalLink size={13} aria-hidden="true" /></a>
                    </li>
                  ))}
                </ol>
              </section>
            )}

            <aside className="bp-author" aria-label="About this guide">
              <ShieldCheck size={28} aria-hidden="true" />
              <div>
                <p className="bp-author-name">Prepared by the {BRAND.name} billing team</p>
                <p>
                  Code descriptions follow the X12 RARC and CARC lists; payer policies vary, so always check the remittance and
                  your payer contract. This guide is general information, not legal or payer-specific advice.
                </p>
                <p className="bp-author-policy"><Link to="/editorial-policy">How we write and update our guides</Link></p>
              </div>
            </aside>

            <PreferredSourceButton variant="article" />
          </article>

          <aside className="bp-sidebar" aria-label="Guide tools">
            <nav className="bp-toc" aria-label="Table of contents">
              <p className="bp-toc-title">In this guide</p>
              <ol>
                {toc.map((t) => <li key={t.id}><a href={`#${t.id}`}>{t.label}</a></li>)}
              </ol>
            </nav>
            <div className="bp-cta-card">
              <p className="bp-cta-title">Claims coming back with {r.code}?</p>
              <p>We work denials by reason and remark code and fix the cause upstream. Free denial assessment, no obligation.</p>
              <a href="#free-assessment" className="btn btn-primary">Get Free Assessment</a>
              <a href={`tel:${BRAND.telephone.replace(/-/g, '')}`} className="bp-cta-phone">
                <Phone size={16} aria-hidden="true" /> {BRAND.telephoneDisplay}
              </a>
            </div>
          </aside>
        </div>

        <LeadSection
          title={`Stop losing revenue to ${r.code} denials`}
          intro="Send us a few details. We will review your denials by reason and remark code and show which claims can still be recovered."
        />
      </div>
    </>
  )
}

export default RemarkCodePage
