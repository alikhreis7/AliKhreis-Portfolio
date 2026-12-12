'use client'

import { useLanguage } from '../components/LanguageProvider'
import { PageShell } from '../components/PageShell'

export default function PrivacyPolicy() {
  const { t } = useLanguage()
  
  return (
    <PageShell currentPath="/privacy">
      <div className="site-container max-w-3xl pb-8 pt-16 md:pt-24">
        
        <h1 className="type-page-title mb-10">{t('privacy.title')}</h1>
        
        <div className="max-w-[68ch] space-y-8 leading-relaxed text-ink/80">
          <section>
            <h2 className="mb-2 text-lg font-semibold tracking-tight text-ink">{t('privacy.introduction')}</h2>
            <p>{t('privacy.lastUpdated')} {new Date().toLocaleDateString()}</p>
            <p className="mt-4">
              {t('privacy.introText')}
            </p>
          </section>

          <section>
            <h2 className="mb-2 text-lg font-semibold tracking-tight text-ink">{t('privacy.infoCollection')}</h2>
            <p>
              {t('privacy.infoCollectionText')}
            </p>
          </section>

          <section>
            <h2 className="mb-2 text-lg font-semibold tracking-tight text-ink">{t('privacy.useOfInfo')}</h2>
            <p>
              {t('privacy.useOfInfoText')}
            </p>
          </section>

          <section>
            <h2 className="mb-2 text-lg font-semibold tracking-tight text-ink">{t('privacy.contactSection')}</h2>
            <p>
              {t('privacy.contactText')}
            </p>
          </section>
        </div>
      </div>
    </PageShell>
  )
}
