'use client'

import { useLanguage } from '../components/LanguageProvider'
import { PageShell } from '../components/PageShell'

export default function TermsOfUse() {
  const { t } = useLanguage()
  
  return (
    <PageShell currentPath="/terms">
      <div className="site-container max-w-3xl pb-8 pt-16 md:pt-24">
        
        <h1 className="type-page-title mb-10">{t('terms.title')}</h1>
        
        <div className="max-w-[68ch] space-y-8 leading-relaxed text-ink/80">
          <section>
            <h2 className="mb-2 text-lg font-semibold tracking-tight text-ink">{t('terms.introduction')}</h2>
            <p>{t('terms.lastUpdated')} {new Date().toLocaleDateString()}</p>
            <p className="mt-4">
              {t('terms.introText')}
            </p>
          </section>

          <section>
            <h2 className="mb-2 text-lg font-semibold tracking-tight text-ink">{t('terms.contentUsage')}</h2>
            <p>
              {t('terms.contentUsageText')}
            </p>
          </section>

          <section>
            <h2 className="mb-2 text-lg font-semibold tracking-tight text-ink">{t('terms.thirdPartyLinks')}</h2>
            <p>
              {t('terms.thirdPartyLinksText')}
            </p>
          </section>

          <section>
            <h2 className="mb-2 text-lg font-semibold tracking-tight text-ink">{t('terms.changesToTerms')}</h2>
            <p>
              {t('terms.changesToTermsText')}
            </p>
          </section>

          <section>
            <h2 className="mb-2 text-lg font-semibold tracking-tight text-ink">{t('terms.contactSection')}</h2>
            <p>
              {t('terms.contactText')}
            </p>
          </section>
        </div>
      </div>
    </PageShell>
  )
}
