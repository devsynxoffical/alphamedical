import React from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowRight, BookOpen, CheckCircle2, ChevronDown, ExternalLink, FileText, Lightbulb, ShieldCheck, Phone, XCircle } from 'lucide-react'
import PageTitle from '../components/PageTitle'
import LeadSection from '../components/LeadSection'
import PreferredSourceButton from '../components/PreferredSourceButton'
import NotFound from './NotFound'
import { modifiers, modifierSources, MODIFIER_HUB_PATH } from '../data/modifiers'
import { denialCodes, DENIAL_HUB_PATH } from '../data/denialCodes'
import { renderInline } from '../utils/inlineLinks'
import { BRAND } from '../seo/site'
import '../styles/landing.css'
import '../styles/blog.css'
import '../styles/denial.css'

const UPDATED = '2026-12-24'

const ModifierPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>()
  const m = modifiers.find((x) => x.slug === slug)
  if (!m) return <NotFound />

  const sources = modifierSources[m.slug] ?? []
  const related = m.related.map((s) => modifiers.find((x) => x.slug === s)).filter(Boolean) as typeof modifiers
  const denials = m.denials.map((d) => ({ ...d, c: denialCodes.find((c) => c.slug === d.slug) })).filter((d) => d.c)
  const toc = [
    { id: 'meaning', label: `What modifier ${m.code} means` },
    { id: 'when', label: 'When to use it' },
    { id: 'not', label: 'When not to use it' },
    { id: 'example', label: 'Billing example' },
    { id: 'docs', label: 'Documentation' },
    { id: 'denials', label: 'Related denials' },
    { id: 'faq', label: 'FAQ' },
  ]

  return (
    <>
      <PageTitle
        title={m.seoTitle}
        description={m.seoDescription}
        image={`/images/covers/modifiers/${m.slug}.jpg`}
        article={{
          headline: `Modifier ${m.code}: ${m.name}`,
          datePublished: UPDATED,
          section: 'Modifiers',
          citations: sources.map((s) => s.url),
        }}
      />
      <div className="bp dc">
        <header className="bp-header">
          <div className="container bp-header-inner">
            <nav className="lp-breadcrumb" aria-label="Breadcrumb">
              <span><Link to="/">Home</Link><span className="lp-sep">/</span></span>
              <span><Link to={MODIFIER_HUB_PATH}>Modifiers</Link><span className="lp-sep">/</span></span>
              <span aria-current="page">Modifier {m.code}</span>
            </nav>
            <p className="lp-eyebrow">Modifier guide · {m.codeSet} modifier {m.code}</p>
            <h1>Modifier {m.code}: {m.name}</h1>
            <p className="dc-answer" id="meaning">{m.definition}</p>
            <dl className="dc-glance">
              {m.glance.map((g) => (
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
              <source type="image/webp" srcSet={`/images/covers/modifiers/${m.slug}.webp`} />
              <img src={`/images/covers/modifiers/${m.slug}.jpg`} alt={`Modifier ${m.code}: ${m.name}. When to use it and billing rules`} width={1200} height={630} fetchPriority="high" decoding="async" />
            </picture>
            <section className="bp-section">
              <h2>What modifier {m.code} means</h2>
              <blockquote className="dc-official">
                <FileText size={20} aria-hidden="true" />
                <div>
                  <strong>{m.codeSet === 'CPT' ? 'Descriptor (summary of the CPT definition)' : 'HCPCS Level II descriptor'}</strong>
                  <p>{m.descriptor}</p>
                </div>
              </blockquote>
              {m.intro.map((p, i) => <p key={i}>{renderInline(p)}</p>)}
            </section>

            <section className="bp-section" id="when">
              <h2>When to use modifier {m.code}</h2>
              <ul className="lp-list">
                {m.whenToUse.map((a) => <li key={a}><CheckCircle2 size={18} aria-hidden="true" /> <span>{a}</span></li>)}
              </ul>
            </section>

            <section className="bp-section" id="not">
              <h2>When not to use modifier {m.code}</h2>
              <ul className="lp-list">
                {m.whenNotToUse.map((a) => <li key={a}><XCircle size={18} aria-hidden="true" /> <span>{a}</span></li>)}
              </ul>
            </section>

            <section className="bp-section" id="example">
              <h2>Modifier {m.code} billing example</h2>
              <ul className="lp-cards dc-cards">
                <li className="lp-card">
                  <span className="lp-card-icon"><Lightbulb size={18} aria-hidden="true" /></span>
                  <span>{m.example}</span>
                </li>
              </ul>
            </section>

            <section className="bp-section" id="docs">
              <h2>Documentation that supports modifier {m.code}</h2>
              <ul className="lp-list">
                {m.documentation.map((a) => <li key={a}><ShieldCheck size={18} aria-hidden="true" /> <span>{a}</span></li>)}
              </ul>
              <p>
                Our <Link to="/medical-coding-services">medical coding services</Link> team checks modifiers, NCCI edits and payer rules
                before claims go out, and our <Link to="/denial-management-services">denial management services</Link> fix and resubmit
                claims denied for modifier errors.
              </p>
            </section>

            <section className="bp-section" id="denials">
              <h2>Denials linked to modifier {m.code}</h2>
              <div className="lp-table-wrap">
                <table className="lp-table dc-table">
                  <thead><tr><th scope="col">Denial code</th><th scope="col">How it relates to modifier {m.code}</th></tr></thead>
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
              <h2>Modifier {m.code} FAQ</h2>
              <div className="lp-faqs lp-accordion">
                {m.faqs.map((f, i) => (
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
              <h2>Related modifiers</h2>
              <ul className="lp-related lp-related-cards">
                {related.map((x) => (
                  <li key={x.slug}>
                    <Link to={`${MODIFIER_HUB_PATH}/${x.slug}`}>
                      <span className="lp-related-icon"><BookOpen size={18} aria-hidden="true" /></span>
                      <span className="lp-related-label">Modifier {x.code}: {x.name}</span>
                      <ArrowRight size={16} aria-hidden="true" />
                    </Link>
                  </li>
                ))}
                <li>
                  <Link to={MODIFIER_HUB_PATH}>
                    <span className="lp-related-icon"><BookOpen size={18} aria-hidden="true" /></span>
                    <span className="lp-related-label">All modifier guides</span>
                    <ArrowRight size={16} aria-hidden="true" />
                  </Link>
                </li>
                <li>
                  <Link to={DENIAL_HUB_PATH}>
                    <span className="lp-related-icon"><BookOpen size={18} aria-hidden="true" /></span>
                    <span className="lp-related-label">Denial codes guide</span>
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
                  CPT modifier descriptors are summarized; see the current CPT book for official wording. Medicare rules follow CMS
                  manuals and NCCI; commercial payer policies vary. This guide is general information, not payer-specific advice.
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
              <p className="bp-cta-title">Modifier {m.code} denials?</p>
              <p>We review modifier use, fix the claims and correct the cause upstream. Free coding and denial review, no obligation.</p>
              <a href="#free-assessment" className="btn btn-primary">Get Free Assessment</a>
              <a href={`tel:${BRAND.telephone.replace(/-/g, '')}`} className="bp-cta-phone">
                <Phone size={16} aria-hidden="true" /> {BRAND.telephoneDisplay}
              </a>
            </div>
          </aside>
        </div>

        <LeadSection
          title="Stop losing revenue to modifier errors"
          intro="Send us a few details. We will review how your claims use modifiers and show which denied claims can still be recovered."
        />
      </div>
    </>
  )
}

export default ModifierPage
