import { useLocation } from 'react-router-dom'
import LandingPage from './LandingPage'
import NotFound from './NotFound'
import { landingPages } from '../data/landingPages'

/** Resolves the landing page data for the current path (keeps landing data out of the main bundle). */
const LandingRoute: React.FC = () => {
  const { pathname } = useLocation()
  const clean = pathname.length > 1 ? pathname.replace(/\/$/, '') : pathname
  const page = landingPages.find((p) => p.path === clean)
  return page ? <LandingPage key={page.path} page={page} /> : <NotFound />
}

export default LandingRoute
