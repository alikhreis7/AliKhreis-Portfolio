'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { useSearchParams, useRouter } from 'next/navigation'
import { ArrowUpRight } from 'lucide-react'
import { PageShell, PageHeader } from '../components/PageShell'
import { useLanguage } from '../components/LanguageProvider'

type Project = {
  slug: string
  titleKey: string
  shortDescKey: string
  categoryKey: string
  image: string
  company?: string
  companyKey?: string
  projectType: 'personal' | 'company' | 'ml' | 'mv' | 'genai'
  isPinned?: boolean
}

const allProjects: Project[] = [
  // PINNED: Aegis (featured)
  {
    slug: 'aegis',
    titleKey: 'proj.aegis.title',
    shortDescKey: 'proj.aegis.shortDesc',
    categoryKey: 'proj.aegis.category',
    image: '/aegis-cover.jpg',
    company: 'Kinaxis',
    projectType: 'genai',
    isPinned: true
  },
  // PINNED: Personal Portfolio - Always First
  {
    slug: 'portfolio',
    titleKey: 'proj.portfolio.title',
    shortDescKey: 'proj.portfolio.shortDesc',
    categoryKey: 'proj.portfolio.category',
    image: '/portfoliopic.jpg',
    projectType: 'personal',
    isPinned: true
  },
  // January 2026 - GenAI & Agents Projects (Newest)
  {
    slug: 'sra-intelligence',
    titleKey: 'proj.sraIntelligence.title',
    shortDescKey: 'proj.sraIntelligence.shortDesc',
    categoryKey: 'proj.sraIntelligence.category',
    image: '/sra-intelligence.jpg',
    company: 'Kinaxis',
    projectType: 'genai'
  },
  {
    slug: 'code-review-agent',
    titleKey: 'proj.codeReviewAgent.title',
    shortDescKey: 'proj.codeReviewAgent.shortDesc',
    categoryKey: 'proj.codeReviewAgent.category',
    image: '/code-review-agent.jpg',
    projectType: 'genai'
  },
  {
    slug: 'genai-policy-agents',
    titleKey: 'proj.policyAgents.title',
    shortDescKey: 'proj.policyAgents.shortDesc',
    categoryKey: 'proj.policyAgents.category',
    image: '/genai-policy-agents.jpg',
    projectType: 'genai'
  },
  {
    slug: 'fair-ai-data',
    titleKey: 'proj.fairAI.title',
    shortDescKey: 'proj.fairAI.shortDesc',
    categoryKey: 'proj.fairAI.category',
    image: '/fair-ai-data.jpg',
    projectType: 'genai'
  },
  // January 2026 - Machine Learning Projects (Newest)
  {
    slug: 'unsupervisedlearning',
    titleKey: 'proj.unsupervisedLearning.title',
    shortDescKey: 'proj.unsupervisedLearning.shortDesc',
    categoryKey: 'proj.unsupervisedLearning.category',
    image: '/unsupervisedlearning.jpg',
    projectType: 'ml'
  },
  {
    slug: 'neuralnetworks',
    titleKey: 'proj.neuralNetworksPower.title',
    shortDescKey: 'proj.neuralNetworksPower.shortDesc',
    categoryKey: 'proj.neuralNetworksPower.category',
    image: '/neuralnetworks.jpg',
    projectType: 'ml'
  },
  {
    slug: 'logisticregression',
    titleKey: 'proj.logisticRegression.title',
    shortDescKey: 'proj.logisticRegression.shortDesc',
    categoryKey: 'proj.logisticRegression.category',
    image: '/logisticregression.jpg',
    projectType: 'ml'
  },
  {
    slug: 'linearregression',
    titleKey: 'proj.linearRegression.title',
    shortDescKey: 'proj.linearRegression.shortDesc',
    categoryKey: 'proj.linearRegression.category',
    image: '/linearregression.jpg',
    projectType: 'ml'
  },
  // January 2026 - Machine Vision Projects (Newest)
  {
    slug: 'mvchallenge',
    titleKey: 'proj.mvChallenge.title',
    shortDescKey: 'proj.mvChallenge.shortDesc',
    categoryKey: 'proj.mvChallenge.category',
    image: '/mvchallenge.jpg',
    projectType: 'mv'
  },
  {
    slug: 'motiondetection',
    titleKey: 'proj.motionDetection.title',
    shortDescKey: 'proj.motionDetection.shortDesc',
    categoryKey: 'proj.motionDetection.category',
    image: '/motiondetection.jpg',
    projectType: 'mv'
  },
  {
    slug: 'edgedetection',
    titleKey: 'proj.edgeDetection.title',
    shortDescKey: 'proj.edgeDetection.shortDesc',
    categoryKey: 'proj.edgeDetection.category',
    image: '/edgedetection.jpg',
    projectType: 'mv'
  },
  {
    slug: 'pinholecamera',
    titleKey: 'proj.pinholecamera.title',
    shortDescKey: 'proj.pinholecamera.shortDesc',
    categoryKey: 'proj.pinholecamera.category',
    image: '/pinholecamera.jpg',
    projectType: 'mv'
  },
  // December 2025
  {
    slug: 'syllabussync',
    titleKey: 'proj.syllabussync.title',
    shortDescKey: 'proj.syllabussync.shortDesc',
    categoryKey: 'proj.syllabussync.category',
    image: '/project1.jpg',
    projectType: 'personal'
  },
  // May-November 2024
  {
    slug: 'agroclimate',
    titleKey: 'proj.agroclimate.title',
    shortDescKey: 'proj.agroclimate.shortDesc',
    categoryKey: 'proj.agroclimate.category',
    image: '/agroclimate.jpg',
    company: 'Agriculture and Agri-Food Canada',
    companyKey: 'exp.aafc.company',
    projectType: 'company'
  },
  // October 2023
  {
    slug: 'calculator',
    titleKey: 'proj.calculator.title',
    shortDescKey: 'proj.calculator.shortDesc',
    categoryKey: 'proj.calculator.category',
    image: '/calculator.jpg',
    projectType: 'personal'
  },
  // May-September 2023
  {
    slug: 'cira',
    titleKey: 'proj.cira.title',
    shortDescKey: 'proj.cira.shortDesc',
    categoryKey: 'proj.cira.category',
    image: '/cira.jpg',
    company: 'CIRA',
    companyKey: 'exp.cira.company',
    projectType: 'company'
  },
  // June 2023
  {
    slug: 'salon',
    titleKey: 'proj.salon.title',
    shortDescKey: 'proj.salon.shortDesc',
    categoryKey: 'proj.salon.category',
    image: '/salon.jpg',
    projectType: 'personal'
  },
  // September 2022 - April 2023
  {
    slug: 'fishingbc',
    titleKey: 'proj.fishingbc.title',
    shortDescKey: 'proj.fishingbc.shortDesc',
    categoryKey: 'proj.fishingbc.category',
    image: '/fishingbc.jpg',
    company: 'Fisheries and Oceans Canada',
    companyKey: 'exp.dfo.company',
    projectType: 'company'
  }
]

export default function Projects() {
  const { t } = useLanguage()
  const searchParams = useSearchParams()
  const router = useRouter()
  
  // Initialize filter directly from URL params (no delay)
  const getInitialFilter = () => {
    const filterParam = searchParams.get('filter')
    if (filterParam && ['all', 'personal', 'company', 'ml', 'mv', 'genai'].includes(filterParam)) {
      return filterParam
    }
    return 'all'
  }
  
  const [projectTypeFilter, setProjectTypeFilter] = useState<string>(getInitialFilter)

  // Sync state when URL changes (for browser back/forward)
  useEffect(() => {
    const filterParam = searchParams.get('filter')
    const newFilter = filterParam && ['all', 'personal', 'company', 'ml', 'mv', 'genai'].includes(filterParam) 
      ? filterParam 
      : 'all'
    if (newFilter !== projectTypeFilter) {
      setProjectTypeFilter(newFilter)
    }
  }, [searchParams, projectTypeFilter])

  // Update URL when filter changes
  const handleFilterChange = (filter: string) => {
    setProjectTypeFilter(filter)
    const newUrl = filter === 'all' ? '/projects' : `/projects?filter=${filter}`
    router.replace(newUrl, { scroll: false })
  }

  // Filter projects but keep pinned portfolio at top
  const filteredProjects = allProjects.filter(project => {
    // Always include pinned projects when showing 'all' or their category
    if (project.isPinned) {
      return projectTypeFilter === 'all' || project.projectType === projectTypeFilter
    }
    // Show projects with company field under both their projectType AND 'company' filter
    if (projectTypeFilter === 'company' && project.company) {
      return true
    }
    return projectTypeFilter === 'all' || project.projectType === projectTypeFilter
  }).sort((a, b) => {
    // Pinned projects always come first
    if (a.isPinned && !b.isPinned) return -1
    if (!a.isPinned && b.isPinned) return 1
    return 0
  })

  const filters = [
    { id: 'all', labelKey: 'projects.allProjects' },
    { id: 'genai', labelKey: 'projects.genaiAgents' },
    { id: 'ml', labelKey: 'projects.machineLearning' },
    { id: 'mv', labelKey: 'projects.machineVision' },
    { id: 'company', labelKey: 'projects.companyProjects' },
    { id: 'personal', labelKey: 'projects.academic' },
  ]

  return (
    <PageShell currentPath="/projects">
      <PageHeader title={t('projects.title')} subtitle={t('projects.subtitle')}>
        <div className="mt-10" role="group" aria-label={t('ui.filterLabel')}>
          <div className="segmented">
            {filters.map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => handleFilterChange(f.id)}
                aria-pressed={projectTypeFilter === f.id}
                className="segmented-item"
              >
                {t(f.labelKey)}
              </button>
            ))}
          </div>
        </div>
      </PageHeader>

      <section className="site-container">
        {filteredProjects.length === 0 ? (
          <p className="py-20 text-center text-muted">{t('projects.noProjects')}</p>
        ) : (
          <ul className="border-t border-line">
            {filteredProjects.map((project) => (
              <li key={project.slug} className="border-b border-line">
                <Link
                  href={`/projects/${project.slug}${projectTypeFilter !== 'all' ? `?from=${projectTypeFilter}` : ''}`}
                  className="group grid grid-cols-[6rem_1fr] items-center gap-5 py-6 sm:grid-cols-[10rem_1fr_auto] sm:gap-8"
                >
                  <div className="overflow-hidden rounded-lg bg-tint">
                    <Image
                      src={project.image}
                      alt=""
                      width={320}
                      height={220}
                      className="aspect-[3/2] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm text-muted">
                      {t(project.categoryKey)}
                      {project.company && (
                        <span className="text-muted/80">, {project.companyKey ? t(project.companyKey) : project.company}</span>
                      )}
                    </p>
                    <h2 className="mt-1 text-lg font-semibold leading-snug tracking-tight group-hover:text-accent sm:text-xl">
                      {t(project.titleKey)}
                    </h2>
                    <p className="mt-1 line-clamp-2 text-[0.9375rem] text-muted">{t(project.shortDescKey)}</p>
                  </div>
                  <ArrowUpRight className="hidden h-5 w-5 text-muted transition-colors group-hover:text-accent sm:block" />
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>
    </PageShell>
  )
}
