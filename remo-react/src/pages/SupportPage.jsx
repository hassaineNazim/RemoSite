import { useState } from 'react'
import logo from '../assets/redesign/logo-remo.png'
import './LegalPages.css'
import { useLanguage } from '../i18n/LanguageContext'
import { LanguageSwitcher } from '../i18n/LanguageSwitcher'

const ArrowLeft = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M19 12H5M12 19l-7-7 7-7" />
  </svg>
)

const ChevronDown = ({ open }) => (
  <svg
    viewBox="0 0 24 24"
    width="20"
    height="20"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    style={{ transform: open ? 'rotate(180deg)' : 'rotate(0deg)', transition: 'transform 0.25s ease' }}
  >
    <path d="M6 9l6 6 6-6" />
  </svg>
)

const MailIcon = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="2" y="4" width="20" height="16" rx="2" />
    <path d="m22 7-10 7L2 7" />
  </svg>
)

const ShieldIcon = () => (
  <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
  </svg>
)

const faqs = [
  {
    q: 'Comment scanner un produit ?',
    a: 'Ouvrez Remo Scan, appuyez sur « Scanner » puis placez le code-barres du produit devant la caméra. L’analyse de la composition s’affiche instantanément.'
  },
  {
    q: 'Pourquoi un produit n’est-il pas reconnu ?',
    a: 'Certains produits peuvent ne pas encore être présents dans notre base de données. Celle-ci est régulièrement enrichie par la communauté et notre équipe. Vous pouvez soumettre un produit manquant en prenant en photo sa face avant et sa liste d’ingrédients.'
  },
  {
    q: 'Comment est calculée la note d’un produit ?',
    a: 'Remo Scan analyse les informations disponibles sur le produit (qualité nutritionnelle, additifs alimentaires, niveau de transformation) afin de fournir une évaluation indépendante et simple de A à E permettant de mieux comprendre sa composition.'
  },
  {
    q: 'Comment modifier mon profil alimentaire ?',
    a: 'Rendez-vous dans votre profil puis dans « Profil Santé » pour modifier vos préférences alimentaires, vos intolérances (gluten, lactose) et personnaliser vos alertes.'
  },
  {
    q: 'Comment supprimer mon compte et mes données ?',
    a: 'Vous pouvez supprimer votre compte directement depuis l’application : rendez-vous dans Profil > Paramètres > Sécurité & Compte > Supprimer mon compte. L’ensemble de vos données personnelles et historiques de scans seront immédiatement et définitivement effacés. Vous pouvez également adresser votre demande par e-mail à remoscansupport@gmail.com.'
  },
  {
    q: 'L’application Remo Scan est-elle gratuite ?',
    a: 'Oui, Remo Scan est 100% gratuite, sans abonnement caché et sans publicité. Notre indépendance garantit des évaluations objectives pour tous les consommateurs.'
  }
]

export default function SupportPage({ navigate }) {
  const [openFaq, setOpenFaq] = useState(0)
  const [copied, setCopied] = useState(false)
  const { t, isRTL } = useLanguage()

  const copyEmail = () => {
    navigator.clipboard.writeText('remoscansupport@gmail.com')
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const faqItems = t.support?.faqList || faqs

  return (
    <div className="legal-shell">
      <header className="legal-nav">
        <div className="container legal-nav-inner">
          <a
            href="/"
            className="brand"
            onClick={(e) => {
              e.preventDefault()
              navigate('/')
            }}
          >
            <img src={logo} alt="" />
            <span>Remo Scan</span>
          </a>
          <div className="legal-nav-actions">
            <LanguageSwitcher />
            <button
              type="button"
              className="back-btn"
              onClick={() => navigate('/')}
            >
              <ArrowLeft />
              <span>{t.nav?.backHome || 'Retour à l’accueil'}</span>
            </button>
          </div>
        </div>
      </header>

      <main className="container legal-container">
        <div className="legal-header">
          <span className="eyebrow yellow">{t.support?.eyebrow || 'Centre d’assistance'}</span>
          <h1>{t.support?.titleMain} {t.support?.titleEm}</h1>
          <p className="legal-lead">
            {t.support?.lead}
          </p>
        </div>

        {/* Contact Card */}
        <section className="support-card contact-card">
          <div className="contact-badge">
            <MailIcon />
            <h2>{t.support?.contactTitle || 'Nous contacter'}</h2>
          </div>
          <p>
            {t.support?.contactText}
          </p>
          <div className="contact-email-box">
            <a href="mailto:remoscansupport@gmail.com" className="contact-email-link">
              remoscansupport@gmail.com
            </a>
            <button
              type="button"
              className="copy-btn"
              onClick={copyEmail}
              aria-label="Copier l'adresse e-mail"
            >
              {copied ? (isRTL ? 'تم النسخ!' : 'Copié !') : (isRTL ? 'نسخ' : 'Copier')}
            </button>
          </div>
          <p className="contact-note">
            {t.support?.contactSub}
          </p>
        </section>

        {/* FAQ Section */}
        <section className="support-section">
          <div className="support-section-head">
            <span className="eyebrow yellow">FAQ</span>
            <h2>{t.support?.faqTitle || 'Questions fréquentes'}</h2>
          </div>
          <div className="faq-list">
            {faqItems.map((faq, index) => {
              const isOpen = openFaq === index
              return (
                <div
                  key={faq.q}
                  className={`faq-item ${isOpen ? 'open' : ''}`}
                >
                  <button
                    type="button"
                    className="faq-question"
                    onClick={() => setOpenFaq(isOpen ? -1 : index)}
                    aria-expanded={isOpen}
                  >
                    <span>{faq.q}</span>
                    <ChevronDown open={isOpen} />
                  </button>
                  {isOpen && (
                    <div className="faq-answer">
                      <p>{faq.a}</p>
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </section>

        {/* Account Deletion Notice (Apple requirement highlight) */}
        <section className="support-card apple-notice-card">
          <div className="apple-notice-icon">
            <ShieldIcon />
          </div>
          <div>
            <h3>{isRTL ? 'إدارة وحذف حسابك وبياناتك' : 'Gestion & Suppression de votre compte'}</h3>
            <p>
              {isRTL ? (
                <>لديك كامل التحكم في بياناتك الشخصية. يمكنك طلب حذف حسابك فورياً ونهائياً مباشرة عبر التطبيق (<strong>الملف الشخصي &gt; الإعدادات &gt; حذف حسابي</strong>) أو عبر مراسلتنا على <a href="mailto:remoscansupport@gmail.com">remoscansupport@gmail.com</a>.</>
              ) : (
                <>Vous avez le plein contrôle sur vos données personnelles. Vous pouvez demander la suppression immédiate et définitive de votre compte directement depuis l’application mobile (<strong>Profil &gt; Paramètres &gt; Supprimer mon compte</strong>) ou en écrivant à <a href="mailto:remoscansupport@gmail.com">remoscansupport@gmail.com</a>.</>
              )}
            </p>
          </div>
        </section>

        {/* Legal Links Card */}
        <section className="legal-links-card">
          <h2>{t.footer?.legalTitle || 'Documents légaux'}</h2>
          <div className="legal-links-grid">
            <a
              href="/privacy"
              className="legal-link-item"
              onClick={(e) => {
                e.preventDefault()
                navigate('/privacy')
              }}
            >
              <div className="legal-link-info">
                <strong>{t.support?.privacyLink || 'Politique de confidentialité'}</strong>
                <span>{isRTL ? 'حماية بياناتك وخصوصيتك الكاملة' : 'Protection de vos données et vie privée'}</span>
              </div>
              <span className="legal-link-arrow">→</span>
            </a>

            <a
              href="/terms"
              className="legal-link-item"
              onClick={(e) => {
                e.preventDefault()
                navigate('/terms')
              }}
            >
              <div className="legal-link-info">
                <strong>{t.support?.termsLink || 'Conditions d’utilisation'}</strong>
                <span>{isRTL ? 'شروط الخدمة والقواعد العامة للاستخدام' : 'Règles d’usage et informations sur le service'}</span>
              </div>
              <span className="legal-link-arrow">→</span>
            </a>
          </div>
        </section>

        <div className="legal-version-footer">
          <span className="version-tag">{t.support?.appVersion || 'Remo Scan — Version 1.0.0'}</span>
          <p>{t.footer?.rightsReserved || '© 2026 Remo Scan · Alger, Algérie'}</p>
        </div>
      </main>
    </div>
  )
}
