'use client'

import { useLanguage } from './LanguageProvider'

export function LanguageToggle() {
  const { language, toggleLanguage } = useLanguage()

  return (
    <button
      onClick={toggleLanguage}
      className="inline-flex h-10 items-center gap-1 rounded-full px-3 text-sm transition-colors hover:bg-tint"
      aria-label={`Switch to ${language === 'en' ? 'French' : 'English'}`}
    >
      <span className={language === 'en' ? 'font-semibold text-ink' : 'text-muted'}>EN</span>
      <span className="text-line" aria-hidden>/</span>
      <span className={language === 'fr' ? 'font-semibold text-ink' : 'text-muted'}>FR</span>
    </button>
  )
}
