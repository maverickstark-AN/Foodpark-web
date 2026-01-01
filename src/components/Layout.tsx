import type { ReactNode } from 'react'
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom'
import { useEffect } from 'react'
import { FaShieldAlt, FaEnvelope, FaPhone, FaHome, FaMapMarkerAlt} from 'react-icons/fa'
import { APP_CONFIG } from '../config'
import logoIcon from '../../assets/icon.png'
import textLogo from '../../assets/text-logo.png'

type LayoutProps = {
  children: ReactNode
}

export const Layout = ({ children }: LayoutProps) => {
  const location = useLocation()
  const navigate = useNavigate()

  const scrollToSection = (id: string) => {
    // Special handling for hero section - scroll to top
    if (id === 'hero') {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      })
      return
    }

    const el = document.getElementById(id)
    if (el) {
      // Account for sticky header (reduced height)
      const headerOffset = 70
      const elementPosition = el.getBoundingClientRect().top
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      })
    }
  }

  const handleScrollTo = (id: string) => {
    // If we're not on the home page, navigate there first
    if (location.pathname !== '/') {
      navigate(`/#${id}`)
      // Wait for navigation, then scroll
      setTimeout(() => {
        scrollToSection(id)
      }, 100)
      return
    }

    // If we're on the home page, scroll to the section
    scrollToSection(id)
  }

  // Handle hash navigation on page load or route change
  useEffect(() => {
    if (location.pathname === '/' && location.hash) {
      const id = location.hash.substring(1) // Remove the '#'
      setTimeout(() => {
        scrollToSection(id)
      }, 100)
    }
  }, [location])

  return (
    <div className="fp-app">
      <header className="fp-header">
        <div className="fp-header-inner">
          <Link to="/" className="fp-logo">
            <div className="fp-logo-icon fp-logo-icon-img">
              <img src={logoIcon} alt="Food Park icon" />
            </div>
            <div className="fp-logo-text">
              <img src={textLogo} alt="Food Park" className="fp-logo-text-img" />
            </div>
          </Link>

          <nav className="fp-nav">
            <button
              type="button"
              className="fp-nav-link"
              onClick={() => handleScrollTo('hero')}
            >
              <FaHome className="fp-nav-icon" />
              <span className="fp-nav-text">Home</span>
            </button>
            <button
              type="button"
              className="fp-nav-link"
              onClick={() => handleScrollTo('zones')}
            >
              <FaMapMarkerAlt className="fp-nav-icon" />
              <span className="fp-nav-text">Areas</span>
            </button>
            <button
              type="button"
              className="fp-nav-link"
              onClick={() => handleScrollTo('contact')}
            >
              <FaPhone className="fp-nav-icon" />
              <span className="fp-nav-text">Contact</span>
            </button>
            <a
              href={APP_CONFIG.playStoreUrl}
              target="_blank"
              rel="noreferrer"
              className="fp-nav-cta"
            >
              Download app
            </a>
          </nav>
        </div>
      </header>

      <main className="fp-main">{children}</main>

      <footer className="fp-footer">
        <div className="fp-footer-inner">
          {/* Column 1: Brand */}
          <div className="fp-footer-brand">
            <div className="fp-footer-logo-group">
              <div className="fp-footer-logo-icon">
                <img src={logoIcon} alt="Food Park icon" />
              </div>
              <img src={textLogo} alt="Food Park" className="fp-footer-logo-text" />
            </div>
            <p className="fp-footer-copyright">
              © {new Date().getFullYear()} Food Park
            </p>
          </div>

          {/* Column 2: Contact */}
          <div className="fp-footer-contact">
            <h3 className="fp-footer-column-title">Contact</h3>
            <a href={`mailto:${APP_CONFIG.supportEmail}`} className="fp-footer-link">
              <FaEnvelope />
              <span>{APP_CONFIG.supportEmail}</span>
            </a>
            <a href={`tel:${APP_CONFIG.contactPhone1.replace(/[^0-9+]/g, '')}`} className="fp-footer-link">
              <FaPhone />
              <span>{APP_CONFIG.contactPhone1}</span>
            </a>
            <a href={`tel:${APP_CONFIG.contactPhone2.replace(/[^0-9+]/g, '')}`} className="fp-footer-link">
              <FaPhone />
              <span>{APP_CONFIG.contactPhone2}</span>
            </a>
            
          </div>

          {/* Column 3: Legal */}
          <div className="fp-footer-legal">
            <h3 className="fp-footer-column-title">Legal</h3>
            
            <NavLink to="/privacy-policy" className="fp-footer-link">
              <FaShieldAlt />
              <span>Privacy Policy</span>
            </NavLink>
            <NavLink to="/disclaimer" className="fp-footer-link">
              <FaShieldAlt />
              <span>Terms & Conditions</span>
            </NavLink>
          </div>
          
        </div>
      </footer>
    </div>
  )
}


