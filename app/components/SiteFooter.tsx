'use client'

import Link from 'next/link'
import { Github, Linkedin, Mail, FileText } from 'lucide-react'
import { useLanguage } from './LanguageProvider'

export const socialLinks = [
  { href: 'https://github.com/alikhreis7', label: 'GitHub', icon: Github, external: true },
  { href: 'https://www.linkedin.com/in/alikhreis/', label: 'LinkedIn', icon: Linkedin, external: true },
  { href: 'mailto:alikhreis12@gmail.com', label: 'alikhreis12@gmail.com', icon: Mail, external: false },
]

export function SiteFooter({ compact = false }: { compact?: boolean }) {
  const { t } = useLanguage()
  const year = new Date().getFullYear()

  return (
    <footer className="mt-24 border-t border-line">
      {!compact && (
      <div className="site-container grid gap-10 py-14 md:grid-cols-[1.2fr_1fr] md:items-end">
        <div>
          <p className="type-section max-w-md">{t('ui.footerHeading')}</p>
          <p className="mt-3 max-w-md text-muted">{t('ui.footerBody')}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/contact" className="btn-primary">{t('hero.getInTouch')}</Link>
            <a href="/Ali-K-Resume.pdf" target="_blank" rel="noopener noreferrer" className="btn-quiet">
              <FileText className="h-4 w-4" />
              {t('common.downloadResume')}
            </a>
          </div>
        </div>

        <ul className="flex flex-col gap-2 md:items-end">
          {socialLinks.map(({ href, label, icon: Icon, external }) => (
            <li key={href}>
              <a
                href={href}
                {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                className="inline-flex items-center gap-2.5 text-muted transition-colors hover:text-ink"
              >
                <Icon className="h-4 w-4" />
                {label}
              </a>
            </li>
          ))}
        </ul>
      </div>
      )}
      <div className="site-container">
        <div className={`flex flex-wrap items-center justify-between gap-3 py-6 text-sm text-muted ${compact ? '' : 'border-t border-line/60'}`}>
          <span>© {year} Ali Khreis. {t('ui.basedIn')}</span>
          <span className="flex gap-5">
            <Link href="/privacy" className="hover:text-ink">{t('ui.privacy')}</Link>
            <Link href="/terms" className="hover:text-ink">{t('ui.terms')}</Link>
          </span>
        </div>
      </div>
    </footer>
  )
}
