'use client'

import Link from 'next/link'
import Image from 'next/image'
import { Github, Globe, ArrowLeft, ArrowUpRight } from 'lucide-react'
import { projectsData } from '../projectsData'
import { useParams, useSearchParams } from 'next/navigation'
import { PageShell } from '../../components/PageShell'
import { useLanguage } from '../../components/LanguageProvider'

export default function ProjectDetail() {
  const { t } = useLanguage()
  const { slug } = useParams()
  const searchParams = useSearchParams()
  const fromParam = searchParams.get('from')
  const project = projectsData[slug as keyof typeof projectsData]

  // Build back URL based on where user came from
  const isFromExperience = fromParam === 'experience'
  const backUrl = isFromExperience 
    ? '/experience' 
    : fromParam 
      ? `/projects?filter=${fromParam}` 
      : '/projects'
  const backText = isFromExperience ? t('projectDetail.backToExperience') : t('projectDetail.backToProjects')

  const currentPath = isFromExperience ? '/experience' : '/projects'

  if (!project) {
    return (
      <PageShell currentPath={currentPath}>
        <div className="site-container py-32">
          <h1 className="type-page-title">Project not found</h1>
          <Link href="/projects" className="text-link mt-6 inline-block">{t('projectDetail.backToProjects')}</Link>
        </div>
      </PageShell>
    )
  }

  const facts = [
    { labelKey: 'projectDetail.releaseDate', value: project.releaseDate },
    { labelKey: 'projectDetail.location', value: project.location },
    { labelKey: 'projectDetail.client', value: t(project.clientKey) },
    { labelKey: 'projectDetail.category', value: t(project.categoryKey) },
  ]

  return (
    <PageShell currentPath={currentPath}>
      <div className="site-container pt-10 md:pt-14">
        <Link href={backUrl} className="inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-ink">
          <ArrowLeft className="h-4 w-4" />
          {backText}
        </Link>
      </div>

      <article className="site-container pt-8">
        <header className="max-w-3xl">
          <h1 className="type-page-title">{t(project.titleKey)}</h1>
          <p className="type-lede mt-4">{t(project.descriptionKey)}</p>
        </header>

        <dl className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-2xl bg-line md:grid-cols-4">
          {facts.map((f) => (
            <div key={f.labelKey} className="bg-surface px-5 py-4">
              <dt className="text-sm text-muted">{t(f.labelKey)}</dt>
              <dd className="mt-1 font-medium">{f.value}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-14 grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
          {/* Images */}
          <div className="space-y-4">
            <div className="overflow-hidden rounded-2xl bg-tint">
              <Image
                src={project.image}
                alt={t(project.titleKey)}
                width={1200}
                height={900}
                className="w-full object-cover"
              />
            </div>
            {project.additionalImages && project.additionalImages.length > 0 && (
              <div className="grid grid-cols-2 gap-4">
                {project.additionalImages.map((img, index) => (
                  <div key={img} className="overflow-hidden rounded-xl bg-tint">
                    <Image
                      src={img}
                      alt={`${t(project.titleKey)}, image ${index + 2}`}
                      width={600}
                      height={600}
                      className="aspect-square w-full object-cover"
                    />
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Details */}
          <div className="max-w-[62ch]">
            <p className="text-[1.0625rem] leading-relaxed">{t(project.longDescriptionKey)}</p>

            {project.featuresKeys?.length > 0 && (
              <section className="mt-10">
                <h2 className="text-lg font-semibold tracking-tight">{t('projectDetail.keyFeatures')}</h2>
                <ul className="mt-4 space-y-2.5 leading-relaxed text-muted">
                  {project.featuresKeys.map((featureKey) => (
                    <li key={featureKey} className="relative pl-5">
                      <span className="absolute left-0 top-[0.75em] h-px w-2.5 bg-muted/60" aria-hidden />
                      {t(featureKey)}
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {project.technologies?.length > 0 && (
              <section className="mt-10">
                <h2 className="text-lg font-semibold tracking-tight">{t('projectDetail.technologiesUsed')}</h2>
                <ul className="mt-4 flex flex-wrap gap-1.5">
                  {project.technologies.map((tech) => (
                    <li key={tech} className="chip">{tech}</li>
                  ))}
                </ul>
              </section>
            )}

            {!!(project.githubUrl || project.websiteUrl || project.links?.length) && (
              <div className="mt-10 flex flex-wrap gap-3">
                {project.links?.map((link, i) => (
                  <a
                    key={link.url}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={i === 0 ? 'btn-primary' : 'btn-quiet'}
                  >
                    {t(link.labelKey)}
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                ))}
                {project.githubUrl && (
                  <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="btn-primary">
                    <Github className="h-4 w-4" />
                    {t('projectDetail.viewOnGithub')}
                  </a>
                )}
                {project.websiteUrl && (
                  <a href={project.websiteUrl} target="_blank" rel="noopener noreferrer" className="btn-quiet">
                    <Globe className="h-4 w-4" />
                    {t('projectDetail.visitWebsite')}
                  </a>
                )}
              </div>
            )}
          </div>
        </div>
      </article>
    </PageShell>
  )
}
