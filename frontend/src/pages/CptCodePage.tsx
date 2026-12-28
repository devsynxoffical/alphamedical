import React from 'react'
import { Link, useParams } from 'react-router-dom'
import { AlertTriangle, ArrowRight, BookOpen, CheckCircle2, ChevronDown, ExternalLink, Lightbulb, ShieldCheck, Phone } from 'lucide-react'
import PageTitle from '../components/PageTitle'
import LeadSection from '../components/LeadSection'
import PreferredSourceButton from '../components/PreferredSourceButton'
import NotFound from './NotFound'
import { cptGuides, cptCodeSources, CPT_HUB_PATH } from '../data/cptCodes'
import { denialCodes, DENIAL_HUB_PATH } from '../data/denialCodes'
import { renderInline } from '../utils/inlineLinks'
import { BRAND } from '../seo/site'
import '../styles/landing.css'
import '../styles/blog.css'
import '../styles/denial.css'

const UPDATED = '2026-12-28'

const CptCodePage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>()
  const g = cptGuides.find((x) => x.slug === slug)
  if (!g) return <NotFound />

  const sources = cptCodeSources[g.slug] ?? []
  const denials = g.denials.map((d) => ({ ...d, c: denialCodes.find((c) => c.slug === d.slug) })).filter((d) => d.c)
  const toc = [
    ...g.sections.map((s) => ({ id: s.id, label: s.heading })),
    { id: 'example', label: 'Billing example' },
    { id: 'denials', label: 'Related denials' },
    { id: 'faq', label: 'FAQ' },
  ]

  return (
    <>
      <PageTitle
        title={g.seoTitle}
        description={g.seoDescription}
        image={`/images/covers/cpt-codes/${g.slug}.jpg`}
        article={{
          headline: g.h1,
          datePublished: UPDATED,
          section: 'CPT and HCPCS codes',
          citations: sources.map((s) => s.url),
        }}
      />
      <div className="bp dc">
        <header className="bp-header">
          <div className="container bp-header-inner">
            <nav className="lp-breadcrumb" aria-label="Breadcrumb">
              <span><Link to="/">Home</Link><span className="lp-sep">/</span></span>
              <span><Link to={CPT_HUB_PATH}>CPT Codes</Link><span className="lp-sep">/</span></span>
              <span aria-current="page">{g.code}</span>
            </nav>
            <p className="lp-eyebrow">Code guide · {g.code} · Updated for 2027</p>
            <h1>{g.h1}</h1>
            <p className="dc-answer" id="meaning">{g.definition}</p>
            <dl className="dc-glance">
              {g.glance.map((x) => (
                <div key={x.label}>
                  <dt>{x.label}</dt>
                  <dd>{x.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </header>

        <div className="container bp-layout">
          <article className="bp-article">
            <picture className="bp-cover">
              <source type="image/webp" srcSet={`/images/covers/cpt-codes/${g.slug}.webp`} />
              <img src={`/images/covers/cpt-codes/${g.slug}.jpg`} alt={`${g.code}: ${g.name}. Billing rules and examples`} width={1200} height={630} fetchPriority="high" decoding="async" />
            </picture>

            {g.alert && (
              <blockquote className="dc-official">
                <AlertTriangle size={20} aria-hidden="true" />
                <div>
                  <strong>{g.alert.title}</strong>
                  <p>{g.alert.text}</p>
                </div>
              </blockquote>
            )}

            {g.sections.map((s) => (
              <section className="bp-section" id={s.id} key={s.id}>
                <h2>{s.heading}</h2>
                {s.paragraphs?.map((p, i) => <p key={i}>{renderInline(p)}</p>)}
                {s.bullets && (
                  <ul className="lp-list">
                    {s.bullets.map((b) => <li key={b}><CheckCircle2 size={18} aria-hidden="true" /> <span>{renderInline(b)}</span></li>)}
                  </ul>
                )}
                {s.table && (
                  <div className="lp-table-wrap">
                    <table className="lp-table dc-table cpt-table">
                      <caption className="sr-only">{s.table.caption}</caption>
                      <thead><tr>{s.table.head.map((h, i) => <th scope="col" key={i}>{h}</th>)}</tr></thead>
                      <tbody>
                        {s.table.rows.map((r, i) => (
                          <tr key={i}>
                            {r.map((c, j) => (j === 0 ? <th scope="row" key={j}>{c}</th> : <td key={j}>{c}</td>))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </section>
            ))}

            <section className="bp-section" id="example">
              <h2>{g.example.title}</h2>
              <ul className="lp-cards dc-cards">
                <li className="lp-card">
                  <span className="lp-card-icon"><Lightbulb size={18} aria-hidden="true" /></span>
                  <span>{g.example.text}</span>
                </li>
              </ul>
              <p>
                Our <Link to="/medical-coding-services">medical coding services</Link> team checks codes, modifiers and payer rules
                before claims go out, and our <Link to="/denial-management-services">denial management services</Link> work the
                claims that come back.
              </p>
            </section>

            <section className="bp-section" id="denials">
              <h2>Denials linked to {g.code}</h2>
              <div className="lp-table-wrap">
                <table className="lp-table dc-table">
                  <thead><tr><th scope="col">Denial code</th><th scope="col">Why it happens with {g.code}</th></tr></thead>
                  <tbody>
                    {denials.map((d) => (
                      <tr key={d.slug}>
                        <th scope="row"><Link to={`${DENIAL_HUB_PATH}/${d.slug}`}>{d.c!.code}</Link></th>
                        <td>{d.why}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            <section className="bp-section" id="faq">
              <h2>{g.code} FAQ</h2>
              <div className="lp-faqs lp-accordion">
                {g.faqs.map((f, i) => (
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
              <h2>Related guides</h2>
              <ul className="lp-related lp-related-cards">
                {[...g.links, { label: 'All CPT and HCPCS code guides', path: CPT_HUB_PATH }].map((x) => (
                  <li key={x.path}>
                    <Link to={x.path}>
                      <span className="lp-related-icon"><BookOpen size={18} aria-hidden="true" /></span>
                      <span className="lp-related-label">{x.label}</span>
                      <ArrowRight size={16} aria-hidden="true" />
                    </Link>
                  </li>
                ))}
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
                <p className="bp-author-name">Prepared by the {BRAND.name} billing team · Updated December 28, 2026</p>
                <p>
                  CPT descriptors are summarized; see the current CPT book for official wording. Medicare rules follow CMS sources,
                  including the CY 2027 physician fee schedule final rule; commercial and Medicaid payers set their own policies.
                  This guide is general information, not payer-specific advice.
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
              <p className="bp-cta-title">Ready for the 2027 changes?</p>
              <p>We update charge rules, check every claim against payer edits and fix denials at the source. Free coding review, no obligation.</p>
              <a href="#free-assessment" className="btn btn-primary">Get Free Assessment</a>
              <a href={`tel:${BRAND.telephone.replace(/-/g, '')}`} className="bp-cta-phone">
                <Phone size={16} aria-hidden="true" /> {BRAND.telephoneDisplay}
              </a>
            </div>
          </aside>
        </div>

        <LeadSection
          title="Get your coding ready for 2027"
          intro="Send us a few details. We will review how your claims use E/M, preventive and add-on codes and show what to change for January 1, 2027."
        />
      </div>
    </>
  )
}

export default CptCodePage
