import React, { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { CheckCircle, Shield, TrendingUp, Users, Activity, FileText, Settings, ChevronDown, ChevronUp, Star, Database, DollarSign, ArrowLeft } from 'lucide-react'
import PageTitle from '../components/PageTitle'
import RelatedLinks from '../components/RelatedLinks'
import SpecialtyInsights from '../components/SpecialtyInsights'
import LeadSection from '../components/LeadSection'
import { specialtyRelatedLinks } from '../data/relatedLinks'
import drEmma from '../Images/doc lessa jenn.jpg'
import '../App.css'

const Pediatrics: React.FC = () => {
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
                title="Pediatrics Medical Billing Services | Alpha Medi Assist"
                description="Pediatric medical billing services from Alpha Medi Assist: pediatric coding, claims and revenue cycle management for pediatric practices."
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
                                    <h1 className="specialty-title">Pediatrics Medical Billing Services</h1>
                                    <p className="specialty-description">
                                        Efficient billing is essential for pediatric practices to maintain smooth operations, maximize revenue, and deliver exceptional patient care. At Alpha Medi Assist, we specialize in pediatrics medical billing services to streamline claims, coding, and revenue cycle management (RCM). Our solutions reduce administrative burdens, improve reimbursements, and ensure HIPAA-compliant workflows, allowing pediatricians to focus entirely on their young patients’ health and well-being.
                                    </p>

                                    <div className="testimonial-badge">
                                        <div className="doctor-image">
                                            <img loading="lazy" decoding="async" width="474" height="474" src={drEmma} alt="Dr. Emma Joe" />
                                        </div>
                                        <div className="rating">
                                            <Star size={20} fill="#ffc107" color="#ffc107" />
                                            <span>5/5</span>
                                            <span>Ratings</span>
                                        </div>
                                        <div className="doctor-info">
                                            <span className="doctor-name">Dr. Emma Joe</span>
                                            <span className="years">6 Years working with AlphaMedi Assist</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Specialty-specific billing detail first: codes, modifiers, denials, payer rules, FAQs */}
                <SpecialtyInsights id="pediatrics" name="Pediatrics" />

                {/* About Section - Redesigned Layout */}
                <section className="section bg-white">
                    <div className="container">
                        <div className="about-redesign-container">
                            <div className="about-text-column">
                                <h2>About AlphaMedi Assist</h2>
                                <p className="lead-text">
                                    AlphaMedi Assist is a trusted provider of pediatric medical billing services across the United States. Our team of experts delivers end-to-end billing, coding, and pediatric revenue cycle management solutions tailored specifically for pediatric clinics, including private practices, multi-provider offices, and hospital-affiliated pediatric centers.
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
                                            <span>Accurate pediatric coding for well-child visits, vaccinations, developmental assessments, and pediatric specialties</span>
                                        </li>
                                        <li>
                                            <div className="feature-icon-wrapper">
                                                <CheckCircle size={20} />
                                            </div>
                                            <span>Claims submission, denial management, and appeal processing</span>
                                        </li>
                                        <li>
                                            <div className="feature-icon-wrapper">
                                                <CheckCircle size={20} />
                                            </div>
                                            <span>Patient billing, statements, and insurance verification</span>
                                        </li>
                                        <li>
                                            <div className="feature-icon-wrapper">
                                                <CheckCircle size={20} />
                                            </div>
                                            <span>EHR documentation, scheduling, and workflow optimization</span>
                                        </li>
                                        <li>
                                            <div className="feature-icon-wrapper">
                                                <CheckCircle size={20} />
                                            </div>
                                            <span>HIPAA-compliant practices to ensure secure handling of sensitive patient information</span>
                                        </li>
                                    </ul>
                                    <p className="mt-4" style={{ color: '#666', fontSize: '0.95rem', marginTop: '1.5rem' }}>
                                        Our pediatrics medical billing services are fully scalable, customizable, and designed to meet the unique needs of pediatric practices, improving operational efficiency and financial performance.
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
                            <h2>Why Choose Alpha Medi Assist</h2>
                            <p>Selecting the right pediatrics billing provider can significantly impact revenue and clinic efficiency. Here’s why pediatric practices trust Alpha Medi Assist:</p>
                        </div>
                        <div className="why-choose-grid">
                            <div className="why-choose-card">
                                <div className="why-choose-icon"><Users size={24} /></div>
                                <div className="why-choose-content">
                                    <h3>Experienced specialists trained in pediatric medical billing and coding standards</h3>
                                </div>
                            </div>
                            <div className="why-choose-card">
                                <div className="why-choose-icon"><Settings size={24} /></div>
                                <div className="why-choose-content">
                                    <h3>Comprehensive pediatrics RCM solutions covering claims, coding, and reporting</h3>
                                </div>
                            </div>
                            <div className="why-choose-card">
                                <div className="why-choose-icon"><Shield size={24} /></div>
                                <div className="why-choose-content">
                                    <h3>HIPAA-compliant workflows to safeguard sensitive patient data</h3>
                                </div>
                            </div>
                            <div className="why-choose-card">
                                <div className="why-choose-icon"><TrendingUp size={24} /></div>
                                <div className="why-choose-content">
                                    <h3>Faster reimbursements and reduced claim denials</h3>
                                </div>
                            </div>
                            <div className="why-choose-card">
                                <div className="why-choose-icon"><Activity size={24} /></div>
                                <div className="why-choose-content">
                                    <h3>Scalable services for solo pediatricians and multi-provider pediatric clinics</h3>
                                </div>
                            </div>
                            <div className="why-choose-card">
                                <div className="why-choose-icon"><FileText size={24} /></div>
                                <div className="why-choose-content">
                                    <h3>Transparent reporting and dedicated support for better financial insights</h3>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Our Services Section */}
                <section className="services-enhanced section">
                    <div className="container">
                        <div className="section-header text-center">
                            <h2>Our Pediatrics Medical Billing Services</h2>
                            <p className="lead">We offer a full suite of pediatrics medical billing services, including:</p>
                        </div>
                        <div className="services-grid-enhanced">
                            <div className="service-card-enhanced">
                                <div className="service-icon"><FileText size={32} /></div>
                                <h3>Claims Submission & Denial Management</h3>
                                <p>Our team ensures accurate claims processing, tracks denials, and manages appeals for pediatric services to maximize reimbursements. Timely follow-ups reduce lost revenue and administrative stress.</p>
                            </div>
                            <div className="service-card-enhanced">
                                <div className="service-icon"><Activity size={32} /></div>
                                <h3>Coding Services</h3>
                                <p>We provide precise pediatric coding for preventive visits, immunizations, chronic condition management, behavioral health services, and specialty pediatric procedures. Accurate coding ensures compliance and optimized reimbursement rates.</p>
                            </div>
                            <div className="service-card-enhanced">
                                <div className="service-icon"><DollarSign size={32} /></div>
                                <h3>Patient Billing & Statements</h3>
                                <p>We handle patient invoices, statements, and follow-ups for timely collections. Clear and professional billing enhances parent and guardian satisfaction while reducing administrative workload.</p>
                            </div>
                            <div className="service-card-enhanced">
                                <div className="service-icon"><CheckCircle size={32} /></div>
                                <h3>Insurance Verification</h3>
                                <p>Our specialists verify insurance eligibility before appointments to prevent rejected claims and delayed payments, ensuring smoother practice operations.</p>
                            </div>
                            <div className="service-card-enhanced">
                                <div className="service-icon"><TrendingUp size={32} /></div>
                                <h3>Revenue Cycle Management (RCM)</h3>
                                <p>Our integrated pediatric revenue cycle management solutions optimize every step of the billing process, from pre-authorization to final payment, improving cash flow and reducing administrative burden.</p>
                            </div>
                            <div className="service-card-enhanced">
                                <div className="service-icon"><Database size={32} /></div>
                                <h3>EHR Integration & Documentation Support</h3>
                                <p>We integrate seamlessly with your EHR systems, providing real-time documentation, charting, and scheduling to maintain accurate patient records and streamline pediatric workflows.</p>
                            </div>
                            <div className="service-card-enhanced">
                                <div className="service-icon"><FileText size={32} /></div>
                                <h3>Reporting & Analytics</h3>
                                <p>Comprehensive reports provide insights into claims, reimbursements, outstanding balances, and coding performance, enabling pediatric practices to make informed business decisions.</p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* How Alpha Medi Assist Supports */}
                <section className="section bg-light support-section">
                    <div className="container">
                        <div className="section-header text-center">
                            <h2>How Alpha Medi Assist Supports Pediatric Practices</h2>
                        </div>
                        <div className="support-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem', marginTop: '3rem' }}>
                            <div className="support-card" style={{ background: 'white', padding: '2rem', borderRadius: '16px', borderTop: '4px solid #0d6efd', boxShadow: '0 4px 15px rgba(0,0,0,0.05)' }}>
                                <h3 style={{ marginBottom: '1rem', fontSize: '1.25rem', color: '#1a1a1a' }}>Streamlined Patient Visit Documentation</h3>
                                <p>Our virtual assistants manage scheduling, EHR documentation, and visit notes for routine and specialty pediatric appointments, ensuring smooth workflows and accurate recordkeeping.</p>
                            </div>
                            <div className="support-card" style={{ background: 'white', padding: '2rem', borderRadius: '16px', borderTop: '4px solid #0d6efd', boxShadow: '0 4px 15px rgba(0,0,0,0.05)' }}>
                                <h3 style={{ marginBottom: '1rem', fontSize: '1.25rem', color: '#1a1a1a' }}>Seamless Billing & Prior Authorization</h3>
                                <p>We manage insurance verification, prior authorizations, and claims submission for pediatric visits, vaccinations, and specialty procedures, optimizing reimbursements for your practice.</p>
                            </div>
                            <div className="support-card" style={{ background: 'white', padding: '2rem', borderRadius: '16px', borderTop: '4px solid #0d6efd', boxShadow: '0 4px 15px rgba(0,0,0,0.05)' }}>
                                <h3 style={{ marginBottom: '1rem', fontSize: '1.25rem', color: '#1a1a1a' }}>24/7 Support for Pediatric Practices</h3>
                                <p>From urgent care visits to routine wellness appointments, our team handles patient communication, referrals, and EHR updates to improve operational efficiency and patient satisfaction.</p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Process Section - Compact */}
                <section className="section">
                    <div className="container">
                        <div className="section-header text-center">
                            <h2>How Our Pediatrics Billing Process Works</h2>
                        </div>
                        <div className="process-timeline">
                            <div className="process-step">
                                <div className="step-number">1</div>
                                <div className="step-content">
                                    <h3>Step 1: Practice Assessment</h3>
                                    <p>We analyze patient flow, billing volume, coding accuracy, and workflow efficiency to design a customized solution tailored to your pediatric practice.</p>
                                </div>
                            </div>
                            <div className="process-step">
                                <div className="step-number">2</div>
                                <div className="step-content">
                                    <h3>Step 2: System Integration</h3>
                                    <p>Our team integrates with your EHR, scheduling systems, and practice software to enhance operational efficiency and accuracy.</p>
                                </div>
                            </div>
                            <div className="process-step">
                                <div className="step-number">3</div>
                                <div className="step-content">
                                    <h3>Step 3: Customization & Training</h3>
                                    <p>Billing processes are customized according to your clinic’s policies, coding preferences, and insurance contracts.</p>
                                </div>
                            </div>
                            <div className="process-step">
                                <div className="step-number">4</div>
                                <div className="step-content">
                                    <h3>Step 4: Live Billing & Claims Management</h3>
                                    <p>Our specialists manage pediatrics medical billing services, including claims, denials, and patient statements accurately and efficiently.</p>
                                </div>
                            </div>
                            <div className="process-step">
                                <div className="step-number">5</div>
                                <div className="step-content">
                                    <h3>Step 5: Ongoing Support & Reporting</h3>
                                    <p>Continuous monitoring, transparent reporting, and workflow adjustments ensure your pediatric practice maintains optimized operations and revenue.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Key Benefits */}
                <section className="section bg-light">
                    <div className="container">
                        <div className="section-header text-center">
                            <h2>Key Benefits of Our Pediatrics Medical Billing Services</h2>
                        </div>
                        <div className="benefits-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem', marginTop: '3rem' }}>
                            {[
                                "Accurate and timely claims for pediatric visits and procedures",
                                "Reduced administrative burden for staff",
                                "HIPAA-compliant workflows to protect patient information",
                                "Faster reimbursements and improved pediatric revenue cycle management",
                                "Scalable solutions for practices of any size",
                                "Transparent reporting with actionable insights",
                                "Enhanced coding accuracy for higher claim approvals",
                                "Dedicated team specializing in medical billing for pediatrics and pediatric coding"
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
                                <p className="testimonial-text">"Alpha Medi Assist’s pediatrics medical billing services significantly reduced claim denials and improved revenue."</p>
                                <p className="testimonial-author">Dr. Emily Harris, New York</p>
                            </div>
                            <div className="testimonial-card-enhanced">
                                <div className="stars">
                                    <Star fill="#FFD700" color="#FFD700" size={18} />
                                    <Star fill="#FFD700" color="#FFD700" size={18} />
                                    <Star fill="#FFD700" color="#FFD700" size={18} />
                                    <Star fill="#FFD700" color="#FFD700" size={18} />
                                    <Star fill="#FFD700" color="#FFD700" size={18} />
                                </div>
                                <p className="testimonial-text">"Professional and accurate pediatric billing services. Collections and workflow improved tremendously."</p>
                                <p className="testimonial-author">Dr. Michael Lee, California</p>
                            </div>
                            <div className="testimonial-card-enhanced">
                                <div className="stars">
                                    <Star fill="#FFD700" color="#FFD700" size={18} />
                                    <Star fill="#FFD700" color="#FFD700" size={18} />
                                    <Star fill="#FFD700" color="#FFD700" size={18} />
                                    <Star fill="#FFD700" color="#FFD700" size={18} />
                                    <Star fill="#FFD700" color="#FFD700" size={18} />
                                </div>
                                <p className="testimonial-text">"Their pediatrics RCM services made administrative tasks seamless and stress-free."</p>
                                <p className="testimonial-author">Dr. Sarah Thompson, Texas</p>
                            </div>
                            <div className="testimonial-card-enhanced">
                                <div className="stars">
                                    <Star fill="#FFD700" color="#FFD700" size={18} />
                                    <Star fill="#FFD700" color="#FFD700" size={18} />
                                    <Star fill="#FFD700" color="#FFD700" size={18} />
                                    <Star fill="#FFD700" color="#FFD700" size={18} />
                                    <Star fill="#FFD700" color="#FFD700" size={18} />
                                </div>
                                <p className="testimonial-text">"Outsourcing pediatrics medical billing services to Alpha Medi Assist was one of the best decisions for our clinic."</p>
                                <p className="testimonial-author">Dr. John Matthews, Florida</p>
                            </div>
                            <div className="testimonial-card-enhanced">
                                <div className="stars">
                                    <Star fill="#FFD700" color="#FFD700" size={18} />
                                    <Star fill="#FFD700" color="#FFD700" size={18} />
                                    <Star fill="#FFD700" color="#FFD700" size={18} />
                                    <Star fill="#FFD700" color="#FFD700" size={18} />
                                    <Star fill="#FFD700" color="#FFD700" size={18} />
                                </div>
                                <p className="testimonial-text">"Reliable billing consultants who handle claims, denials, and patient billing professionally for pediatric practices."</p>
                                <p className="testimonial-author">Michael P., Practice Manager, Texas</p>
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
                                    q: "What are pediatrics medical billing services?",
                                    a: "Services that handle coding, claims submission, insurance verification, patient billing, and pediatric revenue cycle management for pediatric clinics."
                                },
                                {
                                    q: "Can you manage multi-provider pediatric practices?",
                                    a: "Yes, our services scale for solo pediatricians and multi-provider clinics."
                                },
                                {
                                    q: "Are your services HIPAA-compliant?",
                                    a: "Absolutely. All processes follow HIPAA guidelines to safeguard sensitive patient data."
                                },
                                {
                                    q: "How quickly can services be implemented?",
                                    a: "Services typically start within a few days after practice assessment and system integration."
                                },
                                {
                                    q: "Do you provide detailed reporting?",
                                    a: "Yes, detailed reports provide insights into claims, reimbursements, outstanding balances, and workflow performance."
                                },
                                {
                                    q: "Can you handle complex pediatric procedures?",
                                    a: "Yes, we specialize in billing for routine visits, immunizations, specialty care, and behavioral health services."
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

                <LeadSection title="Get a free Pediatrics billing assessment" />

                <RelatedLinks links={specialtyRelatedLinks} />

                {/* Final CTA */}
                <section className="specialties-cta-enhanced">
                    <div className="container">
                        <div className="cta-content-enhanced">
                            <h2>Get Started Today</h2>
                            <p>Optimize your pediatric practice with expert pediatrics medical billing services from Alpha Medi Assist. Reduce administrative burdens, streamline pediatric revenue cycle management, and allow our specialists to manage pediatric coding, claims, and patient billing so your team can focus entirely on delivering exceptional care to children.</p>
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

export default Pediatrics
