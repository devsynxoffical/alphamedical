import React from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import cardiology from '../Images/thumbs/cardiology.webp'
import dermatology from '../Images/thumbs/dermatology.webp'
import radiology from '../Images/thumbs/radiology.webp'
import anesthesiology from '../Images/thumbs/anesthesiology.webp'
import orthopedics from '../Images/thumbs/orthopedics.webp'
import painManagement from '../Images/thumbs/pain-management.webp'
import internalMedicine from '../Images/thumbs/internal-medicine.webp'
import urology from '../Images/thumbs/urology.webp'
import mentalHealth from '../Images/thumbs/mental-health-counseling.webp'
import psychiatry from '../Images/thumbs/psychiatry.webp'
import neurology from '../Images/thumbs/neurology.webp'
import gastroenterology from '../Images/thumbs/gastroenterology.webp'

// Photo cards linking to specialty pages. Labels are the search phrases each
// page targets (seo-monitoring/keyword-map-2026-11-20.csv), so they double as
// descriptive internal-link anchors.
const ITEMS: { label: string; path: string; img: string; alt: string }[] = [
  { label: 'Cardiology billing services', path: '/specialties/cardiology', img: cardiology, alt: 'Heart model and stethoscope for cardiology billing' },
  { label: 'Dermatology medical billing', path: '/specialties/dermatology', img: dermatology, alt: 'Dermatologist examining a patient’s skin' },
  { label: 'Radiology billing services', path: '/specialties/radiology', img: radiology, alt: 'Radiology technician reviewing an X-ray' },
  { label: 'Anesthesia billing services', path: '/specialties/anesthesiology', img: anesthesiology, alt: 'Anesthesia syringe prepared by a clinician' },
  { label: 'Orthopedic billing services', path: '/specialties/orthopedics', img: orthopedics, alt: 'Orthopedic X-ray of a foot on a tablet' },
  { label: 'Pain management billing', path: '/specialties/pain-management', img: painManagement, alt: 'Illustration of joint and back pain areas' },
  { label: 'Internal medicine billing', path: '/specialties/internal-medicine', img: internalMedicine, alt: 'Internal medicine physician with a patient' },
  { label: 'Urology billing', path: '/specialties/urology', img: urology, alt: 'Urologist holding a kidney model' },
  { label: 'Mental health billing services', path: '/specialties/mental-health-counseling', img: mentalHealth, alt: 'Therapist in a counseling session' },
  { label: 'Psychiatry billing services', path: '/specialties/psychiatry', img: psychiatry, alt: 'Psychiatrist with a smiling patient' },
  { label: 'Neurology billing services', path: '/specialties/neurology', img: neurology, alt: 'Neurologist with a brain illustration' },
  { label: 'Gastroenterology billing services', path: '/specialties/gastroenterology', img: gastroenterology, alt: 'Gastroenterologist with a stomach model' },
]

const SpecialtyPhotoGrid: React.FC = () => (
  <>
    <ul className="lp-spec-grid">
      {ITEMS.map((it) => (
        <li key={it.path}>
          <Link to={it.path} className="lp-spec-card">
            <img src={it.img} alt={it.alt} width="480" height="320" loading="lazy" decoding="async" />
            <span>{it.label}<ArrowRight size={16} aria-hidden="true" /></span>
          </Link>
        </li>
      ))}
    </ul>
    <p className="lp-spec-all">
      <Link to="/medical-billing-specialities">See all 22 specialty billing pages <ArrowRight size={16} aria-hidden="true" /></Link>
    </p>
  </>
)

export default SpecialtyPhotoGrid
