'use client'

import Link from 'next/link'
import Image from 'next/image'
import { Github, Linkedin, Mail, FileText, ArrowUpRight } from 'lucide-react'
import { PageShell } from './components/PageShell'
import { useLanguage } from './components/LanguageProvider'
import { AegisFeature } from './components/AegisFeature'

const toolGroups = [
  {
    labelKey: 'ui.languages',
    items: ['Python', 'TypeScript', 'JavaScript', 'Java', 'C++', 'SQL', 'MATLAB', 'R', 'Bash', 'HTML/CSS'],
  },
  {
    labelKey: 'ui.aiData',
    items: ['PyTorch', 'TensorFlow', 'Scikit-learn', 'Keras', 'NumPy', 'Pandas', 'OpenCV', 'Hugging Face', 'LangChain', 'OpenAI API'],
  },
  {
    labelKey: 'ui.platforms',
    items: ['React', 'Next.js', 'Node.js', 'Spring Boot', 'PostgreSQL', 'MongoDB', 'Docker', 'AWS', 'Git', 'Vercel', 'ServiceNow', 'Atlassian'],
  },
]

const expertise = [
  { titleKey: 'expertise.ml', items: ['TensorFlow & PyTorch', 'Scikit-learn', 'Data Science', 'Model Training'] },
  { titleKey: 'expertise.backend', items: ['Java', 'Python', 'Node.js', 'Server Architecture'] },
  { titleKey: 'expertise.apis', items: ['Node.js', 'RESTful APIs', 'GraphQL', 'Database Design'] },
  { titleKey: 'expertise.frontend', items: ['React & Next.js', 'TypeScript', 'Modern CSS', 'Web Animation'] },
  { titleKey: 'expertise.devops', items: ['Web Performance', 'CI/CD', 'Docker', 'AWS'] },
  { titleKey: 'expertise.cybersecurity', items: ['Network Security', 'Encryption & Cryptography', 'Vulnerability Assessment', 'Security Protocols'] },
]

const recentProjects = [
  { slug: 'sra-intelligence', titleKey: 'proj.sraIntelligence.title', descKey: 'proj.sraIntelligence.shortDesc', categoryKey: 'proj.sraIntelligence.category', image: '/sra-intelligence.jpg' },
  { slug: 'code-review-agent', titleKey: 'proj.codeReviewAgent.title', descKey: 'proj.codeReviewAgent.shortDesc', categoryKey: 'proj.codeReviewAgent.category', image: '/code-review-agent.jpg' },
  { slug: 'agroclimate', titleKey: 'proj.agroclimate.title', descKey: 'proj.agroclimate.shortDesc', categoryKey: 'proj.agroclimate.category', image: '/agroclimate.jpg' },
]

const pastEmployers = [
  { logo: '/aafc-logo.png', titleKey: 'exp.aafc.title', short: 'AAFC', years: '2024' },
  { logo: '/cira-logo.png', titleKey: 'exp.cira.title', short: 'CIRA', years: '2023' },
  { logo: '/dfo-logo.png', titleKey: 'exp.dfo.title', short: 'DFO', years: '2022–23' },
  { logo: '/esdc-logo.png', titleKey: 'exp.esdc.title', short: 'ESDC', years: '2022' },
]

function CompanyLogo({ src, size = 'md' }: { src: string; size?: 'sm' | 'md' }) {
  const box = size === 'sm' ? 'h-9 w-9 rounded-lg' : 'h-11 w-11 rounded-xl'
  const img = size === 'sm' ? 26 : 32
  return (
    <span className={`flex flex-shrink-0 items-center justify-center overflow-hidden bg-white ring-1 ring-line ${box}`}>
      <Image src={src} alt="" width={img} height={img} className="h-[78%] w-[78%] object-contain" />
    </span>
  )
}

export default function Portfolio() {
  const { t } = useLanguage()

  return (
    <PageShell currentPath="/">
      {/* Hero */}
      <section className="site-container grid gap-12 pb-20 pt-14 md:pt-20 lg:grid-cols-[1.35fr_1fr] lg:items-end lg:gap-16 lg:pb-28 lg:pt-24">
        <div>
          <h1 className="type-display settle">Ali Khreis</h1>
          <p className="settle settle-delay-1 mt-6 text-xl font-medium tracking-tight text-ink md:text-2xl">
            {t('hero.subtitle')}
          </p>
          <p className="settle settle-delay-1 type-lede mt-4 max-w-xl">{t('about.subtitle')}</p>

          <div className="settle settle-delay-2 mt-9 flex flex-wrap items-center gap-3">
            <Link href="/projects" className="btn-primary">{t('hero.viewWork')}</Link>
            <a href="/Ali-K-Resume.pdf" target="_blank" rel="noopener noreferrer" className="btn-quiet">
              <FileText className="h-4 w-4" />
              {t('common.downloadResume')}
            </a>
            <span className="ml-1 flex items-center">
              <a href="https://github.com/alikhreis7" target="_blank" rel="noopener noreferrer" className="icon-btn" aria-label="GitHub">
                <Github className="h-5 w-5" />
              </a>
              <a href="https://www.linkedin.com/in/alikhreis/" target="_blank" rel="noopener noreferrer" className="icon-btn" aria-label="LinkedIn">
                <Linkedin className="h-5 w-5" />
              </a>
              <a href="mailto:alikhreis12@gmail.com" className="icon-btn" aria-label="Email">
                <Mail className="h-5 w-5" />
              </a>
            </span>
          </div>
        </div>

        {/* At a glance */}
        <dl className="settle settle-delay-3 divide-y divide-bg/80 overflow-hidden rounded-[22px] bg-tint">
          <div className="p-6">
            <dt className="text-sm text-muted">{t('ui.now')}</dt>
            <dd className="mt-2 flex items-center gap-3.5">
              <CompanyLogo src="/kinaxis-logo.png" />
              <div>
                <span className="text-lg font-semibold tracking-tight">Kinaxis</span>
                <p className="text-muted">{t('exp.kinaxis.title')}</p>
              </div>
            </dd>
          </div>
          <div className="p-6">
            <dt className="text-sm text-muted">{t('ui.education')}</dt>
            <dd className="mt-2 flex items-center gap-3.5">
              <CompanyLogo src="/uottawa-logo.png" />
              <div>
                <span className="text-lg font-semibold tracking-tight">{t('about.uottawa')}</span>
                <p className="text-muted">{t('about.mengECE')} ({t('about.appliedAI')}), BASc</p>
              </div>
            </dd>
          </div>
          <div className="p-6">
            <dt className="text-sm text-muted">{t('ui.focus')}</dt>
            <dd className="mt-1">
              <span className="text-lg font-semibold tracking-tight">{t('expertise.ml')}</span>
              <p className="text-muted">{t('ui.basedIn')}</p>
            </dd>
          </div>
        </dl>
      </section>

      {/* About */}
      <section id="about-me" className="border-t border-line">
        <div className="site-container grid gap-10 py-20 md:grid-cols-[1fr_2fr] md:gap-16 lg:py-24">
          <h2 className="type-section">{t('about.title')}</h2>
          <div>
            <div className="max-w-[62ch] space-y-5 text-[1.0625rem] leading-relaxed">
              <p>{t('about.currentRole')}</p>
              <p className="text-muted">{t('about.passion')}</p>
            </div>

            <dl className="mt-12 grid overflow-hidden rounded-2xl bg-tint sm:grid-cols-2">
              <div className="p-6 sm:border-r sm:border-bg/70">
                <dt className="text-sm text-muted">{t('about.currentRoleLabel')}</dt>
                <dd className="mt-2.5">
                  <div className="flex items-center gap-3">
                    <CompanyLogo src="/kinaxis-logo.png" size="sm" />
                    <div className="leading-tight">
                      <span className="font-semibold">Kinaxis</span>
                      <p className="text-sm text-muted">{t('about.roleTitle')}</p>
                    </div>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-ink/75">{t('about.kinaxisDesc')}</p>
                </dd>
              </div>
              <div className="border-t border-bg/70 p-6 sm:border-t-0">
                <dt className="text-sm text-muted">{t('about.education')}</dt>
                <dd className="mt-2.5">
                  <div className="flex items-center gap-3">
                    <CompanyLogo src="/uottawa-logo.png" size="sm" />
                    <div className="leading-tight">
                      <span className="font-semibold">{t('about.uottawa')}</span>
                      <p className="text-sm text-muted">{t('about.mengECE')}, BASc</p>
                    </div>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-ink/75">
                    {t('about.appliedAI')}
                  </p>
                </dd>
              </div>
              <div className="border-t border-bg/70 p-6 sm:border-r">
                <dt className="text-sm text-muted">{t('about.coursework')}</dt>
                <dd className="mt-1.5">
                  <span className="font-semibold">{t('about.advancedCourses')}</span>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink/75">
                    {t('about.deepLearning')}, {t('about.reinforcementLearning')}, {t('about.cybersecurityAI')}
                  </p>
                </dd>
              </div>
              <div className="border-t border-bg/70 p-6">
                <dt className="text-sm text-muted">{t('ui.focus')}</dt>
                <dd className="mt-1.5">
                  <span className="font-semibold">{t('expertise.ml')}</span>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink/75">
                    {t('expertise.backend')}, {t('expertise.cybersecurity')}
                  </p>
                </dd>
              </div>
            </dl>

            <div className="mt-10">
              <div className="flex flex-wrap items-baseline justify-between gap-3">
                <h3 className="font-semibold tracking-tight">{t('ui.previously')}</h3>
                <Link href="/experience" className="text-link text-sm">{t('ui.fullExperience')}</Link>
              </div>
              <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                {pastEmployers.map((c) => (
                  <li key={c.short}>
                    <Link href="/experience" className="flex items-center gap-3 rounded-xl p-2 -m-2 transition-colors hover:bg-tint">
                      <CompanyLogo src={c.logo} size="sm" />
                      <div className="min-w-0 leading-tight">
                        <p className="text-[0.9375rem] font-medium">{t(c.titleKey)}</p>
                        <p className="text-sm text-muted">{c.short}, {c.years}</p>
                      </div>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <AegisFeature />

      {/* Recent projects */}
      <section className="border-t border-line">
        <div className="site-container py-20 lg:py-24">
          <div className="flex flex-wrap items-baseline justify-between gap-4">
            <h2 className="type-section">{t('ui.selectedWork')}</h2>
            <Link href="/projects" className="text-link">{t('ui.allProjects')}</Link>
          </div>

          <ul className="mt-10 grid gap-x-8 gap-y-12 md:grid-cols-3">
            {recentProjects.map((p) => (
              <li key={p.slug}>
                <Link href={`/projects/${p.slug}`} className="group block">
                  <div className="overflow-hidden rounded-xl bg-tint">
                    <Image
                      src={p.image}
                      alt=""
                      width={640}
                      height={420}
                      className="aspect-[3/2] w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                    />
                  </div>
                  <p className="mt-4 text-sm text-muted">{t(p.categoryKey)}</p>
                  <h3 className="mt-1 flex items-start justify-between gap-3 text-lg font-semibold leading-snug tracking-tight">
                    <span className="group-hover:text-accent">{t(p.titleKey)}</span>
                    <ArrowUpRight className="mt-1 h-4 w-4 flex-shrink-0 text-muted transition-colors group-hover:text-accent" />
                  </h3>
                  <p className="mt-2 text-[0.9375rem] leading-relaxed text-muted">{t(p.descKey)}</p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Expertise and tools */}
      <section className="border-t border-line">
        <div className="site-container grid gap-10 py-20 md:grid-cols-[1fr_2fr] md:gap-16 lg:py-24">
          <h2 className="type-section">{t('expertise.title')}</h2>
          <div>
            <div className="grid grid-cols-2 gap-x-8 gap-y-9 lg:grid-cols-3">
              {expertise.map((area) => (
                <div key={area.titleKey}>
                  <h3 className="font-semibold tracking-tight">{t(area.titleKey)}</h3>
                  <ul className="mt-2.5 space-y-1.5 text-[0.9375rem] text-muted">
                    {area.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div className="mt-14 rounded-2xl bg-sage/70 p-6 md:p-8">
              <h3 className="font-semibold tracking-tight">{t('ui.toolsHeading')}</h3>
              <div className="mt-5 space-y-5">
                {toolGroups.map((group) => (
                  <div key={group.labelKey} className="grid gap-2.5 md:grid-cols-[9rem_1fr] md:gap-6">
                    <p className="pt-1 text-sm text-muted">{t(group.labelKey)}</p>
                    <ul className="flex flex-wrap gap-1.5">
                      {group.items.map((item) => (
                        <li key={item} className="chip bg-surface/80">{item}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  )
}
