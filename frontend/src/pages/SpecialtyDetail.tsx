import React from 'react'
import { useParams, Link } from 'react-router-dom'
import { ArrowLeft, CheckCircle, Shield, ShieldCheck } from 'lucide-react'
import { specialties } from '../data/specialties'
import PageTitle from '../components/PageTitle'
import LeadSection from '../components/LeadSection'
import NotFound from './NotFound'
import SpecialtyInsights from '../components/SpecialtyInsights'
import RelatedLinks from '../components/RelatedLinks'
import { specialtyRelatedLinks } from '../data/relatedLinks'

const SpecialtyDetail: React.FC = () => {
  const { specialtyId } = useParams<{ specialtyId: string }>()
  const specialty = specialties.find(s => s.id === specialtyId)

  if (!specialty) {
    return <NotFound />
  }

  return (
    <>
      <PageTitle
        title={specialty.seoTitle ?? `${specialty.name} Medical Billing Services | Alpha Medi Assist`}
        description={specialty.seoDescription}
      />
    <div className="specialty-detail-page">
      {/* Hero Section */}
      <section className="specialty-hero-enhanced">
        <div className="container">
          <div className="specialty-hero-content">
            <Link to="/medical-billing-specialities" className="back-link-enhanced">
              <ArrowLeft size={16} />
              Back to Specialties
            </Link>
            
            <div className="specialty-hero-main">
              <div className="specialty-hero-text">
                <h1 className="specialty-title">{specialty.description}</h1>
                <p className="specialty-description">{specialty.heroDescription}</p>
                
                <div className="testimonial-badge trust-badge">
                  <div className="trust-badge-icon"><ShieldCheck size={36} aria-hidden="true" /></div>
                  <div className="doctor-info">
                    <span className="doctor-name">HIPAA-compliant billing team</span>
                    <span className="years">Offices in Spotsylvania, VA and St. Petersburg, FL</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Support Sections */}
      <section className="support-sections-enhanced">
        <div className="container">
          <div className="support-header">
            <h2>How Alpha Medi Assist supports {specialty.name.toLowerCase()} billing</h2>
          </div>
          <div className="support-grid">
            {specialty.supportSections.map((section, index) => (
              <div key={index} className="support-card-enhanced">
                <div className="support-icon">
                  <CheckCircle size={32} />
                </div>
                <div className="support-content">
                  <h3>{section.title}</h3>
                  <p>{section.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <SpecialtyInsights id={specialty.id} name={specialty.name} />

      {/* Why Choose Section */}
      <section className="why-choose-enhanced section bg-light">
        <div className="container">
          <div className="why-choose-header">
            <h2>Why Choose Alpha Medi Assist?</h2>
          </div>
          <div className="why-choose-grid">
            {specialty.whyChoose.map((item, index) => (
              <div key={index} className="why-choose-card">
                <div className="why-choose-icon">
                  <Shield size={24} />
                </div>
                <div className="why-choose-content">
                  <h4>{item.title}</h4>
                  <p>{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>


      <LeadSection title={`Get a free ${specialty.name.toLowerCase()} billing assessment`} />

      <RelatedLinks links={specialtyRelatedLinks} />

      {/* CTA Section */}
      <section className="specialty-cta-enhanced section">
        <div className="container">
          <div className="cta-content-enhanced">
            <h2>{specialty.ctaTitle}</h2>
            <Link to="/book-appointment" className="btn btn-primary btn-large">
              {specialty.ctaDescription}
            </Link>
          </div>
        </div>
      </section>
    </div>
    </>
  )
}

export default SpecialtyDetail
