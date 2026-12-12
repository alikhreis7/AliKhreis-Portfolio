'use client'

import { Navigation } from './Navigation'
import { SiteFooter } from './SiteFooter'

type PageShellProps = {
  currentPath: string
  children: React.ReactNode
  /** Hide the large footer (e.g. on the contact page, which already is the call to action) */
  compactFooter?: boolean
}

export function PageShell({ currentPath, children, compactFooter = false }: PageShellProps) {
  return (
    <div className="min-h-screen w-full bg-bg text-ink">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-bg"
      >
        Skip to content
      </a>
      <Navigation currentPath={currentPath} />
      <main id="main" className="pt-16">
        {children}
      </main>
      <SiteFooter compact={compactFooter} />
    </div>
  )
}

type PageHeaderProps = {
  title: string
  subtitle?: string
  children?: React.ReactNode
}

export function PageHeader({ title, subtitle, children }: PageHeaderProps) {
  return (
    <div className="site-container pb-10 pt-16 md:pb-14 md:pt-24">
      <h1 className="type-page-title max-w-3xl">{title}</h1>
      {subtitle && <p className="type-lede mt-4 max-w-2xl">{subtitle}</p>}
      {children}
    </div>
  )
}
