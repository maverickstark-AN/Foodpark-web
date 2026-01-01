import { useEffect } from 'react'
import { APP_CONFIG } from '../config'
import { FaTruck, FaRupeeSign, FaMobileAlt, FaClock, FaMapMarkerAlt, FaEnvelope, FaPhone, FaInstagram, FaFacebookSquare } from 'react-icons/fa'
import { ContactForm } from '../components/ContactForm'
import googlePlayBadge from '../../assets/GetItOnGooglePlay_Badge_Web_color_English.png'
import appScreenshot from '../../assets/app-screenshot.png'
import logoIcon from '../../assets/icon.png'
import textLogo from '../../assets/text-logo.png'

export const HomePage = () => {
  useEffect(() => {
    // Add scroll animation observer
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('fp-animate-visible')
        }
      })
    }, observerOptions)

    // Observe all animate elements
    const animateElements = document.querySelectorAll('.fp-card-animate, .fp-animate-item, .fp-section-header, .fp-highlight-card')
    animateElements.forEach(el => observer.observe(el))

    return () => {
      animateElements.forEach(el => observer.unobserve(el))
    }
  }, [])

  return (
    <div className="fp-home">
      {/* SECTION 1: INTRO / HERO */}
      <section id="hero" className="fp-hero fp-hero-simple" aria-labelledby="hero-title">
        <div className="fp-hero-parallax-layer fp-hero-glow" />
        <div className="fp-hero-inner fp-hero-simple-inner">
          <div className="fp-hero-content">
            <div className="fp-hero-text">
              <h1 id="hero-title" className="fp-hero-title">
                Food Park, A hyper-local food delivery service.
              </h1>
              <p className="fp-hero-intro">
              Food Park is a hyper-local food delivery app designed to make food ordering online easy.
              Browse a wide variety of dishes including Assamese dishes and enjoy fresh, delicious meals delivered to your doorstep.
              </p>
              <a
                href={APP_CONFIG.playStoreUrl}
                target="_blank"
                rel="noreferrer"
                className="fp-play-badge-link"
              >
                <img
                  src={googlePlayBadge}
                  alt="Get it on Google Play"
                  className="fp-play-badge"
                />
              </a>
            </div>
            <div className="fp-hero-phone">
              <div className="fp-phone-frame">
                <div className="fp-phone-screen">
                  <img src={appScreenshot} alt="Food Park app" className="fp-app-screenshot" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: EXPERIENCE / FLOW */}
      <section id="features" className="fp-section fp-section-parallax">
        <div className="fp-section-header">
          <p className="fp-kicker">Made for local cravings</p>
          <h2 className="fp-section-title">A hyper-local food app built for your neighborhood.</h2>
          <p className="fp-section-subtitle">
          Food Park app is developed and desgined specially for your area - clean, simple, and distraction-free.
          Just fresh, comforting food delivered fast, right when you want it.
          </p>
        </div>

        <div className="fp-grid fp-grid-compact">
          <article className="fp-card fp-card-minimal fp-card-animate">
            <div className="fp-card-icon fp-card-icon-orange">
              <FaTruck />
            </div>
            <h3 className="fp-card-title">Hyperlocal Delivery</h3>
            <p className="fp-card-body">
            Food Park delivers within your neighborhood, focusing on nearby areas we can serve best.
            Faster delivery, fresher food, and support for local tastes.
            </p>
          </article>

          <article className="fp-card fp-card-minimal fp-card-animate">
            <div className="fp-card-icon fp-card-icon-orange">
              <FaRupeeSign />
            </div>
            <h3 className="fp-card-title">Fair delivery charges</h3>
            <p className="fp-card-body">
            No inflated fees or hidden costs. You pay a fair delivery charge, no surprises.
            </p>
          </article>

          <article className="fp-card fp-card-minimal fp-card-animate">
            <div className="fp-card-icon fp-card-icon-orange">
              <FaMobileAlt />
            </div>
            <h3 className="fp-card-title">Simple ordering</h3>
            <p className="fp-card-body">
            A clean, simple app built for quick ordering.
            Find your food, place your order, and you're done in a few taps.
            </p>
          </article>
        </div>
      </section>

      {/* SECTION 3: CTA / ZONES */}
      <section id="zones" className="fp-section fp-section-cta fp-section-parallax-soft">
        <div className="fp-section-cta-inner">
          <div>
            <p className="fp-kicker">Serving in your neighborhood, spreading happiness!!!</p>
            <h2 className="fp-section-title">Food Park, made for the corners you actually know.</h2>
            <p className="fp-section-subtitle">
            From local bites to all-time favorites, we bring the food you crave to your doorstep.
            </p>

            <div className="fp-cities">
              <span className="fp-city-pill fp-animate-item">
                <FaMapMarkerAlt className="fp-city-icon" />
                Baihata
              </span>
              <span className="fp-city-pill fp-animate-item">
                <FaMapMarkerAlt className="fp-city-icon" />
                Kamalpur
              </span>

              <span className="fp-city-pill fp-animate-item">
                <FaMapMarkerAlt className="fp-city-icon" />
                Kendukona
              </span>
              <span className="fp-city-pill fp-animate-item">
                <FaMapMarkerAlt className="fp-city-icon" />
                Soneswar
              </span>
              <span className="fp-city-pill fp-animate-item">
                <FaMapMarkerAlt className="fp-city-icon" />
                Dagaon
              </span>
              <span className="fp-city-pill fp-animate-item">
                <FaMapMarkerAlt className="fp-city-icon" />
                Madhukuchi
              </span>
              <span className="fp-city-pill fp-animate-item">
                <FaMapMarkerAlt className="fp-city-icon" />
                Puthimari
              </span>
              <span className="fp-city-pill fp-animate-item">
                <FaMapMarkerAlt className="fp-city-icon" />
                Moranjana
              </span>
              <span className="fp-city-pill fp-animate-item">
                <FaMapMarkerAlt className="fp-city-icon" />
                Rangia(Expanding soon!)
              </span>
            </div>
          </div>

          <div className="fp-highlight-card fp-highlight-card-soft">
            <div className="fp-highlight-header">
              <span className="fp-highlight-dot" />
              <span className="fp-highlight-dot fp-highlight-dot-amber" />
              <span className="fp-highlight-dot fp-highlight-dot-soft" />
            </div>
            <div className="fp-highlight-body">
              <p className="fp-highlight-label">Download & Grab it now</p>
              <p className="fp-highlight-main">Your next meal is closer than you think.</p>
              <p className="fp-highlight-sub">
                Install Food Park, enter delivery details, order your favorite dish and let us handle the rest.
              </p>

              <a
                href={APP_CONFIG.playStoreUrl}
                target="_blank"
                rel="noreferrer"
                className="fp-btn fp-btn-primary fp-btn-lg fp-highlight-btn"
              >
                Get the app on Play Store
              </a>
            </div>
          </div>
        </div>
        <p className="fp-disclaimer fp-animate-item">
          <FaClock className="fp-disclaimer-icon" />
          * We deliver from 9:00 AM to 10:00 PM. 
        </p>
      </section>

      {/* SECTION 3.5: SOCIAL MEDIA PROMO */}
      <section className="fp-section">
        <div className="fp-social-banner fp-animate-item">
          <div className="fp-social-text">
            <span className="fp-social-kicker">Stay updated</span>
            <p className="fp-social-message">
              Follow Food Park on social media for the latest offers, deals, and exclusive coupons.
            </p>
          </div>
          <div className="fp-social-icons">
            <a
              href={APP_CONFIG.instagramUrl || '#'}
              target="_blank"
              rel="noreferrer"
              className="fp-social-icon-btn fp-social-icon-instagram"
              aria-label="Follow Food Park on Instagram"
            >
              <FaInstagram />
            </a>
            <a
              href={APP_CONFIG.facebookUrl || '#'}
              target="_blank"
              rel="noreferrer"
              className="fp-social-icon-btn fp-social-icon-facebook"
              aria-label="Follow Food Park on Facebook"
            >
              <FaFacebookSquare />
            </a>
          </div>
        </div>
      </section>

      {/* SECTION 4: CONTACT */}
      <section id="contact" className="fp-section fp-section-contact">
        <div className="fp-contact-container">
          <div className="fp-contact-about">
            <div className="fp-contact-logo-group">
              <div className="fp-contact-logo-icon">
                <img src={logoIcon} alt="Food Park icon" />
              </div>
              <img src={textLogo} alt="Food Park" className="fp-contact-logo-text" />
            </div>
            <p className="fp-contact-about-text">
            At Food Park, we believe great food brings people together and it should be fast, fresh, and hassle free.
We are a hyper-local food delivery app that connects you with the dishes you love right in your neighborhood.

No clutter, no distractions, just the meals that make your day better. From local favorites to comfort classics, we deliver happiness in every bite straight to your doorstep.

Food Park, made for your cravings, made for your area. For Coupons and offers Install the App and Follow us on Social Media. 
            </p>
          </div>

          <div className="fp-contact-info">
            <h2 className="fp-contact-title">Get in Touch</h2>
            <div className="fp-contact-details">
              <div className="fp-contact-item">
                <FaEnvelope className="fp-contact-item-icon" />
                <div className="fp-contact-item-content">
                  <span className="fp-contact-label">Support Email:</span>
                  <a href={`mailto:${APP_CONFIG.supportEmail}`} className="fp-contact-value">
                    {APP_CONFIG.supportEmail}
                  </a>
                </div>
              </div>
              <div className="fp-contact-item">
                <FaPhone className="fp-contact-item-icon" />
                <div className="fp-contact-item-content">
                  <span className="fp-contact-label">Contact Number 1:</span>
                  <a href={`tel:${APP_CONFIG.contactPhone1.replace(/[^0-9+]/g, '')}`} className="fp-contact-value">
                    {APP_CONFIG.contactPhone1}
                  </a>
                </div>
              </div>
              <div className="fp-contact-item">
                <FaPhone className="fp-contact-item-icon" />
                <div className="fp-contact-item-content">
                  <span className="fp-contact-label">Contact Number 2:</span>
                  <a href={`tel:${APP_CONFIG.contactPhone2.replace(/[^0-9+]/g, '')}`} className="fp-contact-value">
                    {APP_CONFIG.contactPhone2}
                  </a>
                </div>
              </div>
            </div>

            <div className="fp-contact-form-wrapper">
              <ContactForm />
            </div>

            <div className="fp-contact-legal">
              <p className="fp-contact-legal-text">
                For support, grievances, or legal inquiries, please call us at{' '}
                <a href={`tel:${APP_CONFIG.contactPhone1.replace(/[^0-9+]/g, '')}`} className="fp-contact-link">
                  {APP_CONFIG.contactPhone1}
                </a>{' '}
                or email us at{' '}
                <a href={`mailto:${APP_CONFIG.supportEmail}`} className="fp-contact-link">
                  {APP_CONFIG.supportEmail}
                </a>
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
