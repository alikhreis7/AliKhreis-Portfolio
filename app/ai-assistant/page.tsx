'use client'

import { useState, useEffect } from 'react'
import { MessageSquare, Zap, Brain, ArrowUp } from 'lucide-react'
import { PageShell, PageHeader } from '../components/PageShell'
import { useLanguage } from '../components/LanguageProvider'

const demoMessages = [
  { role: 'user', messageKey: 'aiAssistant.demo.q1' },
  { role: 'assistant', messageKey: 'aiAssistant.demo.a1' },
  { role: 'user', messageKey: 'aiAssistant.demo.q2' },
  { role: 'assistant', messageKey: 'aiAssistant.demo.a2' },
  { role: 'user', messageKey: 'aiAssistant.demo.q3' },
  { role: 'assistant', messageKey: 'aiAssistant.demo.a3' },
]

export default function AIAssistantPage() {
  const { t } = useLanguage()
  const [currentMessageIndex, setCurrentMessageIndex] = useState(0)
  const [isTyping, setIsTyping] = useState(false)
  const [displayedMessages, setDisplayedMessages] = useState<typeof demoMessages>([])
  const [inputValue, setInputValue] = useState('')

  // Auto-play demo conversation
  useEffect(() => {
    if (currentMessageIndex >= demoMessages.length) {
      // Reset after a pause
      const resetTimeout = setTimeout(() => {
        setDisplayedMessages([])
        setCurrentMessageIndex(0)
      }, 5000)
      return () => clearTimeout(resetTimeout)
    }

    const currentMessage = demoMessages[currentMessageIndex]
    
    if (currentMessage.role === 'assistant') {
      setIsTyping(true)
      const typingTimeout = setTimeout(() => {
        setIsTyping(false)
        setDisplayedMessages(prev => [...prev, currentMessage])
        setCurrentMessageIndex(prev => prev + 1)
      }, 1500)
      return () => clearTimeout(typingTimeout)
    } else {
      const messageTimeout = setTimeout(() => {
        setDisplayedMessages(prev => [...prev, currentMessage])
        setCurrentMessageIndex(prev => prev + 1)
      }, 1000)
      return () => clearTimeout(messageTimeout)
    }
  }, [currentMessageIndex])

  const features = [
    { icon: Brain, titleKey: 'aiAssistant.feature1Title', descKey: 'aiAssistant.feature1Desc' },
    { icon: Zap, titleKey: 'aiAssistant.feature2Title', descKey: 'aiAssistant.feature2Desc' },
    { icon: MessageSquare, titleKey: 'aiAssistant.feature3Title', descKey: 'aiAssistant.feature3Desc' },
  ]

  return (
    <PageShell currentPath="/ai-assistant">
      <PageHeader title={t('aiAssistant.title')} subtitle={t('aiAssistant.subtitle')}>
        <p className="mt-6 inline-flex items-center gap-2 rounded-md bg-accent-soft px-2.5 py-1 text-sm text-ink/80">
          <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden />
          {t('aiAssistant.comingSoon')}
        </p>
      </PageHeader>

      <section className="site-container grid gap-14 lg:grid-cols-[1.3fr_1fr] lg:gap-20">
        {/* Preview chat */}
        <div className="panel overflow-hidden">
          <div className="flex items-center justify-between border-b border-line px-5 py-4">
            <div>
              <p className="font-semibold">{t('aiAssistant.chatTitle')}</p>
              <p className="text-sm text-muted">{t('aiAssistant.chatStatus')}</p>
            </div>
          </div>

          <div className="h-80 space-y-3 overflow-y-auto bg-bg/40 p-5" aria-live="polite">
            {displayedMessages.map((message, index) => (
              <div key={index} className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <p
                  className={`max-w-[80%] rounded-2xl px-4 py-2.5 text-[0.9375rem] leading-relaxed ${
                    message.role === 'user'
                      ? 'rounded-br-md bg-ink text-bg'
                      : 'rounded-bl-md bg-surface text-ink ring-1 ring-line'
                  }`}
                >
                  {t(message.messageKey)}
                </p>
              </div>
            ))}
            {isTyping && (
              <div className="flex justify-start">
                <div className="flex gap-1 rounded-2xl rounded-bl-md bg-surface px-4 py-3.5 ring-1 ring-line" aria-label="Typing">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-muted" />
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-muted [animation-delay:150ms]" />
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-muted [animation-delay:300ms]" />
                </div>
              </div>
            )}
          </div>

          <div className="flex items-center gap-3 border-t border-line p-4">
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder={t('aiAssistant.inputPlaceholder')}
              disabled
              aria-label={t('aiAssistant.inputPlaceholder')}
              className="field cursor-not-allowed opacity-70"
            />
            <button disabled className="icon-btn flex-shrink-0 cursor-not-allowed bg-ink/10" aria-label="Send">
              <ArrowUp className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* What to expect */}
        <div>
          <h2 className="type-section">{t('aiAssistant.featuresTitle')}</h2>
          <ul className="mt-8 space-y-7">
            {features.map((feature) => (
              <li key={feature.titleKey} className="flex gap-4">
                <span className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg bg-tint text-accent">
                  <feature.icon className="h-[18px] w-[18px]" />
                </span>
                <div>
                  <h3 className="font-semibold">{t(feature.titleKey)}</h3>
                  <p className="mt-1 text-[0.9375rem] leading-relaxed text-muted">{t(feature.descKey)}</p>
                </div>
              </li>
            ))}
          </ul>

          <div className="mt-12 border-t border-line pt-8">
            <div className="flex items-baseline justify-between text-sm">
              <p className="font-medium">{t('aiAssistant.progressLabel')}</p>
              <p className="text-muted">35%</p>
            </div>
            <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-tint">
              <div className="h-full w-[35%] rounded-full bg-accent" />
            </div>
            <p className="mt-3 text-sm text-muted">{t('aiAssistant.progressText')}</p>
          </div>
        </div>
      </section>
    </PageShell>
  )
}
