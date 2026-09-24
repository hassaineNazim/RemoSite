import './CTA.css'

/* ─── Icons ─────────────────────────────────────────────── */
const AppleIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
    <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
  </svg>
)

const GooglePlayIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
    <path d="M3.18 23.76c.3.17.64.24.99.2l12.45-12.45L13.06 8l-9.88 15.76zM20.9 10.61l-2.96-1.67-3.33 3.33 3.33 3.34 2.99-1.69c.85-.48.85-1.83-.03-2.31zM2.01 1.28C1.97 1.43 1.94 1.6 1.94 1.79v20.42c0 .19.03.36.07.51l.07.07 11.44-11.44v-.28L2.08 1.21l-.07.07zM13.06 12.55l3.06-3.06-10.48-5.9 7.42 8.96z"/>
  </svg>
)

/* ─── Component ─────────────────────────────────────────── */
export default function CTA() {
  return (
    <section className="cta-section" id="cta">
      {/* Background light orbs */}
      <div className="cta-bg-orb cta-orb-1" />
      <div className="cta-bg-orb cta-orb-2" />

      <div className="container cta-inner">
        <div className="cta-badge">Disponible gratuitement</div>

        <h2>
          Prêt à transformer<br />votre alimentation ?
        </h2>
        <p>
          Rejoignez plus de 50 000 personnes qui améliorent leur santé grâce à Remo Scan.
          Téléchargement gratuit, sans engagement.
        </p>

        <div className="store-btns">
          <a href="#" className="store-btn">
            <AppleIcon />
            <div className="store-btn-text">
              <span>Disponible sur</span>
              <strong>App Store</strong>
            </div>
          </a>
          <a href="#" className="store-btn">
            <GooglePlayIcon />
            <div className="store-btn-text">
              <span>Disponible sur</span>
              <strong>Google Play</strong>
            </div>
          </a>
        </div>
      </div>
    </section>
  )
}
