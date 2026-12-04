// Photo and "denials to prevent" infographic per specialty page, shown in the
// billing guide (src/components/SpecialtyInsights.tsx). Infographics are built
// from denialCodes in specialtyInsights.ts and live in
// public/images/infographics/specialty/<id>-denials(-mobile).svg.
// Specialties are added in batches; a specialty without an entry shows neither.
import radiology from '../Images/specialty/radiology.webp'
import gastroenterology from '../Images/specialty/gastroenterology.webp'
import painManagement from '../Images/specialty/pain-management.webp'
import rheumatology from '../Images/specialty/rheumatology.webp'
import dermatology from '../Images/specialty/dermatology.webp'
import neurology from '../Images/specialty/neurology.webp'
import cardiology from '../Images/specialty/cardiology.webp'
import orthopedics from '../Images/specialty/orthopedics.webp'
import psychiatry from '../Images/specialty/psychiatry.webp'
import mentalHealth from '../Images/specialty/mental-health-counseling.webp'
import urology from '../Images/specialty/urology.webp'
import anesthesiology from '../Images/specialty/anesthesiology.webp'
import internalMedicine from '../Images/specialty/internal-medicine.webp'

export interface SpecialtyMedia {
  photo: string
  photoAlt: string
  /** Height of the desktop infographic (all are 1200 wide). */
  infographicHeight: number
}

export const specialtyMedia: Record<string, SpecialtyMedia> = {
  radiology: { photo: radiology, photoAlt: 'Radiology technologist reviewing an X-ray film for radiology billing and coding', infographicHeight: 406 },
  gastroenterology: { photo: gastroenterology, photoAlt: 'Gastroenterologist explaining a stomach model, supported by gastroenterology billing', infographicHeight: 406 },
  'pain-management': { photo: painManagement, photoAlt: 'Illustration of joint and back pain treated by pain management practices', infographicHeight: 406 },
  dermatology: { photo: dermatology, photoAlt: 'Dermatologist examining a patient skin condition, supported by dermatology medical billing', infographicHeight: 406 },
  neurology: { photo: neurology, photoAlt: 'Neurologist holding a brain illustration, supported by neurology billing for EEG and EMG', infographicHeight: 406 },
  cardiology: { photo: cardiology, photoAlt: 'Anatomical heart model and stethoscope representing cardiology medical billing', infographicHeight: 406 },
  orthopedics: { photo: orthopedics, photoAlt: 'Orthopedic physician reviewing a foot X-ray on a tablet, supported by orthopedic billing', infographicHeight: 406 },
  psychiatry: { photo: psychiatry, photoAlt: 'Psychiatrist reviewing a patient chart on a tablet, supported by psychiatry billing', infographicHeight: 406 },
  'mental-health-counseling': { photo: mentalHealth, photoAlt: 'Therapist taking notes during a counseling session, supported by mental health billing', infographicHeight: 406 },
  urology: { photo: urology, photoAlt: 'Urologist holding a kidney model, supported by urology medical billing', infographicHeight: 406 },
  anesthesiology: { photo: anesthesiology, photoAlt: 'Anesthesia provider preparing a syringe, supported by anesthesia billing and coding', infographicHeight: 406 },
  'internal-medicine': { photo: internalMedicine, photoAlt: 'Internal medicine physician with anatomical organ models, supported by internal medicine billing', infographicHeight: 406 },
  rheumatology: { photo: rheumatology, photoAlt: 'Rheumatologist examining a patient hand for arthritis, supported by rheumatology billing', infographicHeight: 406 },
}
