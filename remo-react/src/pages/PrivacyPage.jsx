import logo from '../assets/redesign/logo-remo.png'
import './LegalPages.css'
import { useLanguage } from '../i18n/LanguageContext'
import { LanguageSwitcher } from '../i18n/LanguageSwitcher'

const ArrowLeft = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M19 12H5M12 19l-7-7 7-7" />
  </svg>
)

export default function PrivacyPage({ navigate }) {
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
          <span className="eyebrow yellow">Protection des données</span>
          <h1>Politique de confidentialité</h1>
          <p className="legal-lead">
            Dernière mise à jour : 21 août 2026
          </p>
        </div>

        <article className="legal-content">
          <section className="legal-block">
            <p>
              Remo Scan est une application indépendante et à but non lucratif, développée par deux
              étudiants en informatique. Elle aide les consommateurs algériens à comprendre les produits
              alimentaires et cosmétiques. La présente politique explique les données traitées, leurs
              finalités et les moyens d'exercer vos droits.
            </p>
          </section>

          <section className="legal-block">
            <h2>1. Responsable du traitement et contact</h2>
            <p>
              Le traitement est assuré par l'équipe Remo Scan. Pour toute question, demande relative
              à vos données ou demande de suppression de compte :{' '}
              <a href="mailto:remoscansupport@gmail.com">contacter l'équipe Remo Scan</a>.
            </p>
          </section>

          <section className="legal-block">
            <h2>2. Données traitées et finalités</h2>
            <div className="legal-table-wrap">
              <table className="legal-table">
                <thead>
                  <tr>
                    <th>Catégorie</th>
                    <th>Données</th>
                    <th>Finalité</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Compte</td>
                    <td>
                      Nom d'utilisateur, adresse email, mot de passe haché, identifiant et jeton technique transmis par Google, Apple ou Facebook lorsque cette option est choisie. Le jeton Apple conservé pour la révocation est chiffré.
                    </td>
                    <td>Créer, authentifier, sécuriser et permettre la suppression complète du compte</td>
                  </tr>
                  <tr>
                    <td>Profil santé facultatif</td>
                    <td>
                      Taille, poids, date de naissance, genre, activité, allergies, conditions médicales, régime alimentaire et ingrédients évités
                    </td>
                    <td>Personnaliser les alertes et informations nutritionnelles</td>
                  </tr>
                  <tr>
                    <td>Utilisation</td>
                    <td>
                      Historique des scans, favoris, notes et commentaires sur les produits
                    </td>
                    <td>Fournir les fonctions demandées et le bilan personnel</td>
                  </tr>
                  <tr>
                    <td>Contributions</td>
                    <td>
                      Photos de produits, informations saisies et descriptions ou photos jointes à un signalement
                    </td>
                    <td>Identifier les produits, effectuer l'OCR, enrichir la base et traiter les signalements</td>
                  </tr>
                  <tr>
                    <td>Notifications</td>
                    <td>Jeton technique de notification Expo</td>
                    <td>Envoyer les notifications liées au compte et aux contributions</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          <section className="legal-block">
            <h2>3. Fondement et choix de l'utilisateur</h2>
            <p>
              Le compte et les fonctions demandées sont traités pour fournir le service. Les informations
              du profil santé sont sensibles, entièrement facultatives et renseignées volontairement. Vous
              pouvez les modifier ou les retirer dans l'application. Lorsque le consentement est le fondement
              du traitement, il peut être retiré à tout moment, sans remettre en cause les traitements déjà
              effectués licitement.
            </p>
          </section>

          <section className="legal-block">
            <h2>4. Prestataires et transferts</h2>
            <ul>
              <li><strong>Railway</strong> — hébergement de l'API et de la base de données ;</li>
              <li><strong>Cloudinary</strong> — hébergement des photos soumises ;</li>
              <li><strong>Google Cloud Vision</strong> — lecture OCR des étiquettes envoyées ;</li>
              <li><strong>Google Sign-In, Sign in with Apple et Facebook Login</strong> — authentification uniquement si vous choisissez ces options ;</li>
              <li><strong>Expo</strong> — acheminement des notifications push ;</li>
              <li><strong>Gmail/SMTP</strong> — emails de réinitialisation du mot de passe ;</li>
              <li><strong>Open Food Facts</strong> — consultation d'informations produit à partir d'un code-barres, sans transmission de votre profil santé.</li>
            </ul>
            <p>
              Certains prestataires peuvent traiter des données hors d'Algérie. Ces transferts doivent être
              encadrés conformément à la loi algérienne applicable et, lorsque cela est requis, par votre
              consentement exprès et/ou l'autorisation de l'Autorité nationale de protection des données à
              caractère personnel (ANPDP).
            </p>
          </section>

          <section className="legal-block">
            <h2>5. Conservation</h2>
            <p>
              Les données du compte sont conservées pendant l'utilisation du service. Après une demande
              de suppression, les données rattachées au compte sont supprimées ou anonymisées dans les
              délais techniquement nécessaires, sous réserve des obligations légales et de sécurité. Les
              contributions produit utiles à la base commune peuvent être conservées après anonymisation.
              Les données ne doivent jamais être conservées au-delà de la durée nécessaire à leur finalité.
            </p>
          </section>

          <section className="legal-block highlight-block">
            <h2>6. Vos droits</h2>
            <p>
              Conformément à la loi n° 18-07 du 10 juin 2018, modifiée et complétée notamment par la loi
              n° 25-11 du 24 juillet 2025, vous pouvez demander l'information sur un traitement, l'accès à
              vos données, leur rectification et, pour un motif légitime, vous opposer à un traitement. Vous
              pouvez aussi demander la suppression de votre compte et le retrait des données facultatives.
            </p>
            <p>
              Vous pouvez supprimer votre compte directement depuis <strong>Réglages → Compte → Supprimer mon compte</strong>,
              ou écrire à <a href="mailto:remoscansupport@gmail.com">l'équipe Remo Scan</a> depuis l'adresse associée au
              compte. Vous pouvez également introduire une réclamation auprès de l'ANPDP.
            </p>
          </section>

          <section className="legal-block">
            <h2>7. Sécurité et incidents</h2>
            <p>
              Les mots de passe sont hachés avec bcrypt, les jetons Apple conservés pour la révocation sont
              chiffrés et les communications de production utilisent HTTPS. L'accès aux données est limité
              aux besoins du service. En cas de violation susceptible de porter atteinte à la vie privée, les
              notifications requises seront adressées à l'ANPDP et aux personnes concernées.
            </p>
          </section>

          <section className="legal-block">
            <h2>8. Publicité et décisions automatisées</h2>
            <p>
              Nous ne vendons aucune donnée personnelle, n'utilisons pas le profil santé à des fins
              publicitaires et n'affichons pas de publicité ciblée. Les scores sont automatisés à partir des
              données produit ; ils ne produisent aucun effet juridique et restent des informations d'aide à
              la compréhension.
            </p>
          </section>

          <div className="legal-notice">
            <p>
              <strong>Important :</strong> Remo Scan ne remplace pas l'étiquette officielle du produit ni l'avis d'un professionnel de santé.
            </p>
          </div>
        </article>

        {/* Quick nav */}
        <div className="legal-bottom-nav">
          <button type="button" className="btn-secondary" onClick={() => navigate('/terms')}>
            Consulter les Conditions d’utilisation →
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
