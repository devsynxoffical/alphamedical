import { Suspense } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import ScrollToTop from './components/ScrollToTop'
import './App.css'
import ChatWidgetEmbed from './components/ChatWidgetEmbed'
import StickyCta from './components/StickyCta'
import NotFound from './pages/NotFound'
import { landingPaths } from './data/landingPaths'
import { redirects } from './seo/redirects'
import { lazyPage } from './utils/lazyPage'

const Home = lazyPage(() => import('./pages/Home'))
const Services = lazyPage(() => import('./pages/Services'))
const ServiceDetail = lazyPage(() => import('./pages/ServiceDetail'))
const Specialties = lazyPage(() => import('./pages/Specialties'))
const SpecialtyDetail = lazyPage(() => import('./pages/SpecialtyDetail'))
const BookAppointment = lazyPage(() => import('./pages/BookAppointment'))
const About = lazyPage(() => import('./pages/About'))
const Contact = lazyPage(() => import('./pages/Contact'))
const Blog = lazyPage(() => import('./pages/Blog'))
const BlogPostDetail = lazyPage(() => import('./pages/BlogPostDetail'))
const FreeConsultation = lazyPage(() => import('./pages/FreeConsultation'))
const TermsAndConditions = lazyPage(() => import('./pages/TermsAndConditions'))
const PrivacyPolicy = lazyPage(() => import('./pages/PrivacyPolicy'))
const EditorialPolicy = lazyPage(() => import('./pages/EditorialPolicy'))
const InternalMedicine = lazyPage(() => import('./pages/InternalMedicine'))
const AllergyImmunology = lazyPage(() => import('./pages/AllergyImmunology'))
const Orthopedics = lazyPage(() => import('./pages/Orthopedics'))
const PainManagement = lazyPage(() => import('./pages/PainManagement'))
const Neurology = lazyPage(() => import('./pages/Neurology'))
const Gastroenterology = lazyPage(() => import('./pages/Gastroenterology'))
const GeneralSurgery = lazyPage(() => import('./pages/GeneralSurgery'))
const Anesthesiology = lazyPage(() => import('./pages/Anesthesiology'))
const Cardiology = lazyPage(() => import('./pages/Cardiology'))
const Dermatology = lazyPage(() => import('./pages/Dermatology'))
const EmergencyMedicine = lazyPage(() => import('./pages/EmergencyMedicine'))
const OBGYN = lazyPage(() => import('./pages/OBGYN'))
const HematologyOncology = lazyPage(() => import('./pages/HematologyOncology'))
const Pediatrics = lazyPage(() => import('./pages/Pediatrics'))
const PlasticSurgery = lazyPage(() => import('./pages/PlasticSurgery'))
const Psychiatry = lazyPage(() => import('./pages/Psychiatry'))
const MentalHealthCounseling = lazyPage(() => import('./pages/MentalHealthCounseling'))
const Radiology = lazyPage(() => import('./pages/Radiology'))
const ReproductiveEndocrinology = lazyPage(() => import('./pages/ReproductiveEndocrinology'))
const Rheumatology = lazyPage(() => import('./pages/Rheumatology'))
const Urology = lazyPage(() => import('./pages/Urology'))
const NursePractitioner = lazyPage(() => import('./pages/NursePractitioner'))
const DenialCodesHub = lazyPage(() => import('./pages/DenialCodesHub'))
const HtmlSitemap = lazyPage(() => import('./pages/HtmlSitemap'))
const DenialCodePage = lazyPage(() => import('./pages/DenialCodePage'))
const RemarkCodesHub = lazyPage(() => import('./pages/RemarkCodesHub'))
const RemarkCodePage = lazyPage(() => import('./pages/RemarkCodePage'))
const ModifiersHub = lazyPage(() => import('./pages/ModifiersHub'))
const ModifierPage = lazyPage(() => import('./pages/ModifierPage'))
const CptCodesHub = lazyPage(() => import('./pages/CptCodesHub'))
const CptCodePage = lazyPage(() => import('./pages/CptCodePage'))
const LandingRoute = lazyPage(() => import('./pages/LandingRoute'))

function App() {
  return (
    <>
      <ScrollToTop />
      <ChatWidgetEmbed siteId="alpha-medi-assist" />
      <div className="App">
        <Header />
        <main>
          <Suspense fallback={null}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about-us" element={<About />} />
            <Route path="/services" element={<Services />} />
            {landingPaths.map((path) => (
              <Route key={path} path={path} element={<LandingRoute />} />
            ))}
            <Route path="/medical-coding-services" element={<ServiceDetail serviceId="medical-coding" />} />
            <Route path="/virtual-medical-assistant-services" element={<ServiceDetail serviceId="virtual-assistant" />} />
            <Route path="/medical-payment-posting-services" element={<ServiceDetail serviceId="payment-posting" />} />
            <Route path="/virtual-medical-receptionist-services" element={<ServiceDetail serviceId="virtual-receptionist" />} />
            <Route path="/healthcare-seo-services" element={<ServiceDetail serviceId="healthcare-seo" />} />
            <Route path="/medical-credentialing-service" element={<ServiceDetail serviceId="credentialing" />} />
            <Route path="/medical-billing-specialities" element={<Specialties />} />
            <Route path="/specialties/internal-medicine" element={<InternalMedicine />} />
            <Route path="/specialties/allergy-immunology" element={<AllergyImmunology />} />
            <Route path="/specialties/orthopedics" element={<Orthopedics />} />
            <Route path="/specialties/pain-management" element={<PainManagement />} />
            <Route path="/specialties/neurology" element={<Neurology />} />
            <Route path="/specialties/gastroenterology" element={<Gastroenterology />} />
            <Route path="/specialties/general-surgery" element={<GeneralSurgery />} />
            <Route path="/specialties/anesthesiology" element={<Anesthesiology />} />
            <Route path="/specialties/cardiology" element={<Cardiology />} />
            <Route path="/specialties/dermatology" element={<Dermatology />} />
            <Route path="/specialties/emergency-medicine" element={<EmergencyMedicine />} />
            <Route path="/specialties/gynecology-obstetrics" element={<OBGYN />} />
            <Route path="/specialties/hematology-oncology" element={<HematologyOncology />} />
            <Route path="/specialties/pediatrics" element={<Pediatrics />} />
            <Route path="/specialties/plastic-surgery" element={<PlasticSurgery />} />
            <Route path="/specialties/psychiatry" element={<Psychiatry />} />
            <Route path="/specialties/mental-health-counseling" element={<MentalHealthCounseling />} />
            <Route path="/specialties/radiology" element={<Radiology />} />
            <Route path="/specialties/reproductive-endocrinology" element={<ReproductiveEndocrinology />} />
            <Route path="/specialties/rheumatology" element={<Rheumatology />} />
            <Route path="/specialties/urology" element={<Urology />} />
            <Route path="/specialties/nurse-practitioner" element={<NursePractitioner />} />
            <Route path="/specialties/:specialtyId" element={<SpecialtyDetail />} />
            <Route path="/book-appointment" element={<BookAppointment />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/blog/:slug" element={<BlogPostDetail />} />
            <Route path="/sitemap" element={<HtmlSitemap />} />
            <Route path="/denial-codes" element={<DenialCodesHub />} />
            <Route path="/denial-codes/:code" element={<DenialCodePage />} />
            <Route path="/remark-codes" element={<RemarkCodesHub />} />
            <Route path="/remark-codes/:code" element={<RemarkCodePage />} />
            <Route path="/modifiers" element={<ModifiersHub />} />
            <Route path="/modifiers/:slug" element={<ModifierPage />} />
            <Route path="/cpt-codes" element={<CptCodesHub />} />
            <Route path="/cpt-codes/:slug" element={<CptCodePage />} />
            <Route path="/free-consultation" element={<FreeConsultation />} />
            <Route path="/terms-and-conditions" element={<TermsAndConditions />} />
            <Route path="/privacy-policy" element={<PrivacyPolicy />} />
            <Route path="/editorial-policy" element={<EditorialPolicy />} />
            {Object.entries(redirects).map(([from, to]) => (
              <Route key={from} path={from} element={<Navigate to={to} replace />} />
            ))}
            <Route path="*" element={<NotFound />} />
          </Routes>
          </Suspense>
        </main>
        <Footer />
        <StickyCta />
      </div>
    </>
  )
}

export default App