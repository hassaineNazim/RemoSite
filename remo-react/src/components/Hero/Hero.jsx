import './Hero.css'

/* ─── SVG sub-components ───────────────────────────────── */
const DownloadIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
    <path d="M12 16l-4-4h3V4h2v8h3l-4 4z" fill="white"/>
    <path d="M20 18H4v2h16v-2z" fill="white"/>
  </svg>
)

const CheckBadge = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
    <circle cx="12" cy="12" r="10" stroke="#16A34A" strokeWidth="2"/>
    <path d="M9 12l2 2 4-4" stroke="#16A34A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
)

const StarIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" fill="#F59E0B"/>
  </svg>
)

const TrendIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
    <path d="M20 7l-8 8-4-4-4 4" stroke="#16A34A" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
)

/* ─── Phone mockup ─────────────────────────────────────── */
function PhoneMockup() {
  return (
    <div className="hero-phone">
      <div className="hero-phone-notch" />
      <div className="hero-phone-screen">
        {/* App header */}
        <div className="app-header">
          <span className="app-title">Analyse</span>
          <div className="app-avatar" />
        </div>

        {/* Scan zone */}
        <div className="scan-zone">
          <div className="scan-corner tl" />
          <div className="scan-corner tr" />
          <div className="scan-corner bl" />
          <div className="scan-corner br" />
          <div className="scan-laser" />
          <div className="scan-product-visual">
            <svg width="40" height="52" viewBox="0 0 40 52" fill="none">
              <rect x="2" y="2" width="36" height="48" rx="4" fill="#E5E7EB"/>
              <rect x="8" y="8" width="24" height="10" rx="2" fill="#9CA3AF"/>
              <rect x="8" y="24" width="18" height="2" rx="1" fill="#D1D5DB"/>
              <rect x="8" y="29" width="22" height="2" rx="1" fill="#D1D5DB"/>
              <rect x="8" y="34" width="14" height="2" rx="1" fill="#D1D5DB"/>
            </svg>
          </div>
        </div>

        {/* Result card */}
        <div className="result-card">
          <div className="result-score-ring">
            <svg width="52" height="52" viewBox="0 0 52 52">
              <circle cx="26" cy="26" r="22" fill="none" stroke="#E5E7EB" strokeWidth="4"/>
              <circle cx="26" cy="26" r="22" fill="none" stroke="#16A34A" strokeWidth="4"
                strokeDasharray="110 138" strokeDashoffset="34" strokeLinecap="round"
                transform="rotate(-90 26 26)"/>
              <text x="26" y="31" textAnchor="middle" fontSize="13" fontWeight="800" fill="#16A34A" fontFamily="sans-serif">A</text>
            </svg>
          </div>
          <div className="result-info">
            <div className="result-name">Granola Bio</div>
            <div className="result-sub">Excellent choix nutritionnel</div>
            <div className="result-tags">
              <span className="tag tag-green">Sans additifs</span>
              <span className="tag tag-blue">Riche en fibres</span>
            </div>
          </div>
        </div>

        {/* Nutrient bars */}
        <div className="nutri-bars">
          {[
            { label: 'Protéines', width: '72%',  color: '#16A34A', value: '7.2g' },
            { label: 'Glucides',  width: '55%',  color: '#F59E0B', value: '28g'  },
            { label: 'Fibres',    width: '88%',  color: '#16A34A', value: '4.4g' },
          ].map(({ label, width, color, value }) => (
            <div className="nutri-row" key={label}>
              <span>{label}</span>
              <div className="nutri-bar">
                <div className="nutri-fill" style={{ width, background: color }} />
              </div>
              <span className="nutri-val">{value}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

/* ─── Hero component ───────────────────────────────────── */
export default function Hero() {
  const stats = [
    { value: '50k+', label: 'Utilisateurs actifs' },
    { value: '4.8',  label: 'Note moyenne'        },
    { value: '2M+',  label: 'Produits scannés'    },
  ]

  return (
    <section className="hero" id="hero">
      <div className="hero-bg-shape" />

      {/* Left: text content */}
      <div className="hero-content reveal">
        <div className="badge">
          <CheckBadge /> Nutrition intelligente
        </div>

        <h1>
          Mangez mieux<br />avec <em>Remo Scan</em>
        </h1>

        <p className="hero-sub">
          Scannez vos aliments, obtenez leur score nutritionnel et découvrez
          des alternatives plus saines — en quelques secondes.
        </p>

        <div className="hero-btns">
          <a href="#cta" className="btn-primary">
            <DownloadIcon /> Télécharger l'app
          </a>
          <a href="#how" className="btn-ghost">Voir comment ça marche</a>
        </div>

        {/* Stats bar */}
        <div className="hero-stats reveal">
          {stats.map((stat, i) => (
            <div key={stat.label} style={{ display: 'contents' }}>
              {i > 0 && <div className="stat-divider" />}
              <div className="stat">
                <strong>{stat.value}</strong>
                <span>{stat.label}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Right: phone visual */}
      <div className="hero-visual">
        <PhoneMockup />

        {/* Floating cards */}
        <div className="float-card float-card-1 reveal">
          <StarIcon />
          <div>
            <strong>4.8 / 5</strong>
            <span>App Store</span>
          </div>
        </div>

        <div className="float-card float-card-2 reveal">
          <div className="fc-dot" />
          <div>
            <strong>+12 scans</strong>
            <span>aujourd'hui</span>
          </div>
        </div>

        <div className="float-card float-card-3 reveal">
          <TrendIcon />
          <div>
            <strong>Score amélioré</strong>
            <span>de 34% ce mois</span>
          </div>
        </div>
      </div>
    </section>
  )
}
