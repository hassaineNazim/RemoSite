import logo from '../assets/redesign/logo-remo.png'
import './LegalPages.css'
import { useLanguage } from '../i18n/LanguageContext'
import { LanguageSwitcher } from '../i18n/LanguageSwitcher'

const ArrowLeft = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M19 12H5M12 19l-7-7 7-7" />
  </svg>
)

export default function TermsPage({ navigate }) {
  const { t } = useLanguage()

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
          <span className="eyebrow yellow">Conditions Générales</span>
          <h1>Conditions d'utilisation</h1>
          <p className="legal-lead">
            Dernière mise à jour : 21 août 2026
          </p>
        </div>

        <article className="legal-content">
          <section className="legal-block">
            <p>
              En créant un compte ou en utilisant Remo Scan, vous acceptez les présentes conditions.
            </p>
          </section>

          <section className="legal-block">
            <h2>1. Objet du service</h2>
            <p>
              Remo Scan est un projet indépendant et à but non lucratif. Il permet de scanner des
              produits alimentaires et cosmétiques pour afficher des informations nutritionnelles, des
              analyses d'ingrédients et d'additifs, des alertes personnalisées et un historique. Les données
              peuvent provenir de sources publiques, de calculs automatisés et de contributions d'utilisateurs.
            </p>
          </section>

          <section className="legal-block alert-medical-block">
            <h2>2. Information, pas conseil médical</h2>
            <p>
              <strong>Remo Scan ne fournit pas de diagnostic ni de conseil médical.</strong> Les scores,
              alertes allergènes et alternatives sont indicatifs. Vérifiez toujours l'étiquette et les traces
              d'allergènes sur l'emballage. En cas d'allergie, de maladie ou de doute, consultez un
              professionnel de santé.
            </p>
          </section>

          <section className="legal-block">
            <h2>3. Compte</h2>
            <p>
              Vous devez fournir des informations exactes, préserver la confidentialité de vos identifiants
              et nous signaler tout accès non autorisé. Vous êtes responsable de l'activité effectuée depuis
              votre compte. L'utilisation par un mineur doit se faire avec l'accord et sous la responsabilité
              de son représentant légal.
            </p>
          </section>

          <section className="legal-block">
            <h2>4. Contributions</h2>
            <p>
              Vous ne devez envoyer que des contenus exacts à votre connaissance, licites et que vous êtes
              autorisé à partager. En soumettant une fiche, une photo, une note ou un signalement, vous nous
              accordez l'autorisation non exclusive d'utiliser, corriger et présenter ce contenu pour exploiter
              et améliorer le service. Les contributions peuvent être modérées, refusées ou supprimées.
            </p>
          </section>

          <section className="legal-block">
            <h2>5. Usages interdits</h2>
            <ul>
              <li>contourner la sécurité, perturber le service ou automatiser des requêtes abusives ;</li>
              <li>transmettre un contenu frauduleux, illicite, trompeur ou portant atteinte aux droits d'autrui ;</li>
              <li>utiliser les informations affichées pour présenter Remo Scan comme un service médical ;</li>
              <li>extraire ou republier massivement la base sans autorisation.</li>
            </ul>
          </section>

          <section className="legal-block">
            <h2>6. Exactitude et disponibilité</h2>
            <p>
              Malgré nos vérifications, une information peut être incomplète, obsolète ou erronée, notamment
              en raison d'une modification de recette, d'une contribution ou de l'OCR. Le service peut aussi
              être interrompu pour maintenance ou pour une cause extérieure. Utilisez le signalement intégré
              pour nous aider à corriger une fiche.
            </p>
          </section>

          <section className="legal-block">
            <h2>7. Alternatives et classements</h2>
            <p>
              Les alternatives sont proposées automatiquement à partir des produits disponibles et de leurs
              scores. Elles ne constituent ni une publicité, ni une recommandation médicale, ni la garantie
              qu'un produit convient à votre situation personnelle.
            </p>
          </section>

          <section className="legal-block">
            <h2>8. Suspension et suppression</h2>
            <p>
              Nous pouvons limiter ou suspendre un compte en cas de fraude, d'abus, d'atteinte à la sécurité
              ou de violation répétée de ces conditions. Vous pouvez supprimer votre compte et ses données
              privées depuis l'application (<strong>Réglages → Compte → Supprimer mon compte</strong>) ou écrire à{' '}
              <a href="mailto:remoscansupport@gmail.com">l'équipe Remo Scan</a>.
            </p>
          </section>

          <section className="legal-block">
            <h2>9. Responsabilité</h2>
            <p>
              Dans les limites permises par la loi, Remo Scan est fourni « en l'état ». L'équipe ne peut
              être tenue responsable d'une décision prise uniquement sur la base d'une information affichée
              sans vérification de l'étiquette ou avis professionnel lorsque celui-ci est nécessaire.
            </p>
          </section>

          <section className="legal-block">
            <h2>10. Évolution des conditions</h2>
            <p>
              Ces conditions peuvent évoluer pour refléter le service ou le droit applicable. La date de
              mise à jour figure en haut de la page. Une modification importante sera signalée par un moyen
              approprié.
            </p>
          </section>

          <section className="legal-block">
            <h2>11. Droit applicable et contact</h2>
            <p>
              Ces conditions sont régies par le droit algérien. Pour toute question :{' '}
              <a href="mailto:remoscansupport@gmail.com">contacter l'équipe Remo Scan</a>.
            </p>
          </section>
        </article>

        {/* Quick nav */}
        <div className="legal-bottom-nav">
          <button type="button" className="btn-secondary" onClick={() => navigate('/privacy')}>
            Consulter la Politique de confidentialité →
          </button>
          <button type="button" className="btn-secondary" onClick={() => navigate('/support')}>
            Besoin d’aide ? Support Remo Scan →
          </button>
        </div>

        <div className="legal-version-footer">
          <span className="version-tag">Remo Scan</span>
          <p>© 2026 Remo Scan · Tous droits réservés.</p>
        </div>
      </main>
    </div>
  )
}
