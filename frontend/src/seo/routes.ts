// Registry of every indexable URL. Used by:
//  - scripts/prerender.mjs  (which pages get static HTML)
//  - sitemap.xml / llms.txt generation
//  - <PageTitle> (breadcrumbs + page-type structured data)
import { specialties } from '../data/specialties'
import { blogPosts } from '../data/blogPosts'
import { landingPages } from '../data/landingPages'
import { landingPaths } from '../data/landingPaths'

if (landingPaths.join() !== landingPages.map((p) => p.path).join()) {
  throw new Error('src/data/landingPaths.ts is out of sync with landingPages.ts')
}
import { denialCodes, DENIAL_HUB_PATH } from '../data/denialCodes'
import { remarkCodes, REMARK_HUB_PATH } from '../data/remarkCodes'
import { modifiers, MODIFIER_HUB_PATH } from '../data/modifiers'
import { cptGuides, CPT_HUB_PATH } from '../data/cptCodes'

export type RouteKind = 'home' | 'page' | 'service' | 'location' | 'specialty' | 'hub' | 'blog-index' | 'blog-post' | 'legal' | 'conversion' | 'guide'

export interface SiteRoute {
  path: string
  kind: RouteKind
  /** Short label used in breadcrumbs and llms.txt */
  label: string
  /** Service type for Service schema */
  serviceType?: string
  /** Schema areaServed override (e.g. a state for location pages) */
  areaServed?: string
  priority: number
  changefreq: 'weekly' | 'monthly' | 'yearly'
}

export const SPECIALTY_HUB_PATH = '/medical-billing-specialities'

export const landingRoutes: SiteRoute[] = landingPages.map((p) => ({
  path: p.path,
  kind: p.kind,
  label: p.label,
  serviceType: p.serviceType,
  areaServed: p.areaServed,
  priority: p.path === '/medical-billing-services' ? 1.0 : 0.9,
  changefreq: 'monthly',
}))

export const serviceRoutes: SiteRoute[] = [
  { path: '/medical-coding-services', kind: 'service', label: 'Medical Coding Services', serviceType: 'Medical coding', priority: 0.9, changefreq: 'monthly' },
  { path: '/medical-credentialing-service', kind: 'service', label: 'Medical Credentialing Services', serviceType: 'Provider credentialing and payer enrollment', priority: 0.9, changefreq: 'monthly' },
  { path: '/medical-payment-posting-services', kind: 'service', label: 'Medical Payment Posting Services', serviceType: 'Payment posting', priority: 0.8, changefreq: 'monthly' },
  { path: '/virtual-medical-assistant-services', kind: 'service', label: 'Virtual Medical Assistant Services', serviceType: 'Virtual medical assistant', priority: 0.8, changefreq: 'monthly' },
  { path: '/virtual-medical-receptionist-services', kind: 'service', label: 'Virtual Medical Receptionist Services', serviceType: 'Virtual medical receptionist', priority: 0.8, changefreq: 'monthly' },
  { path: '/healthcare-seo-services', kind: 'service', label: 'Healthcare SEO Services', serviceType: 'Healthcare search engine optimization', priority: 0.7, changefreq: 'monthly' },
]

const cleanSpecialtyName = (name: string) => name.replace(/\s*\(.*\)\s*/, '').trim()

export const specialtyRoutes: SiteRoute[] = specialties.map((s) => ({
  path: `/specialties/${s.id}`,
  kind: 'specialty',
  label: `${cleanSpecialtyName(s.name)} Medical Billing`,
  serviceType: `${cleanSpecialtyName(s.name)} medical billing`,
  priority: 0.8,
  changefreq: 'monthly',
}))

export const blogRoutes: SiteRoute[] = blogPosts.map((p) => ({
  path: `/blog/${p.slug}`,
  kind: 'blog-post',
  label: p.title,
  priority: 0.7,
  changefreq: 'monthly',
}))

export const denialCodeRoutes: SiteRoute[] = denialCodes.map((d) => ({
  path: `${DENIAL_HUB_PATH}/${d.slug}`,
  kind: 'guide',
  label: `${d.code} Denial Code`,
  priority: 0.7,
  changefreq: 'monthly',
}))

export const remarkCodeRoutes: SiteRoute[] = remarkCodes.map((r) => ({
  path: `${REMARK_HUB_PATH}/${r.slug}`,
  kind: 'guide',
  label: `${r.code} Remark Code`,
  priority: 0.6,
  changefreq: 'monthly',
}))

export const modifierRoutes: SiteRoute[] = modifiers.map((m) => ({
  path: `${MODIFIER_HUB_PATH}/${m.slug}`,
  kind: 'guide',
  label: `Modifier ${m.code}`,
  priority: 0.6,
  changefreq: 'monthly',
}))

export const cptCodeRoutes: SiteRoute[] = cptGuides.map((g) => ({
  path: `${CPT_HUB_PATH}/${g.slug}`,
  kind: 'guide',
  label: g.code,
  priority: 0.6,
  changefreq: 'monthly',
}))

export const siteRoutes: SiteRoute[] = [
  { path: '/', kind: 'home', label: 'Home', serviceType: 'Medical billing services', priority: 1.0, changefreq: 'weekly' },
  { path: '/services', kind: 'hub', label: 'Services', priority: 0.9, changefreq: 'monthly' },
  ...landingRoutes,
  ...serviceRoutes,
  { path: SPECIALTY_HUB_PATH, kind: 'hub', label: 'Medical Billing Specialties', serviceType: 'Specialty medical billing', priority: 0.9, changefreq: 'monthly' },
  ...specialtyRoutes,
  { path: '/about-us', kind: 'page', label: 'About Us', priority: 0.7, changefreq: 'monthly' },
  { path: '/contact', kind: 'page', label: 'Contact', priority: 0.7, changefreq: 'monthly' },
  { path: '/blog', kind: 'blog-index', label: 'Blog', priority: 0.7, changefreq: 'weekly' },
  ...blogRoutes,
  { path: DENIAL_HUB_PATH, kind: 'hub', label: 'Denial Codes', priority: 0.8, changefreq: 'monthly' },
  ...denialCodeRoutes,
  { path: REMARK_HUB_PATH, kind: 'hub', label: 'Remark Codes', priority: 0.7, changefreq: 'monthly' },
  ...remarkCodeRoutes,
  { path: MODIFIER_HUB_PATH, kind: 'hub', label: 'Modifiers', priority: 0.7, changefreq: 'monthly' },
  ...modifierRoutes,
  { path: CPT_HUB_PATH, kind: 'hub', label: 'CPT Codes', priority: 0.7, changefreq: 'monthly' },
  ...cptCodeRoutes,
  { path: '/free-consultation', kind: 'conversion', label: 'Free Consultation', priority: 0.6, changefreq: 'yearly' },
  { path: '/book-appointment', kind: 'conversion', label: 'Book a Meeting', priority: 0.5, changefreq: 'yearly' },
  { path: '/sitemap', kind: 'page', label: 'Sitemap', priority: 0.3, changefreq: 'monthly' },
  { path: '/editorial-policy', kind: 'page', label: 'Editorial Policy', priority: 0.3, changefreq: 'yearly' },
  { path: '/privacy-policy', kind: 'legal', label: 'Privacy Policy', priority: 0.2, changefreq: 'yearly' },
  { path: '/terms-and-conditions', kind: 'legal', label: 'Terms and Conditions', priority: 0.2, changefreq: 'yearly' },
]

export { redirects } from './redirects'

export const findRoute = (path: string) => {
  const normalized = path !== '/' ? path.replace(/\/+$/, '') : path
  return siteRoutes.find((r) => r.path === normalized)
}

export const breadcrumbTrail = (path: string): { name: string; path: string }[] => {
  const route = findRoute(path)
  if (!route || route.kind === 'home') return []
  const trail = [{ name: 'Home', path: '/' }]
  if (route.kind === 'service') trail.push({ name: 'Services', path: '/services' })
  if (route.kind === 'location') trail.push({ name: 'Medical Billing Services', path: '/medical-billing-services' })
  if (route.kind === 'specialty') trail.push({ name: 'Medical Billing Specialties', path: SPECIALTY_HUB_PATH })
  if (route.kind === 'blog-post') trail.push({ name: 'Blog', path: '/blog' })
  if (route.kind === 'guide') {
    if (route.path.startsWith(`${REMARK_HUB_PATH}/`)) trail.push({ name: 'Remark Codes', path: REMARK_HUB_PATH })
    else if (route.path.startsWith(`${MODIFIER_HUB_PATH}/`)) trail.push({ name: 'Modifiers', path: MODIFIER_HUB_PATH })
    else if (route.path.startsWith(`${CPT_HUB_PATH}/`)) trail.push({ name: 'CPT Codes', path: CPT_HUB_PATH })
    else trail.push({ name: 'Denial Codes', path: DENIAL_HUB_PATH })
  }
  trail.push({ name: route.label, path: route.path })
  return trail
}
