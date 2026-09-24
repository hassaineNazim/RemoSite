import { useLanguage } from './LanguageContext'

export function LanguageSwitcher({ className = '' }) {
  const { lang, setLang } = useLanguage()

  const languages = [
    { code: 'fr', label: 'FR', title: 'Français' },
    { code: 'ar', label: 'العربية', title: 'عربي' },
    { code: 'en', label: 'EN', title: 'English' }
  ]

  return (
    <div className={`lang-switcher ${className}`} role="group" aria-label="Changer de langue / Change language / تغيير اللغة">
      {languages.map((item) => (
        <button
          key={item.code}
          type="button"
          className={`lang-btn ${lang === item.code ? 'active' : ''}`}
          onClick={() => setLang(item.code)}
          aria-pressed={lang === item.code}
          title={item.title}
        >
          {item.label}
        </button>
      ))}
    </div>
  )
}
