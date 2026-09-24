import './Benefits.css'

/* ─── Icons ─────────────────────────────────────────────── */
const EnergyIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
    <path d="M13 2L4.09 12.26A1 1 0 005 14h6.5l-1.5 8 8.91-10.26A1 1 0 0018 10h-6.5L13 2z"
      stroke="#16A34A" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
)

const ProteinIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
    <path d="M6.5 6.5h.01M17.5 6.5h.01M6 17.5C6 19.43 8.69 21 12 21s6-1.57 6-3.5"
      stroke="#16A34A" strokeWidth="1.8" strokeLinecap="round"/>
    <path d="M3 6.5C3 4.57 7.03 3 12 3s9 1.57 9 3.5v11C21 19.43 16.97 21 12 21S3 19.43 3 17.5v-11z"
      stroke="#16A34A" strokeWidth="1.8"/>
  </svg>
)

const FiberIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
    <path d="M12 22c4.97 0 9-4.03 9-9-4.97 0-9 4.03-9 9z"
      stroke="#16A34A" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M12 22C12 17.03 8.03 13 3 13c0 4.97 4.03 9 9 9z"
      stroke="#16A34A" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M12 3c0 4.97-3.03 9-9 9"
      stroke="#16A34A" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
)

const ArrowIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
    <path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
)

/* ─── Data ─────────────────────────────────────────────── */
const CARDS = [
  {
    icon: <EnergyIcon />,
    title: 'Énergie',
    desc: 'Identifiez les aliments qui vous apportent une énergie durable tout au long de la journée, sans coups de fatigue post-repas.',
    accent: false,
  },
  {
    icon: <ProteinIcon />,
    title: 'Protéines',
    desc: 'Suivez votre apport protéique au quotidien et découvrez les meilleures sources selon vos objectifs sportifs ou de bien-être.',
    accent: true,
  },
  {
    icon: <FiberIcon />,
    title: 'Fibres',
    desc: 'Assurez un apport suffisant en fibres pour favoriser une bonne digestion et maintenir un microbiote intestinal équilibré.',
    accent: false,
  },
]

/* ─── Component ─────────────────────────────────────────── */
export default function Benefits() {
  return (
    <section className="benefits" id="bienfaits">
      <div className="container">
        <div className="section-label">Bénéfices</div>
        <h2>Découvrez les bienfaits</h2>
        <p className="section-sub">
          Remo Scan vous aide à atteindre vos objectifs nutritionnels et à comprendre
          l'impact réel de votre alimentation.
        </p>

        <div className="cards-grid">
          {CARDS.map(({ icon, title, desc, accent }) => (
            <div className={`card reveal ${accent ? 'card-accent' : ''}`} key={title}>
              <div className="card-icon-wrap">{icon}</div>
              <h3>{title}</h3>
              <p>{desc}</p>
              <a href="#" className="link-more">
                En savoir plus <ArrowIcon />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
