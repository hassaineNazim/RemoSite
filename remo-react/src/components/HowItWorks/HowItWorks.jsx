import './HowItWorks.css'

/* ─── Data ─────────────────────────────────────────────── */
const FEATURES = [
  {
    num: '01',
    color: 'feat-green',
    title: 'Scan Instantané',
    desc: 'Pointez votre caméra vers le code-barres du produit et obtenez une analyse immédiate en moins de 3 secondes.',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
        <rect x="3" y="3" width="18" height="18" rx="3" stroke="white" strokeWidth="2"/>
        <path d="M9 9h6M9 12h6M9 15h4" stroke="white" strokeWidth="1.5" strokeLinecap="round"/>
        <circle cx="17" cy="17" r="4" fill="white"/>
        <path d="M17 15v2l1 1" stroke="#16A34A" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    num: '02',
    color: 'feat-emerald',
    title: 'Score de Santé',
    desc: 'Chaque produit reçoit une note de A à E basée sur ses nutriments, additifs, et niveau de transformation.',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
        <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" stroke="white" strokeWidth="2"/>
        <circle cx="12" cy="9" r="2.5" stroke="white" strokeWidth="1.5"/>
      </svg>
    ),
  },
  {
    num: '03',
    color: 'feat-teal',
    title: 'Meilleures Alternatives',
    desc: 'Remo Scan suggère automatiquement des produits similaires avec un meilleur profil nutritionnel.',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
        <path d="M4 6h16M4 10h16M4 14h12M4 18h8" stroke="white" strokeWidth="2" strokeLinecap="round"/>
        <circle cx="19" cy="16" r="3" fill="white"/>
        <path d="M18 16l.8.8 1.7-1.6" stroke="#0D9488" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
]

/* ─── Phone duo mockup ─────────────────────────────────── */
function PhoneDuo() {
  return (
    <div className="phone-duo">
      {/* Back phone */}
      <div className="phone-s phone-s-back">
        <div className="ps-screen">
          <div className="ps-header">
            <div className="ps-dot" />
            <div className="ps-bar short" />
          </div>
          <div className="ps-scan-area">
            <div className="ps-scan-line" />
          </div>
          <div className="ps-result mini">
            <div className="ps-score">B+</div>
            <div className="ps-bars-mini">
              {[55, 80, 40, 65].map((h, i) => (
                <div key={i} style={{ height: `${h}%` }} />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Front phone */}
      <div className="phone-s phone-s-front">
        <div className="ps-notch" />
        <div className="ps-screen">
          <div className="ps-header">
            <div className="ps-dot active" />
            <div className="ps-bar" />
          </div>
          <div className="ps-scan-area">
            <div className="ps-corners">
              <span /><span /><span /><span />
            </div>
            <div className="ps-scan-line" />
          </div>
          <div className="ps-result">
            <div className="ps-score-badge">A</div>
            <div className="ps-product-info">
              <div className="ps-product-name" />
              <div className="ps-product-sub" />
            </div>
          </div>
          <div className="ps-bars-mini full">
            {[60, 85, 45, 70, 90].map((h, i) => (
              <div key={i} style={{ height: `${h}%` }} />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

/* ─── Component ─────────────────────────────────────────── */
export default function HowItWorks() {
  return (
    <section className="how" id="how">
      <div className="container">
        <div className="section-label">Fonctionnement</div>
        <h2>Analysez vos produits<br />en 3 secondes</h2>
        <p className="section-sub">
          Un simple scan suffit pour obtenir une analyse nutritionnelle complète
          et des recommandations personnalisées.
        </p>

        <div className="how-grid">
          {/* Phone visual */}
          <div className="how-phones">
            <PhoneDuo />
          </div>

          {/* Feature steps */}
          <div className="how-features">
            {FEATURES.map(({ num, color, title, desc, icon }) => (
              <div className="feature-item reveal" key={num}>
                <div className="feat-num">{num}</div>
                <div className={`feat-icon ${color}`}>{icon}</div>
                <div className="feat-body">
                  <h3>{title}</h3>
                  <p>{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
