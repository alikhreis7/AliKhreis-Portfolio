'use client'

import Link from 'next/link'
import Image from 'next/image'
import { Building2, ArrowUpRight } from 'lucide-react'
import { PageShell, PageHeader } from '../components/PageShell'
import { useLanguage } from '../components/LanguageProvider'

type Experience = {
  id: string
  titleKey: string
  companyKey: string
  companyLogo?: string
  location: string
  startDate: string
  endDateKey: string
  isCurrent: boolean
  isCoop?: boolean
  isMEng?: boolean
  descriptionKey: string
  highlightKeys: string[]
  technologies: string[]
  linkedProject?: {
    slug: string
    titleKey: string
  }
}

const experiences: Experience[] = [
  {
    id: '1',
    titleKey: 'exp.kinaxis.title',
    companyKey: 'exp.kinaxis.company',
    companyLogo: '/kinaxis-logo.png',
    location: 'Ottawa, CA',
    startDate: 'May 2025',
    endDateKey: 'common.present',
    isCurrent: true,
    isMEng: true,
    descriptionKey: 'exp.kinaxis.description',
    highlightKeys: [
      'exp.kinaxis.highlight1',
      'exp.kinaxis.highlight2',
      'exp.kinaxis.highlight3',
      'exp.kinaxis.highlight4'
    ],
    technologies: ['Microsoft 365 Copilot', 'Power Platform', 'Azure', 'Python', 'LLM/AI', 'ServiceNow', 'Atlassian'],
    linkedProject: {
      slug: 'sra-intelligence',
      titleKey: 'proj.sraIntelligence.title'
    }
  },
  {
    id: '2',
    titleKey: 'exp.aafc.title',
    companyKey: 'exp.aafc.company',
    companyLogo: '/aafc-logo.png',
    location: 'Ottawa, CA',
    startDate: 'May 2024',
    endDateKey: 'November 2024',
    isCurrent: false,
    isCoop: true,
    descriptionKey: 'exp.aafc.description',
    highlightKeys: [
      'exp.aafc.highlight1',
      'exp.aafc.highlight2',
      'exp.aafc.highlight3',
      'exp.aafc.highlight4'
    ],
    technologies: ['Python', 'SQL', 'JavaScript', 'React', 'ArcGIS', 'Survey123'],
    linkedProject: {
      slug: 'agroclimate',
      titleKey: 'proj.agroclimate.title'
    }
  },
  {
    id: '3',
    titleKey: 'exp.cira.title',
    companyKey: 'exp.cira.company',
    companyLogo: '/cira-logo.png',
    location: 'Ottawa, CA',
    startDate: 'May 2023',
    endDateKey: 'September 2023',
    isCurrent: false,
    isCoop: true,
    descriptionKey: 'exp.cira.description',
    highlightKeys: [
      'exp.cira.highlight1',
      'exp.cira.highlight2',
      'exp.cira.highlight3',
      'exp.cira.highlight4'
    ],
    technologies: ['React', 'TypeScript', 'Python', 'SQL', 'Agile', 'Browser Extensions'],
    linkedProject: {
      slug: 'cira',
      titleKey: 'proj.cira.title'
    }
  },
  {
    id: '4',
    titleKey: 'exp.dfo.title',
    companyKey: 'exp.dfo.company',
    companyLogo: '/dfo-logo.png',
    location: 'Ottawa, CA',
    startDate: 'September 2022',
    endDateKey: 'April 2023',
    isCurrent: false,
    isCoop: true,
    descriptionKey: 'exp.dfo.description',
    highlightKeys: [
      'exp.dfo.highlight1',
      'exp.dfo.highlight2',
      'exp.dfo.highlight3',
      'exp.dfo.highlight4'
    ],
    technologies: ['Java', 'Spring Boot', 'TypeScript', 'JavaScript', 'SQL', 'Oracle'],
    linkedProject: {
      slug: 'fishingbc',
      titleKey: 'proj.fishingbc.title'
    }
  },
  {
    id: '5',
    titleKey: 'exp.esdc.title',
    companyKey: 'exp.esdc.company',
    companyLogo: '/esdc-logo.png',
    location: 'Gatineau, CA',
    startDate: 'January 2022',
    endDateKey: 'August 2022',
    isCurrent: false,
    isCoop: true,
    descriptionKey: 'exp.esdc.description',
    highlightKeys: [
      'exp.esdc.highlight1',
      'exp.esdc.highlight2',
      'exp.esdc.highlight3'
    ],
    technologies: ['Power BI', 'TeamMate', 'ITSG-33', 'NIST', 'Data Analysis', 'Auditing']
  }
]

export default function ExperiencePage() {
  const { t } = useLanguage()

  return (
    <PageShell currentPath="/experience">
      <PageHeader title={t('experience.title')} subtitle={t('experience.subtitle')} />

      <section className="site-container">
        <ol className="border-t border-line">
          {experiences.map((exp) => (
            <li
              key={exp.id}
              className="grid gap-6 border-b border-line py-12 md:grid-cols-[13rem_1fr] md:gap-12 lg:grid-cols-[16rem_1fr]"
            >
              {/* Dates and context */}
              <div className="text-sm">
                <p className="font-medium text-ink">
                  {exp.startDate} – {exp.isCurrent ? t(exp.endDateKey) : exp.endDateKey}
                </p>
                <p className="mt-1 text-muted">{exp.location}</p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {exp.isCurrent && (
                    <span className="inline-flex items-center gap-1.5 rounded-md bg-sage px-2 py-1 text-xs text-ink/80">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#4f8a6a]" aria-hidden />
                      {t('experience.current')}
                    </span>
                  )}
                  {exp.isMEng && <span className="chip text-xs">MEng ECE (AI/ML)</span>}
                  {exp.isCoop && <span className="chip text-xs">BASc SEG co-op</span>}
                </div>
              </div>

              {/* Role */}
              <div className="max-w-[68ch]">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center overflow-hidden rounded-xl bg-white ring-1 ring-line">
                    {exp.companyLogo ? (
                      <Image src={exp.companyLogo} alt="" width={36} height={36} className="object-contain" />
                    ) : (
                      <Building2 className="h-5 w-5 text-muted" />
                    )}
                  </div>
                  <div>
                    <h2 className="text-xl font-semibold leading-snug tracking-tight">{t(exp.titleKey)}</h2>
                    <p className="text-muted">{t(exp.companyKey)}</p>
                  </div>
                </div>

                <p className="mt-5 leading-relaxed">{t(exp.descriptionKey)}</p>

                <ul className="mt-4 space-y-2 text-[0.9375rem] leading-relaxed text-muted">
                  {exp.highlightKeys.map((highlightKey) => (
                    <li key={highlightKey} className="relative pl-5">
                      <span className="absolute left-0 top-[0.7em] h-px w-2.5 bg-muted/60" aria-hidden />
                      {t(highlightKey)}
                    </li>
                  ))}
                </ul>

                <ul className="mt-5 flex flex-wrap gap-1.5">
                  {exp.technologies.map((tech) => (
                    <li key={tech} className="chip">{tech}</li>
                  ))}
                </ul>

                {exp.linkedProject && (
                  <Link
                    href={`/projects/${exp.linkedProject.slug}?from=experience`}
                    className="group mt-6 inline-flex items-center gap-1.5 text-[0.9375rem] font-medium text-accent"
                  >
                    <span className="underline decoration-accent/30 underline-offset-4 group-hover:decoration-accent">
                      {t('experience.viewProject')} {t(exp.linkedProject.titleKey)}
                    </span>
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                )}
              </div>
            </li>
          ))}
        </ol>
      </section>
    </PageShell>
  )
}
