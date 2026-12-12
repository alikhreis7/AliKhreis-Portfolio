'use client'

import Link from 'next/link'
import { ArrowUpRight, Play, Linkedin } from 'lucide-react'
import { useLanguage } from './LanguageProvider'
import { AEGIS_LINKS } from '../lib/aegis'

const levels = [
  { titleKey: 'aegis.level1', descKey: 'aegis.level1Desc' },
  { titleKey: 'aegis.level2', descKey: 'aegis.level2Desc' },
  { titleKey: 'aegis.level3', descKey: 'aegis.level3Desc' },
  { titleKey: 'aegis.level4', descKey: 'aegis.level4Desc' },
]

const stats = [
  { valueKey: 'aegis.stat1Value', labelKey: 'aegis.stat1' },
  { valueKey: 'aegis.stat2Value', labelKey: 'aegis.stat2' },
  { valueKey: 'aegis.stat3Value', labelKey: 'aegis.stat3' },
  { valueKey: 'aegis.stat4Value', labelKey: 'aegis.stat4' },
]

const stack = ['FastAPI', 'PostgreSQL (RLS)', 'OPA / Rego', 'Keycloak OIDC', 'pgvector', 'React', 'MCP']

/**
 * Featured Aegis section. Uses a fixed deep-slate palette in both themes so it
 * reads as the one emphasized block on the page.
 */
export function AegisFeature() {
  const { t } = useLanguage()

  return (
    <section id="aegis" className="border-t border-line">
      <div className="site-container py-20 lg:py-24">
        <div className="overflow-hidden rounded-[28px] bg-[#1d2a38] text-[#e6ebf0] ring-1 ring-white/5">
          <div className="grid gap-12 p-7 sm:p-10 lg:grid-cols-[1.15fr_1fr] lg:gap-14 lg:p-14">
            {/* Story */}
            <div>
              <p className="text-sm text-[#97a4b2]">{t('aegis.featured')}</p>
              <h2 className="mt-2 text-[clamp(2.75rem,6vw,4.25rem)] font-[620] leading-none tracking-[-0.04em] text-white">
                Aegis
              </h2>
              <p className="mt-4 max-w-xl text-lg leading-snug text-[#c3cdd7] md:text-xl">{t('aegis.tagline')}</p>

              <div className="mt-8 max-w-[60ch] space-y-4 leading-relaxed text-[#c3cdd7]">
                <p>{t('aegis.problem')}</p>
                <p className="text-[#e6ebf0]">{t('aegis.solution')}</p>
              </div>

              <div className="mt-8 max-w-[60ch] border-l-2 border-[#8db2d6]/60 pl-4">
                <p className="text-sm text-[#97a4b2]">{t('aegis.roleLabel')}</p>
                <p className="mt-1 text-[0.9375rem] leading-relaxed text-[#d5dde5]">{t('aegis.role')}</p>
                <p className="mt-3 text-[0.9375rem] leading-relaxed text-[#97a4b2]">{t('aegis.next')}</p>
              </div>

              <div className="mt-9 flex flex-wrap gap-3">
                <a
                  href={AEGIS_LINKS.makerRepo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn bg-[#e6ebf0] text-[#1d2a38] hover:bg-white"
                >
                  {t('aegis.makerRepo')}
                  <ArrowUpRight className="h-4 w-4" />
                </a>
                {AEGIS_LINKS.video && (
                  <a
                    href={AEGIS_LINKS.video}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn text-[#e6ebf0] ring-1 ring-inset ring-white/20 hover:bg-white/10"
                  >
                    <Play className="h-4 w-4" />
                    {t('aegis.video')}
                  </a>
                )}
                {AEGIS_LINKS.linkedinPost && (
                  <a
                    href={AEGIS_LINKS.linkedinPost}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn text-[#e6ebf0] ring-1 ring-inset ring-white/20 hover:bg-white/10"
                  >
                    <Linkedin className="h-4 w-4" />
                    {t('aegis.linkedin')}
                  </a>
                )}
                <Link
                  href="/projects/aegis"
                  className="btn text-[#c3cdd7] underline decoration-white/25 underline-offset-4 hover:text-white hover:decoration-white"
                >
                  {t('aegis.details')}
                </Link>
              </div>
            </div>

            {/* Policy cascade: a real hierarchy, so it is numbered and stepped */}
            <div className="lg:pt-10">
              <p className="text-sm text-[#97a4b2]">{t('aegis.cascadeTitle')}</p>
              <ol className="mt-4 space-y-2.5">
                {levels.map((level, i) => (
                  <li
                    key={level.titleKey}
                    style={{ marginLeft: `${i * 1.25}rem`, backgroundColor: ['#355c82', '#40698f', '#4b769c', '#5a84a9'][i] }}
                    className="flex items-baseline gap-4 rounded-2xl px-5 py-4"
                  >
                    <span className="text-sm font-medium tabular-nums text-white/70">{i + 1}</span>
                    <div>
                      <p className="font-semibold text-white">{t(level.titleKey)}</p>
                      <p className="text-sm text-white/75">{t(level.descKey)}</p>
                    </div>
                  </li>
                ))}
              </ol>

              <ul className="mt-8 flex flex-wrap gap-1.5">
                {stack.map((s) => (
                  <li key={s} className="rounded-md bg-white/[0.07] px-2.5 py-1 text-[0.8125rem] text-[#c3cdd7]">
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Results */}
          <dl className="grid grid-cols-2 border-t border-white/10 md:grid-cols-4">
            {stats.map((s, i) => (
              <div
                key={s.labelKey}
                className={`flex flex-col-reverse px-7 py-6 sm:px-10 lg:px-14 ${i % 2 === 1 ? 'border-l border-white/10' : ''} ${
                  i >= 2 ? 'border-t border-white/10 md:border-t-0' : ''
                } ${i === 2 ? 'md:border-l' : ''}`}
              >
                <dt className="mt-1 text-sm text-[#97a4b2]">{t(s.labelKey)}</dt>
                <dd className="text-3xl font-semibold tracking-tight text-white">{t(s.valueKey)}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
