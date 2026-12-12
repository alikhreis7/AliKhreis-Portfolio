'use client'

import { Github, Linkedin, Mail, MapPin, FileText } from 'lucide-react'
import { useState } from 'react'
import emailjs from '@emailjs/browser'
import { PageShell, PageHeader } from '../components/PageShell'
import { useLanguage } from '../components/LanguageProvider'

export default function Contact() {
  const { t } = useLanguage()
  const [email, setEmail] = useState('')
  const [name, setName] = useState('')
  const [message, setMessage] = useState('')
  const [emailError, setEmailError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitSuccess, setSubmitSuccess] = useState(false)
  const [submitError, setSubmitError] = useState('')

  const validateEmail = (value: string) => {
    if (!value) {
      setEmailError(t('contact.invalidEmail'))
      return false
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(value)) {
      setEmailError(t('contact.invalidEmail'))
      return false
    }
    setEmailError('')
    return true
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    // Validate all fields
    if (!name.trim()) {
      setSubmitError(t('contact.nameRequired'))
      return
    }
    if (!validateEmail(email)) return
    if (!message.trim()) {
      setSubmitError(t('contact.messageRequired'))
      return
    }

    setIsSubmitting(true)
    setSubmitError('')

    try {
      const templateParams = {
        from_name: name,
        from_email: email,
        message: message,
        to_name: 'Ali Khries',
      }

      await emailjs.send(
        'service_pxm4vry',
        'template_zrzpglu',
        templateParams,
        'BW12oiGgE44xMbpFa'
      )
      
      // Clear form and show success
      setName('')
      setEmail('')
      setMessage('')
      setSubmitSuccess(true)
      
      setTimeout(() => {
        setSubmitSuccess(false)
      }, 5000)
    } catch (error) {
      console.error('Error submitting form:', error)
      setSubmitError(t('contact.failed'))
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <PageShell currentPath="/contact" compactFooter>
      <PageHeader title={t('contact.title')} subtitle={t('contact.subtitle')} />

      <section className="site-container grid gap-14 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
        {/* Direct details */}
        <div>
          <ul className="space-y-5">
            <li className="flex items-start gap-3">
              <Mail className="mt-1 h-4 w-4 text-muted" />
              <div>
                <p className="text-sm text-muted">{t('contact.email')}</p>
                <a href="mailto:alikhreis12@gmail.com" className="text-link">alikhreis12@gmail.com</a>
              </div>
            </li>
            <li className="flex items-start gap-3">
              <MapPin className="mt-1 h-4 w-4 text-muted" />
              <div>
                <p className="text-sm text-muted">{t('projectDetail.location')}</p>
                <p className="font-medium">{t('contact.location')}</p>
              </div>
            </li>
          </ul>

          <div className="mt-10 border-t border-line pt-8">
            <p className="text-sm text-muted">{t('ui.elsewhere')}</p>
            <ul className="mt-3 space-y-2.5">
              <li>
                <a href="https://www.linkedin.com/in/alikhreis/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2.5 hover:text-accent">
                  <Linkedin className="h-4 w-4 text-muted" /> LinkedIn
                </a>
              </li>
              <li>
                <a href="https://github.com/alikhreis7" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2.5 hover:text-accent">
                  <Github className="h-4 w-4 text-muted" /> GitHub
                </a>
              </li>
              <li>
                <a href="/Ali-K-Resume.pdf" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2.5 hover:text-accent">
                  <FileText className="h-4 w-4 text-muted" /> {t('common.downloadResume')}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Form */}
        <form className="panel space-y-5 p-6 md:p-8" onSubmit={handleSubmit} noValidate>
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="name" className="mb-2 block text-sm font-medium">{t('contact.name')}</label>
              <input
                type="text"
                id="name"
                autoComplete="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="field"
              />
            </div>
            <div>
              <label htmlFor="email" className="mb-2 block text-sm font-medium">{t('contact.email')}</label>
              <input
                type="email"
                id="email"
                autoComplete="email"
                value={email}
                aria-invalid={!!emailError}
                aria-describedby={emailError ? 'email-error' : undefined}
                onChange={(e) => {
                  setEmail(e.target.value)
                  if (emailError) validateEmail(e.target.value)
                }}
                onBlur={(e) => validateEmail(e.target.value)}
                className={`field ${emailError ? '!shadow-[inset_0_0_0_1.5px_#b4483c]' : ''}`}
              />
              {emailError && (
                <p id="email-error" className="mt-2 text-sm text-[#b4483c] dark:text-[#e59a8f]">{emailError}</p>
              )}
            </div>
          </div>

          <div>
            <label htmlFor="message" className="mb-2 block text-sm font-medium">{t('contact.message')}</label>
            <textarea
              id="message"
              rows={7}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="field resize-y"
            />
          </div>

          <div className="flex flex-wrap items-center gap-4 pt-1">
            <button type="submit" disabled={isSubmitting} className="btn-primary disabled:cursor-not-allowed disabled:opacity-60">
              {isSubmitting ? t('contact.sending') : t('contact.send')}
            </button>
            <div aria-live="polite" className="text-sm">
              {submitSuccess && <p className="text-[#3f7a5a] dark:text-[#8fc4a5]">{t('contact.thankYou')}</p>}
              {submitError && <p className="text-[#b4483c] dark:text-[#e59a8f]">{submitError}</p>}
            </div>
          </div>
        </form>
      </section>
    </PageShell>
  )
}
