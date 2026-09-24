import './Footer.css'

/* ─── Icons ─────────────────────────────────────────────── */
const LogoIcon = () => (
  <svg width="24" height="24" viewBox="0 0 28 28" fill="none">
    <rect width="28" height="28" rx="8" fill="#16A34A"/>
    <path d="M8 14h3l2-5 3 10 2-7 2 2h2" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
)

const TwitterIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
  </svg>
)

const InstagramIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <rect x="2" y="2" width="20" height="20" rx="5"/>
    <circle cx="12" cy="12" r="4"/>
    <circle cx="17.5" cy="6.5" r=".5" fill="currentColor"/>
  </svg>
)

const LinkedInIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
    <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z"/>
    <circle cx="4" cy="4" r="2"/>
  </svg>
)

/* ─── Data ──────────────────────────────────────────────── */
const LINK_GROUPS = [
  {
    title: 'Produit',
    links: ['Fonctionnement', 'Bienfaits', 'Télécharger'],
  },
  {
    title: 'Légal',
    links: ["Confidentialité", "Conditions d'utilisation", 'Cookies'],
  },
  {
    title: 'Contact',
    links: ['Support', 'Presse', 'Partenariats'],
  },
]

const SOCIAL_LINKS = [
  { label: 'Twitter',   Icon: TwitterIcon },
  { label: 'Instagram', Icon: InstagramIcon },
  { label: 'LinkedIn',  Icon: LinkedInIcon },
]

/* ─── Component ─────────────────────────────────────────── */
export default function Footer() {
  return (
    <footer>
      <div className="footer-inner">
        {/* Top grid */}
        <div className="footer-top">
          {/* Brand column */}
          <div className="footer-brand">
            <div className="footer-logo">
              <LogoIcon />
              Remo<span>Scan</span>
            </div>
            <p>L'application qui vous aide à mieux manger chaque jour, un scan à la fois.</p>
          </div>

          {/* Link columns */}
          {LINK_GROUPS.map(({ title, links }) => (
            <div className="footer-links-group" key={title}>
              <h4>{title}</h4>
              {links.map(link => (
                <a href="#" key={link}>{link}</a>
              ))}
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="footer-bottom">
          <p>© 2026 RemoScan. Tous droits réservés.</p>
          <div className="footer-social">
            {SOCIAL_LINKS.map((social) => (
              <a href="#" key={social.label} aria-label={social.label}>
                <social.Icon />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
