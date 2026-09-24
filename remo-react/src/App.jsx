import { useState, useEffect } from 'react'
import './App.css'
import { useScrollReveal } from './hooks/useScrollReveal'
import logo from './assets/redesign/logo-remo.png'
import heroPhones from './assets/redesign/hero-phones-transparent.png'
import phoneFoodMockup from './assets/redesign/phone-food-mockup.png'
import phoneReportMockup from './assets/redesign/phone-report-mockup.png'
import ramyImg from './assets/redesign/ramy-orange.jpg'
import excellenceImg from './assets/redesign/rouiba-excellence.jpg'
import danetteImg from './assets/redesign/danette-chocolat.jpg'
import natureImg from './assets/redesign/yaourt-nature.png'
import SupportPage from './pages/SupportPage'
import PrivacyPage from './pages/PrivacyPage'
import TermsPage from './pages/TermsPage'
import { useLanguage } from './i18n/LanguageContext'
import { LanguageSwitcher } from './i18n/LanguageSwitcher'

function getRoute() {
  const hash = window.location.hash
  if (hash.startsWith('#/')) {
    const sub = hash.slice(1).replace(/\/$/, '')
    if (sub === '/support' || sub === '/privacy' || sub === '/terms') return sub
  }
  const path = window.location.pathname.replace(/\/$/, '') || '/'
  if (path === '/support' || path === '/privacy' || path === '/terms') {
    return path
  }
  return '/'
}

const ArrowRight = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
)

const AppleIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
  </svg>
)

const PlayStoreIcon = () => (
  <svg width="24" height="24" viewBox="0 0 512 512" fill="none" aria-hidden="true">
    <path fill="#4285F4" d="M47.7 27.6c-4.4 4.8-7 12-7 21v414.8c0 9 2.6 16.2 7 21l3.5 3.5 232.3-232.3v-5.6L51.2 24.1l-3.5 3.5z"/>
    <path fill="#FBBC04" d="M362.5 321.3l-79-79v-5.6l79-79 1.8 1 93.3 53.1c26.7 15.2 26.7 40 0 55.2l-95.1 54.3z"/>
    <path fill="#EA4335" d="M283.5 242.3L47.7 484.4c8.8 9.3 23.3 10.4 39.5 1.3l235.3-134-39-109.4z"/>
    <path fill="#34A853" d="M283.5 242.3l39-109.4L87.2 26.3c-16.2-9.2-30.7-8.1-39.5 1.3l235.8 214.7z"/>
  </svg>
)

const MenuIcon = ({ open }) => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    {open ? <path d="M6 6l12 12M18 6 6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
  </svg>
)





function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [route, setRoute] = useState(getRoute)
  const { t, isRTL } = useLanguage()
  useScrollReveal()

  useEffect(() => {
    const handlePopState = () => setRoute(getRoute())
    window.addEventListener('popstate', handlePopState)
    window.addEventListener('hashchange', handlePopState)
    return () => {
      window.removeEventListener('popstate', handlePopState)
      window.removeEventListener('hashchange', handlePopState)
    }
  }, [])

  const navigate = (to) => {
    if (to.startsWith('/')) {
      window.history.pushState({}, '', to)
      setRoute(to)
      window.scrollTo(0, 0)
    } else if (to.startsWith('#')) {
      if (route !== '/') {
        window.history.pushState({}, '', '/' + to)
        setRoute('/')
      }
    }
  }

  const closeMenu = () => setMenuOpen(false)

  if (route === '/support') {
    return <SupportPage navigate={navigate} />
  }
  if (route === '/privacy') {
    return <PrivacyPage navigate={navigate} />
  }
  if (route === '/terms') {
    return <TermsPage navigate={navigate} />
  }

  return (
    <div className="site-shell">
      <header className="navbar">
        <div className="container nav-inner">
          <a className="brand" href="#top" onClick={closeMenu} aria-label="Remo Scan">
            <img src={logo} alt="Remo Scan Logo" /><span>Remo Scan</span>
          </a>
          <div className="nav-lang-switcher-mobile">
            <LanguageSwitcher className="nav-lang-switcher" />
          </div>
          <button
            className="menu-toggle"
            type="button"
            aria-label={menuOpen ? t.nav.menuClose : t.nav.menuOpen}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((value) => !value)}
          >
            <MenuIcon open={menuOpen} />
          </button>
          <nav className={`nav-links ${menuOpen ? 'open' : ''}`} aria-label="Navigation principale">
            <a href="#independance" onClick={closeMenu}>{t.nav.independence}</a>
            <a href="#alimentaire" onClick={closeMenu}>{t.nav.food}</a>
            <a href="#cosmetique" onClick={closeMenu}>{t.nav.cosmetics}</a>
            <a
              href="/support"
              onClick={(e) => {
                e.preventDefault()
                closeMenu()
                navigate('/support')
              }}
            >
              {t.nav.support}
            </a>
            <LanguageSwitcher className="nav-lang-switcher desktop-lang-switcher" />
            <a className="nav-cta" href="#telecharger" onClick={closeMenu}>{t.nav.download}</a>
          </nav>
        </div>
      </header>

      <main>
        <section className="hero" id="top">
          <div className="hero-orb hero-orb-1" aria-hidden="true" />
          <div className="hero-orb hero-orb-2" aria-hidden="true" />
          <div className="hero-orb hero-orb-3" aria-hidden="true" />
          <div className="hero-orb hero-orb-4" aria-hidden="true" />
          <div className="hero-orb hero-orb-5" aria-hidden="true" />
          <div className="container hero-grid">
            <div className="hero-copy reveal">
              <h1>{t.hero.titleLine1}<br /><em>{t.hero.titleLine2}</em></h1>
              <p className="hero-lead">{t.hero.lead}</p>
              <div className="hero-actions">
                <a className="button button-primary" href="#telecharger">
                  <AppleIcon />
                  <span>{t.hero.ctaDownload}</span>
                </a>
                <div className="hero-playstore-wrap">
                  <span className="ribbon-red-banner">{t.hero.comingSoon}</span>
                  <div className="button button-playstore-hero" aria-disabled="true" title={`${t.hero.ctaPlayStore} — ${t.hero.comingSoon}`}>
                    <PlayStoreIcon />
                    <span>{t.hero.ctaPlayStore}</span>
                  </div>
                </div>
              </div>
              <div className="hero-stats" aria-label="Chiffres clés">
                <div><strong>{t.hero.stat1Number}</strong><span>{t.hero.stat1Label}</span></div>
                <div><strong>{t.hero.stat2Number}</strong><span>{t.hero.stat2Label}</span></div>
                <div><strong>{t.hero.stat3Number}</strong><span>{t.hero.stat3Label}</span></div>
              </div>
            </div>
            <div className="hero-phones reveal" aria-label="Aperçus de l’application Remo Scan">
              <img
                src={heroPhones}
                alt="Aperçu de l’application Remo Scan sur iPhone"
                className="hero-render-img"
              />
              <span className="floating-note note-score"><b>74</b><small>{t.hero.noteScoreTitle}</small></span>
              <span className="floating-note note-fast"><b>{isRTL ? '2 ثا' : '2 sec.'}</b><small>{t.hero.noteFastTitle}</small></span>
            </div>
          </div>
        </section>

        <div className="ticker" aria-hidden="true">
          <div className="ticker-track">
            {[0, 1].map((copy) => (
              <div className="ticker-set" key={copy}>
                {t.ticker.map((item, idx) => (
                  <span key={idx}>
                    {item} <i>✦</i>{' '}
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>

        <section className="section independence" id="independance">
          <div className="container">
            <div className="section-heading reveal">
              <span className="eyebrow">{t.independence.eyebrow}</span>
              <h2>{t.independence.titleMain} <em>{t.independence.titleEm}</em></h2>
              <p>{t.independence.lead}</p>
            </div>
            <div className="principles">
              {t.independence.principles.map((item) => (
                <article className="principle-card reveal" key={item.number}>
                  <span className="card-number">{item.number}</span>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section food" id="alimentaire">
          <div className="container feature-grid">
            <div className="feature-copy reveal">
              <span className="eyebrow">{t.food.eyebrow}</span>
              <h2>{t.food.titleMain} <em>{t.food.titleEm}</em></h2>
              <p>{t.food.lead}</p>
              <ul className="feature-list">
                {t.food.features.map((feat, i) => (
                  <li key={i}><span>{`0${i + 1}`}</span> {feat}</li>
                ))}
              </ul>
            </div>
            <div className="food-visual reveal" aria-label="Fiche produit Soummam Fort dans Remo Scan">
              <img
                src={phoneFoodMockup}
                alt="Fiche produit Soummam Fort sur iPhone dans Remo Scan"
                className="food-render-img"
              />
              <div className="score-card">
                <div className="product-head">
                  <span className="grade grade-b">B</span>
                  <div>
                    <h3>{t.food.productName}</h3>
                    <p>{t.food.productScore}</p>
                  </div>
                </div>
                <div className="signal-list">
                  <span><i className="signal green" />{t.food.signalAdditives}</span>
                  <span><i className="signal green" />{t.food.signalFat}</span>
                  <span><i className="signal green" />{t.food.signalCalories}</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="section cosmetics" id="cosmetique">
          <div className="container feature-grid reverse">
            <div className="cosmetic-card reveal">
              <div className="product-head">
                <span className="grade grade-c">C</span>
                <div>
                  <h3>{t.cosmetics.productName}</h3>
                  <p>{t.cosmetics.productScore}</p>
                </div>
              </div>
              <div className="risk-list">
                {t.cosmetics.risks.map(([label, number, color]) => (
                  <div key={label}>
                    <i className={`signal ${color}`} />
                    <span>{label}</span>
                    <b>{number}</b>
                  </div>
                ))}
              </div>
            </div>
            <div className="feature-copy light reveal">
              <span className="eyebrow yellow">{t.cosmetics.eyebrow}</span>
              <h2>{t.cosmetics.titleMain} <em>{t.cosmetics.titleEm}</em></h2>
              <p>{t.cosmetics.lead}</p>
            </div>
          </div>
        </section>

        <section className="section alternatives">
          <div className="container">
            <div className="section-heading reveal">
              <span className="eyebrow">{t.alternatives.eyebrow}</span>
              <h2>{t.alternatives.titleMain} <em>{t.alternatives.titleEm}</em></h2>
              <p>{t.alternatives.lead}</p>
            </div>
            <div className="swap-grid">
              <SwapCard
                from={t.alternatives.item1From}
                fromScore={t.alternatives.item1FromScore}
                fromImg={ramyImg}
                to={t.alternatives.item1To}
                toScore={t.alternatives.item1ToScore}
                toImg={excellenceImg}
                badLabel={t.alternatives.badLabel}
                goodLabel={t.alternatives.goodLabel}
              />
              <SwapCard
                from={t.alternatives.item2From}
                fromScore={t.alternatives.item2FromScore}
                fromImg={danetteImg}
                to={t.alternatives.item2To}
                toScore={t.alternatives.item2ToScore}
                toImg={natureImg}
                badLabel={t.alternatives.badLabel}
                goodLabel={t.alternatives.goodLabel}
              />
            </div>
          </div>
        </section>

        <section className="section progress">
          <div className="container feature-grid">
            <div className="feature-copy reveal">
              <span className="eyebrow">{t.progress.eyebrow}</span>
              <h2>{t.progress.titleMain} <em>{t.progress.titleEm}</em></h2>
              <p>{t.progress.lead}</p>
              <div className="metric-row">
                <div><strong>{t.progress.metric1Number}</strong><span>{t.progress.metric1Label}</span></div>
                <div><strong>{t.progress.metric2Number}</strong><span>{t.progress.metric2Label}</span></div>
                <div><strong>{t.progress.metric3Number}</strong><span>{t.progress.metric3Label}</span></div>
              </div>
            </div>
            <div className="report-visual reveal" aria-label="Aperçu de l’application Remo Scan — Votre Bilan">
              <img
                src={phoneReportMockup}
                alt="Aperçu de Votre Bilan sur iPhone dans Remo Scan"
                className="report-render-img"
              />
            </div>
          </div>
        </section>

        <section className="beta" id="telecharger">
          <div className="container">
            <div className="beta-card reveal">
              <div className="beta-copy">
                <span className="eyebrow dark-ink">{t.download.eyebrow}</span>
                <h2>
                  <span className="beta-title-main">{t.download.titleMain}</span>
                  <span className="beta-title-sub">{t.download.titleSub}</span>
                </h2>
                <p>{t.download.lead}</p>
                <div className="beta-actions">
                  <a href="#telecharger" className="store-btn-card" aria-label={t.download.storeTitle}>
                    <AppleIcon />
                    <div className="store-btn-card-text">
                      <small>{t.download.storeSubtitle}</small>
                      <strong>{t.download.storeTitle}</strong>
                    </div>
                  </a>

                  <div className="store-btn-card store-btn-playstore" aria-label={`${t.download.playStoreTitle} — ${t.download.comingSoon}`}>
                    <span className="ribbon-red-banner">{t.download.comingSoon}</span>
                    <PlayStoreIcon />
                    <div className="store-btn-card-text">
                      <small>{t.download.playStoreSubtitle}</small>
                      <strong>{t.download.playStoreTitle}</strong>
                    </div>
                  </div>
                </div>
              </div>
              <div className="beta-logo-wrap"><img src={logo} alt="Logo Remo Scan" /></div>
            </div>
          </div>
        </section>

        <section className="section home-support" id="support">
          <div className="container">
            <div className="section-heading reveal">
              <span className="eyebrow yellow">{t.support.eyebrow}</span>
              <h2>{t.support.titleMain} <em>{t.support.titleEm}</em></h2>
              <p>{t.support.lead}</p>
            </div>

            <div className="home-support-grid">
              <div className="home-contact-box reveal">
                <h3>{t.support.contactTitle}</h3>
                <p>{t.support.contactText}</p>
                <a href="mailto:remoscansupport@gmail.com" className="home-contact-email">remoscansupport@gmail.com</a>
                <p className="home-contact-sub">{t.support.contactSub}</p>
                <div className="home-support-actions">
                  <a
                    href="/support"
                    className="button button-ghost"
                    onClick={(e) => {
                      e.preventDefault()
                      navigate('/support')
                    }}
                  >
                    {t.support.viewHelpCenter} <ArrowRight />
                  </a>
                </div>
              </div>

              <div className="home-faq-box reveal">
                <h3>{t.support.faqTitle}</h3>
                <div className="home-faq-list">
                  {t.support.faqList.map((item, idx) => (
                    <details className="home-faq-item" key={idx}>
                      <summary>{item.q}</summary>
                      <p>{item.a}</p>
                    </details>
                  ))}
                </div>
              </div>
            </div>

            <div className="home-support-links reveal">
              <a
                href="/privacy"
                onClick={(e) => {
                  e.preventDefault()
                  navigate('/privacy')
                }}
              >
                {t.support.privacyLink}
              </a>
              <span>·</span>
              <a
                href="/terms"
                onClick={(e) => {
                  e.preventDefault()
                  navigate('/terms')
                }}
              >
                {t.support.termsLink}
              </a>
              <span>·</span>
              <span className="app-version-badge">{t.support.appVersion}</span>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer" id="contact">
        <div className="container footer-grid">
          <div className="footer-brand">
            <a className="brand" href="#top">
              <img src={logo} alt="Remo Scan Logo" /><span>Remo Scan</span>
            </a>
            <p>{t.footer.brandDesc}</p>
            <span className="made-in">{t.footer.madeIn}</span>
          </div>
          <FooterLinks
            title={t.footer.projectTitle}
            links={[
              [t.nav.independence, '#independance'],
              [t.nav.food, '#alimentaire'],
              [t.nav.cosmetics, '#cosmetique']
            ]}
            onNavigate={navigate}
          />
          <FooterLinks
            title={t.footer.supportTitle}
            links={[
              [t.support.titleMain + ' ' + t.support.titleEm, '/support'],
              [t.footer.faq, '/support'],
              [t.footer.contactEmail, 'mailto:remoscansupport@gmail.com']
            ]}
            onNavigate={navigate}
          />
          <FooterLinks
            title={t.footer.legalTitle}
            links={[
              [t.support.privacyLink, '/privacy'],
              [t.support.termsLink, '/terms'],
              [t.footer.accountDeletion, '/support']
            ]}
            onNavigate={navigate}
          />
        </div>
        <div className="container footer-bottom">
          <span>{t.footer.rightsReserved}</span>
          <LanguageSwitcher className="footer-lang-switcher" />
        </div>
      </footer>
    </div>
  )
}

function SwapCard({ from, fromScore, to, toScore, fromImg = null, toImg = null, badLabel = 'Mauvais', goodLabel = 'Excellent' }) {
  return (
    <article className="swap-card reveal">
      <div className="swap-product">
        <span className="product-placeholder bad">
          {fromImg ? <img src={fromImg} alt={from} /> : 'D'}
        </span>
        <h3>{from}</h3>
        <p><i className="dot red" />{badLabel} · {fromScore}</p>
      </div>
      <span className="swap-arrow"><ArrowRight /></span>
      <div className="swap-product">
        <span className="product-placeholder good">
          {toImg ? <img src={toImg} alt={to} /> : 'A'}
        </span>
        <h3>{to}</h3>
        <p><i className="dot green" />{goodLabel} · {toScore}</p>
      </div>
    </article>
  )
}

function FooterLinks({ title, links, onNavigate }) {
  return (
    <div className="footer-links">
      <h3>{title}</h3>
      {links.map(([label, href]) => {
        const isInternal = href.startsWith('/')
        return isInternal ? (
          <a
            href={href}
            key={label}
            onClick={(e) => {
              e.preventDefault()
              if (onNavigate) onNavigate(href)
            }}
          >
            {label}
          </a>
        ) : (
          <a href={href} key={label}>{label}</a>
        )
      })}
    </div>
  )
}

export default App
