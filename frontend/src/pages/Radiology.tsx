import React, { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { CheckCircle, Shield, TrendingUp, Users, Activity, FileText, Settings, ChevronDown, ChevronUp, Star, Database, DollarSign, ArrowLeft } from 'lucide-react'
import PageTitle from '../components/PageTitle'
import RelatedLinks from '../components/RelatedLinks'
import LeadSection from '../components/LeadSection'
import SpecialtyInsights from '../components/SpecialtyInsights'
import { specialtyRelatedLinks } from '../data/relatedLinks'
import drJoe from '../Images/doc lessa jenn.jpg'
import '../App.css'

const Radiology: React.FC = () => {
    // Scroll to top on mount
    useEffect(() => {
        window.scrollTo(0, 0)
    }, [])

    // State for FAQ
    const [openFaq, setOpenFaq] = React.useState<number | null>(null)

    const toggleFaq = (index: number) => {
        setOpenFaq(openFaq === index ? null : index)
    }

    return (
        <div className="internal-medicine-page">
            <PageTitle
                title="Radiology Billing Services & Outsourcing | Alpha Medi Assist"
                description="Outsourced radiology billing for radiologists and imaging centers: 26/TC split billing, prior authorization for CT/MRI, coding and denial management."
            />

            <div className="specialty-detail-page internal-medicine-page">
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
                                    <h1 className="specialty-title">Radiology Billing Services &amp; Outsourcing</h1>
                                    <p className="specialty-description">
                                        Efficient billing is essential for radiology practices to maintain operational efficiency, reduce claim denials, and ensure consistent revenue flow. At AlphaMedi Assist, we provide specialized radiology medical billing services that streamline claims processing, improve coding accuracy, and strengthen revenue cycle management (RCM). Our solutions reduce administrative workload, accelerate reimbursements, and maintain full HIPAA compliance so radiologists can focus on delivering accurate diagnostic care.
                                    </p>

                                    <div className="testimonial-badge">
                                        <div className="doctor-image">
                                            <img loading="lazy" decoding="async" src={drJoe} alt="Dr. Samuel" />
                                        </div>
                                        <div className="rating">
                                            <Star size={20} fill="#ffc107" color="#ffc107" />
                                            <span>5/5</span>
                                            <span>Ratings</span>
                                        </div>
                                        <div className="doctor-info">
                                            <span className="doctor-name">Dr. Samuel</span>
                                            <span className="years">6 Years working with AlphaMedi Assist</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* About Section - Redesigned Layout */}
                <section className="section bg-white">
                    <div className="container">
                        <div className="about-redesign-container">
                            <div className="about-text-column">
                                <h2>About AlphaMedi Assist</h2>
                                <p className="lead-text">
                                    AlphaMedi Assist is a trusted provider of radiology billing solutions for imaging centers, hospital-based radiology departments, and independent diagnostic facilities across the United States. Our experienced billing professionals deliver end-to-end services designed specifically for radiology workflows, high-volume imaging environments, and complex payer requirements.
                                </p>
                                <div className="about-cta-wrapper">
                                    <Link to="/about-us" className="btn btn-primary">Learn more about Alpha Medi Assist</Link>
                                </div>
                            </div>

                            <div className="about-features-column">
                                <div className="features-box">
                                    <h3>We focus on:</h3>
                                    <ul className="specialist-features-list">
                                        <li>
                                            <div className="feature-icon-wrapper">
                                                <CheckCircle size={20} />
                                            </div>
                                            <span>Accurate radiology coding for diagnostic and interventional imaging procedures</span>
                                        </li>
                                        <li>
                                            <div className="feature-icon-wrapper">
                                                <CheckCircle size={20} />
                                            </div>
                                            <span>Claims submission, denial management, and appeals processing</span>
                                        </li>
                                        <li>
                                            <div className="feature-icon-wrapper">
                                                <CheckCircle size={20} />
                                            </div>
                                            <span>Patient billing, statements, and insurance eligibility verification</span>
                                        </li>
                                        <li>
                                            <div className="feature-icon-wrapper">
                                                <CheckCircle size={20} />
                                            </div>
                                            <span>Prior authorization coordination for imaging services</span>
                                        </li>
                                        <li>
                                            <div className="feature-icon-wrapper">
                                                <CheckCircle size={20} />
                                            </div>
                                            <span>EHR, RIS, and PACS documentation support and workflow optimization</span>
                                        </li>
                                    </ul>
                                    <p className="mt-4" style={{ color: '#666', fontSize: '0.95rem', marginTop: '1.5rem' }}>
                                        Our radiology medical billing services are fully HIPAA-compliant, scalable, and tailored to meet the operational demands of modern radiology practices.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Why Choose Section - Centered Grid */}
                <section className="why-choose-enhanced section bg-light">
                    <div className="container">
                        <div className="why-choose-header">
                            <h2>Why Choose AlphaMedi Assist</h2>
                            <p>Choosing the right radiology billing partner directly impacts financial performance and compliance. AlphaMedi Assist is trusted by radiologists and imaging centers for our precision, transparency, and deep understanding of radiology reimbursement rules. Here is why practices rely on us:</p>
                        </div>
                        <div className="why-choose-grid">
                            <div className="why-choose-card">
                                <div className="why-choose-icon"><Users size={24} /></div>
                                <div className="why-choose-content">
                                    <h4>Certified specialists experienced in radiology billing and payer guidelines</h4>
                                </div>
                            </div>
                            <div className="why-choose-card">
                                <div className="why-choose-icon"><Settings size={24} /></div>
                                <div className="why-choose-content">
                                    <h4>End-to-end radiology revenue cycle management solutions</h4>
                                </div>
                            </div>
                            <div className="why-choose-card">
                                <div className="why-choose-icon"><Activity size={24} /></div>
                                <div className="why-choose-content">
                                    <h4>Expertise in professional, technical, and global billing components</h4>
                                </div>
                            </div>
                            <div className="why-choose-card">
                                <div className="why-choose-icon"><Shield size={24} /></div>
                                <div className="why-choose-content">
                                    <h4>HIPAA-compliant systems protecting patient and imaging data</h4>
                                </div>
                            </div>
                            <div className="why-choose-card">
                                <div className="why-choose-icon"><TrendingUp size={24} /></div>
                                <div className="why-choose-content">
                                    <h4>Faster reimbursements and reduced claim rejections</h4>
                                </div>
                            </div>
                            <div className="why-choose-card">
                                <div className="why-choose-icon"><Settings size={24} /></div>
                                <div className="why-choose-content">
                                    <h4>Scalable services for imaging centers of all sizes</h4>
                                </div>
                            </div>
                            <div className="why-choose-card">
                                <div className="why-choose-icon"><Users size={24} /></div>
                                <div className="why-choose-content">
                                    <h4>Transparent reporting and dedicated account management</h4>
                                </div>
                            </div>
                        </div>
                        <p className="text-center mt-4" style={{ color: '#666', fontStyle: 'italic' }}>Our proven radiology medical billing services help practices improve profitability while maintaining regulatory compliance.</p>
                    </div>
                </section>

                {/* Our Services Section */}
                <section className="services-enhanced section">
                    <div className="container">
                        <div className="section-header text-center">
                            <h2>Our Radiology Medical Billing Services</h2>
                            <p className="lead">We provide a comprehensive range of radiology medical billing services designed to support imaging providers throughout the entire revenue cycle.</p>
                        </div>
                        <div className="services-grid-enhanced">
                            <div className="service-card-enhanced">
                                <div className="service-icon"><FileText size={32} /></div>
                                <h3>Claims Submission and Denial Management</h3>
                                <p>Accurate claims creation, timely submissions, payer follow-ups, denial tracking, and appeal resolution to maximize reimbursements.</p>
                            </div>
                            <div className="service-card-enhanced">
                                <div className="service-icon"><Activity size={32} /></div>
                                <h3>Coding Services</h3>
                                <p>Specialized radiology coding for X-ray, CT, MRI, ultrasound, nuclear medicine, mammography, and interventional radiology procedures.</p>
                            </div>
                            <div className="service-card-enhanced">
                                <div className="service-icon"><DollarSign size={32} /></div>
                                <h3>Patient Billing and Statements</h3>
                                <p>Clear and compliant patient billing processes that support collections without increasing administrative burden.</p>
                            </div>
                            <div className="service-card-enhanced">
                                <div className="service-icon"><CheckCircle size={32} /></div>
                                <h3>Insurance Verification</h3>
                                <p>Pre-service eligibility and benefits verification to reduce rejected claims and authorization issues.</p>
                            </div>
                            <div className="service-card-enhanced">
                                <div className="service-icon"><TrendingUp size={32} /></div>
                                <h3>Revenue Cycle Management RCM</h3>
                                <p>Integrated radiology revenue cycle management solutions that improve cash flow and operational efficiency.</p>
                            </div>
                            <div className="service-card-enhanced">
                                <div className="service-icon"><Database size={32} /></div>
                                <h3>EHR and RIS Integration Support</h3>
                                <p>Accurate documentation alignment between EHR, RIS, and PACS systems to support compliant billing.</p>
                            </div>
                            <div className="service-card-enhanced">
                                <div className="service-icon"><FileText size={32} /></div>
                                <h3>Reporting and Analytics</h3>
                                <p>Detailed financial reporting on reimbursements, denial trends, payer performance, and outstanding balances.</p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* How AlphaMedi Assist Supports */}
                <section className="section bg-light support-section">
                    <div className="container">
                        <div className="section-header text-center">
                            <h2>How AlphaMedi Assist Supports Radiology Practices</h2>
                        </div>
                        <div className="support-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem', marginTop: '3rem' }}>
                            <div className="support-card" style={{ background: 'white', padding: '2rem', borderRadius: '16px', borderTop: '4px solid #0d6efd', boxShadow: '0 4px 15px rgba(0,0,0,0.05)' }}>
                                <h3 style={{ marginBottom: '1rem', fontSize: '1.25rem', color: '#1a1a1a' }}>Streamlined Imaging Documentation</h3>
                                <p>Our virtual assistants support order verification, report documentation, and workflow accuracy to ensure claims align with payer requirements for medical billing for radiology services.</p>
                            </div>
                            <div className="support-card" style={{ background: 'white', padding: '2rem', borderRadius: '16px', borderTop: '4px solid #0d6efd', boxShadow: '0 4px 15px rgba(0,0,0,0.05)' }}>
                                <h3 style={{ marginBottom: '1rem', fontSize: '1.25rem', color: '#1a1a1a' }}>Seamless Billing and Prior Authorization</h3>
                                <p>We manage insurance verification, authorizations, and claims submission for outpatient and inpatient imaging services.</p>
                            </div>
                            <div className="support-card" style={{ background: 'white', padding: '2rem', borderRadius: '16px', borderTop: '4px solid #0d6efd', boxShadow: '0 4px 15px rgba(0,0,0,0.05)' }}>
                                <h3 style={{ marginBottom: '1rem', fontSize: '1.25rem', color: '#1a1a1a' }}>24/7 Support for Radiology Providers</h3>
                                <p>From urgent diagnostic imaging to scheduled procedures, our team supports scheduling coordination, billing inquiries, and documentation updates efficiently.</p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Process Section - Compact */}
                <section className="section">
                    <div className="container">
                        <div className="section-header text-center">
                            <h2>How Our Radiology Billing Process Works</h2>
                        </div>
                        <div className="process-timeline">
                            <div className="process-step">
                                <div className="step-number">1</div>
                                <div className="step-content">
                                    <h3>Step 1 Practice Assessment</h3>
                                    <p>We evaluate imaging volume, modality mix, payer contracts, and workflow inefficiencies to design a customized billing solution.</p>
                                </div>
                            </div>
                            <div className="process-step">
                                <div className="step-number">2</div>
                                <div className="step-content">
                                    <h3>Step 2 System Integration</h3>
                                    <p>Our team integrates seamlessly with your EHR, RIS, PACS, and practice management systems.</p>
                                </div>
                            </div>
                            <div className="process-step">
                                <div className="step-number">3</div>
                                <div className="step-content">
                                    <h3>Step 3 Customization and Training</h3>
                                    <p>Billing workflows are customized based on imaging services, payer rules, and radiology RCM requirements.</p>
                                </div>
                            </div>
                            <div className="process-step">
                                <div className="step-number">4</div>
                                <div className="step-content">
                                    <h3>Step 4 Live Billing and Claims Management</h3>
                                    <p>Our specialists manage daily billing operations, denials, and patient statements with accuracy and consistency.</p>
                                </div>
                            </div>
                            <div className="process-step">
                                <div className="step-number">5</div>
                                <div className="step-content">
                                    <h3>Step 5 Ongoing Support and Reporting</h3>
                                    <p>Continuous performance monitoring and transparent reporting ensure optimized revenue and compliance.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Key Benefits */}
                <section className="section bg-light">
                    <div className="container">
                        <div className="section-header text-center">
                            <h2>Key Benefits of Our Radiology Medical Billing Services</h2>
                        </div>
                        <div className="benefits-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem', marginTop: '3rem' }}>
                            {[
                                "Accurate and timely claims submission for imaging procedures",
                                "Reduced administrative workload for radiology staff",
                                "Fully HIPAA-compliant radiology medical billing services",
                                "Improved cash flow and fewer denied claims",
                                "Scalable services for independent and hospital-based practices",
                                "Transparent financial reporting and actionable insights",
                                "Enhanced coding accuracy for higher claim approval rates"
                            ].map((benefit, index) => (
                                <div key={index} className="benefit-item" style={{ background: 'white', padding: '1.5rem', borderRadius: '12px', display: 'flex', alignItems: 'center', gap: '1rem', boxShadow: '0 2px 8px rgba(0,0,0,0.05)' }}>
                                    <div style={{ color: '#2ed47a', flexShrink: 0 }}><CheckCircle size={20} /></div>
                                    <span style={{ fontSize: '1.05rem', color: '#333' }}>{benefit}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Testimonials - Centered */}
                <section className="section">
                    <div className="container">
                        <div className="section-header text-center">
                            <h2>Testimonials</h2>
                        </div>
                        <div className="testimonials-grid">
                            <div className="testimonial-card-enhanced">
                                <div className="stars">
                                    <Star fill="#FFD700" color="#FFD700" size={18} />
                                    <Star fill="#FFD700" color="#FFD700" size={18} />
                                    <Star fill="#FFD700" color="#FFD700" size={18} />
                                    <Star fill="#FFD700" color="#FFD700" size={18} />
                                    <Star fill="#FFD700" color="#FFD700" size={18} />
                                </div>
                                <p className="testimonial-text">“Alpha Medi Assist’s radiology medical billing services significantly reduced our denials and improved cash flow.”</p>
                                <p className="testimonial-author">Dr. Laura Bennett, Illinois</p>
                            </div>
                            <div className="testimonial-card-enhanced">
                                <div className="stars">
                                    <Star fill="#FFD700" color="#FFD700" size={18} />
                                    <Star fill="#FFD700" color="#FFD700" size={18} />
                                    <Star fill="#FFD700" color="#FFD700" size={18} />
                                    <Star fill="#FFD700" color="#FFD700" size={18} />
                                    <Star fill="#FFD700" color="#FFD700" size={18} />
                                </div>
                                <p className="testimonial-text">“Their expertise in radiology billing solutions transformed our revenue cycle.”</p>
                                <p className="testimonial-author">David M., Imaging Center Manager, Florida</p>
                            </div>
                            <div className="testimonial-card-enhanced">
                                <div className="stars">
                                    <Star fill="#FFD700" color="#FFD700" size={18} />
                                    <Star fill="#FFD700" color="#FFD700" size={18} />
                                    <Star fill="#FFD700" color="#FFD700" size={18} />
                                    <Star fill="#FFD700" color="#FFD700" size={18} />
                                    <Star fill="#FFD700" color="#FFD700" size={18} />
                                </div>
                                <p className="testimonial-text">“Accurate coding and consistent follow-ups made a noticeable difference in reimbursements.”</p>
                                <p className="testimonial-author">Dr. Kevin Patel, California</p>
                            </div>
                            <div className="testimonial-card-enhanced">
                                <div className="stars">
                                    <Star fill="#FFD700" color="#FFD700" size={18} />
                                    <Star fill="#FFD700" color="#FFD700" size={18} />
                                    <Star fill="#FFD700" color="#FFD700" size={18} />
                                    <Star fill="#FFD700" color="#FFD700" size={18} />
                                    <Star fill="#FFD700" color="#FFD700" size={18} />
                                </div>
                                <p className="testimonial-text">“One of the most reliable radiology billing companies we have worked with.”</p>
                                <p className="testimonial-author">Susan R., Practice Administrator, Texas</p>
                            </div>
                            <div className="testimonial-card-enhanced">
                                <div className="stars">
                                    <Star fill="#FFD700" color="#FFD700" size={18} />
                                    <Star fill="#FFD700" color="#FFD700" size={18} />
                                    <Star fill="#FFD700" color="#FFD700" size={18} />
                                    <Star fill="#FFD700" color="#FFD700" size={18} />
                                    <Star fill="#FFD700" color="#FFD700" size={18} />
                                </div>
                                <p className="testimonial-text">“Professional, transparent, and extremely knowledgeable in radiology medical billing.”</p>
                                <p className="testimonial-author">Mark T., Operations Director, New York</p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* FAQ Section */}
                <section className="section bg-light">
                    <div className="container">
                        <div className="section-header text-center">
                            <h2>Frequently Asked Questions</h2>
                        </div>
                        <div className="faq-container" style={{ maxWidth: '800px', margin: '0 auto' }}>
                            {[
                                {
                                    q: "What are radiology medical billing services?",
                                    a: "They include coding, claims submission, insurance verification, denial management, patient billing, and revenue cycle management for radiology practices."
                                },
                                {
                                    q: "Do you support imaging centers and hospital radiology departments?",
                                    a: "Yes, our services scale for independent imaging centers and hospital-based radiology groups."
                                },
                                {
                                    q: "Are your services HIPAA-compliant?",
                                    a: "Yes, all radiology medical billing services strictly follow HIPAA regulations."
                                },
                                {
                                    q: "Can you manage interventional and diagnostic radiology billing?",
                                    a: "Yes, we specialize in both diagnostic imaging and interventional radiology billing."
                                },
                                {
                                    q: "How quickly can services be implemented?",
                                    a: "Most practices onboard within a few days after assessment and system integration."
                                },
                                {
                                    q: "Do you provide detailed reporting?",
                                    a: "Yes, we deliver comprehensive financial and performance reports."
                                }
                            ].map((item, index) => (
                                <div key={index} className="faq-item" style={{ marginBottom: '1rem', border: '1px solid #e0e0e0', borderRadius: '8px', overflow: 'hidden', background: 'white' }}>
                                    <button
                                        onClick={() => toggleFaq(index)}
                                        aria-expanded={openFaq === index}
                                        data-faq-q
                                        style={{
                                            width: '100%',
                                            display: 'flex',
                                            justifyContent: 'space-between',
                                            alignItems: 'center',
                                            padding: '1.5rem',
                                            background: 'none',
                                            border: 'none',
                                            cursor: 'pointer',
                                            textAlign: 'left',
                                            fontWeight: 600,
                                            fontSize: '1.1rem',
                                            color: '#1a1a1a'
                                        }}
                                    >
                                        {item.q}
                                        {openFaq === index ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                                    </button>
                                    {(
                                        <div data-faq-a hidden={openFaq !== index} style={{ padding: '0 1.5rem 1.5rem', color: '#666', lineHeight: '1.6' }}>
                                            {item.a}
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                <SpecialtyInsights id="radiology" name="Radiology" />

                <LeadSection title="Get a free Radiology billing assessment" />

                <RelatedLinks links={specialtyRelatedLinks} />

                {/* Final CTA */}
                <section className="specialties-cta-enhanced">
                    <div className="container">
                        <div className="cta-content-enhanced">
                            <h2>Get Started Today</h2>
                            <p>Enhance your imaging practice with expert radiology medical billing services from Alpha Medi Assist. Reduce administrative strain, improve reimbursements, and allow our specialists to manage billing, coding, and revenue cycle operations so you can focus on delivering accurate diagnostic imaging services.</p>
                            <div className="cta-actions">
                                <Link to="/free-consultation" className="btn btn-primary btn-large">
                                    Get Free Consultation
                                </Link>
                                <Link to="/contact" className="btn btn-secondary btn-large">
                                    Schedule a Demo
                                </Link>
                            </div>
                        </div>
                    </div>
                </section>
            </div>
        </div>
    )
}

export default Radiology
