import './Testimonials.css'

/* ─── Quote icon ────────────────────────────────────────── */
const QuoteIcon = ({ featured }) => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
    <path d="M3 21c3 0 7-1 7-8V5c0-1.25-.756-2.017-2-2H4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2 1 0 1 0 1 1v1c0 1-1 2-2 2s-1 .008-1 1.031V20c0 1 0 1 1 1z"
      fill={featured ? 'rgba(255,255,255,.2)' : '#DCFCE7'}/>
    <path d="M15 21c3 0 7-1 7-8V5c0-1.25-.757-2.017-2-2h-4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2h.75c0 2.25.25 4-2.75 4v3c0 1 0 1 1 1z"
      fill={featured ? 'rgba(255,255,255,.2)' : '#DCFCE7'}/>
  </svg>
)

/* ─── Data ──────────────────────────────────────────────── */
const REVIEWS = [
  {
    text: "Remo Scan a totalement transformé ma façon de faire les courses. Je suis enfin consciente de ce que je mets dans mon assiette.",
    stars: '★★★★★',
    initials: 'ML',
    name: 'Marie L.',
    since: 'Utilisatrice depuis 6 mois',
    avatarClass: 'av1',
    featured: false,
  },
  {
    text: "Enfin une app qui explique vraiment ce que je mange. Les alternatives proposées sont toujours pertinentes et accessibles.",
    stars: '★★★★★',
    initials: 'TK',
    name: 'Thomas K.',
    since: 'Utilisateur depuis 1 an',
    avatarClass: 'av2',
    featured: true,
  },
  {
    text: "Interface claire, résultats fiables et explications simples. Je recommande à toute ma famille, même à mes parents peu tech.",
    stars: '★★★★☆',
    initials: 'SR',
    name: 'Sophie R.',
    since: 'Utilisatrice depuis 3 mois',
    avatarClass: 'av3',
    featured: false,
  },
]

/* ─── Component ─────────────────────────────────────────── */
export default function Testimonials() {
  return (
    <section className="testimonials" id="avis">
      <div className="container">
        <div className="section-label">Témoignages</div>
        <h2>Aimé par notre communauté</h2>

        {/* Overall rating */}
        <div className="rating-summary">
          <div className="rating-big">4.8</div>
          <div className="rating-detail">
            <div className="stars-svg">
              <svg width="100" height="18" viewBox="0 0 100 18">
                <text y="16" fontSize="18" fill="#F59E0B">★★★★★</text>
              </svg>
            </div>
            <span>6 240 avis vérifiés</span>
          </div>
        </div>

        {/* Review cards */}
        <div className="testi-grid">
          {REVIEWS.map(({ text, stars, initials, name, since, avatarClass, featured }) => (
            <div
              className={`testi-card reveal ${featured ? 'testi-featured' : ''}`}
              key={name}
            >
              <div className="quote-icon">
                <QuoteIcon featured={featured} />
              </div>
              <p>{text}</p>
              <div className="testi-footer">
                <div className="testi-stars">{stars}</div>
                <div className="testi-author">
                  <div className={`avatar ${avatarClass}`}>{initials}</div>
                  <div>
                    <strong>{name}</strong>
                    <span>{since}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
