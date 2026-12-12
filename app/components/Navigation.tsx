'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { Menu, X } from 'lucide-react'
import { ThemeToggle } from './ThemeToggle'
import { LanguageToggle } from './LanguageToggle'
import { useLanguage } from './LanguageProvider'

type NavItem = {
  href: string
  labelKey: string
}

const navItems: NavItem[] = [
  { href: '/', labelKey: 'nav.about' },
  { href: '/experience', labelKey: 'nav.experience' },
  { href: '/projects', labelKey: 'nav.projects' },
  { href: '/blog', labelKey: 'nav.research' },
  { href: '/contact', labelKey: 'nav.contact' },
  { href: '/ai-assistant', labelKey: 'nav.aiAssistant' },
]

type NavigationProps = {
  currentPath: string
}

export function Navigation({ currentPath }: NavigationProps) {
  const [isOpen, setIsOpen] = useState(false)
  const { t } = useLanguage()

  const isActive = (href: string) => {
    if (href === '/') return currentPath === '/'
    return currentPath.startsWith(href)
  }

  // Close the mobile menu with Escape
  useEffect(() => {
    if (!isOpen) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setIsOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [isOpen])

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-line/70 bg-bg/80 backdrop-blur-md supports-[backdrop-filter]:bg-bg/70">
      <div className="site-container flex h-16 items-center justify-between gap-6">
        <Link href="/" className="rounded-md text-[0.9375rem] font-semibold tracking-tight" onClick={() => setIsOpen(false)}>
          Ali Khreis
        </Link>

        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {navItems.map((item) => {
              const active = isActive(item.href)
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? 'page' : undefined}
                    className={`relative rounded-full px-3.5 py-2 text-[0.9375rem] transition-colors ${
                      active ? 'text-ink' : 'text-muted hover:text-ink'
                    }`}
                  >
                    {t(item.labelKey)}
                    {active && (
                      <span className="absolute inset-x-3.5 -bottom-[13px] h-[2px] rounded-full bg-accent" aria-hidden />
                    )}
                  </Link>
                </li>
              )
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-1">
          <LanguageToggle />
          <ThemeToggle />
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="icon-btn lg:hidden"
            aria-label={isOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
          >
            {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {isOpen && (
        <nav id="mobile-menu" aria-label="Primary" className="border-t border-line/70 bg-bg lg:hidden">
          <ul className="site-container flex flex-col py-3">
            {navItems.map((item) => {
              const active = isActive(item.href)
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setIsOpen(false)}
                    aria-current={active ? 'page' : undefined}
                    className={`flex items-center justify-between rounded-lg px-3 py-3 text-base transition-colors ${
                      active ? 'bg-tint text-ink' : 'text-muted hover:text-ink'
                    }`}
                  >
                    {t(item.labelKey)}
                  </Link>
                </li>
              )
            })}
          </ul>
        </nav>
      )}
    </header>
  )
}
