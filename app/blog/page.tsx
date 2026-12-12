'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { ArrowUpRight, FileText } from 'lucide-react'
import { PageShell, PageHeader } from '../components/PageShell'
import { useLanguage } from '../components/LanguageProvider'

// Define the Post type to fix type errors
type Post = {
  id: string;
  title: string;
  date: string;
  description: string;
  cover: string | null;
  slug: string;
}

type ErrorResponse = {
  error: string;
  message?: string;
  code?: string;
  status?: number;
}

export default function Blog() {
  const { t } = useLanguage()
  const [posts, setPosts] = useState<Post[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [errorDetails, setErrorDetails] = useState<string | null>(null)
  const [activeTab, setActiveTab] = useState<'blogs' | 'research'>('research')

  // Categorize posts - default to Blogs, only mark as Research if explicitly research-focused
  // Notion posts are integrated and default to Blogs unless clearly research-oriented
  const isResearchPost = (post: Post) => {
    // Only categorize as research if title explicitly contains research-focused terms
    const researchKeywords = ['research paper', 'research study', 'academic research', 'scientific study', 'peer-reviewed']
    const text = `${post.title} ${post.description}`.toLowerCase()
    // Be more conservative - require explicit research terminology
    return researchKeywords.some(keyword => text.includes(keyword))
  }

  // Default all Notion posts to Blogs unless explicitly research-focused
  const blogPosts = posts.filter(post => !isResearchPost(post))
  const researchPosts = posts.filter(post => isResearchPost(post))

  // Published Research Papers (arXiv)
  const publishedPapers = [
    {
      id: 'arxiv-2601-15539',
      titleKey: 'papers.skinLesion.title',
      authors: 'Ali Khreis, Ro\'Yah Radaideh, Quinn McGill',
      date: 'January 21, 2026',
      abstractKey: 'papers.skinLesion.abstract',
      arxivId: '2601.15539',
      arxivUrl: 'https://arxiv.org/abs/2601.15539',
      pdfUrl: 'https://arxiv.org/pdf/2601.15539',
      subjects: ['Image and Video Processing', 'Computer Vision', 'Machine Learning'],
      venue: 'arXiv (eess.IV)'
    },
    {
      id: 'arxiv-2601-11427',
      titleKey: 'papers.courseRecommend.title',
      authors: 'Ali Khreis, Anthony Nasr, Yusuf Hilal',
      date: 'January 16, 2026',
      abstractKey: 'papers.courseRecommend.abstract',
      arxivId: '2601.11427',
      arxivUrl: 'https://arxiv.org/abs/2601.11427',
      pdfUrl: 'https://arxiv.org/pdf/2601.11427',
      subjects: ['Information Retrieval', 'Computation and Language'],
      venue: 'arXiv (cs.IR)'
    }
  ]

  useEffect(() => {
    async function fetchPosts() {
      try {
        console.log('Fetching posts from API...')
        const response = await fetch('/api/notion')
        
        console.log('Response status:', response.status, response.statusText)
        
        if (!response.ok) {
          const errorData = await response.json().catch(() => null) as ErrorResponse | null
          console.error('Error response:', errorData)
          
          if (errorData) {
            throw new Error(`${errorData.error}${errorData.message ? ': ' + errorData.message : ''}`)
          } else {
            throw new Error(`API returned ${response.status}: ${response.statusText}`)
          }
        }
        
        const data = await response.json()
        
        console.log('Data type:', typeof data)
        console.log('Is array:', Array.isArray(data))
        console.log('Data preview:', data && Array.isArray(data) ? data.slice(0, 2) : data)
        
        if (data.error) {
          throw new Error(data.error)
        }
        
        if (!Array.isArray(data)) {
          console.error('Expected array but got:', data)
          throw new Error('Invalid response format from API')
        }
        
        setPosts(data as Post[])
        setError(null)
        setErrorDetails(null)
      } catch (error) {
        const errorMsg = error instanceof Error ? error.message : 'Unknown error';
        console.error('Error fetching blog posts:', error)
        setError('Failed to load blog posts. Please try again later.')
        setErrorDetails(errorMsg)
      } finally {
        setLoading(false)
      }
    }

    fetchPosts()
  }, [])

  const formatDate = (date: string) =>
    new Date(date).toLocaleDateString('en-CA', { year: 'numeric', month: 'long', day: 'numeric' })

  const renderPosts = (postsToRender: Post[]) => (
    <ul className="grid gap-x-8 gap-y-12 md:grid-cols-2">
      {postsToRender.map((post) => (
        <li key={post.id}>
          <Link href={`/blog/${post.id}`} className="group block">
            {post.cover && (
              <div className="mb-4 overflow-hidden rounded-xl bg-tint">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={post.cover}
                  alt=""
                  className="aspect-video w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                />
              </div>
            )}
            <p className="text-sm text-muted">{formatDate(post.date)}</p>
            <h3 className="mt-1 line-clamp-2 text-lg font-semibold leading-snug tracking-tight group-hover:text-accent">
              {post.title}
            </h3>
            <p className="mt-2 line-clamp-3 text-[0.9375rem] leading-relaxed text-muted">{post.description}</p>
          </Link>
        </li>
      ))}
    </ul>
  )

  return (
    <PageShell currentPath="/blog">
      <PageHeader title={t('research.title')} subtitle={t('research.subtitle')}>
        <a
          href="https://scholar.google.com/citations?user=GG73TBgAAAAJ"
          target="_blank"
          rel="noopener noreferrer"
          className="group mt-10 flex max-w-2xl items-center justify-between gap-6 rounded-2xl bg-tint p-5 transition-colors hover:bg-accent-soft md:p-6"
        >
          <div>
            <p className="font-semibold">{t('research.googleScholar')}</p>
            <p className="mt-1 text-[0.9375rem] text-muted">{t('research.scholarDesc')}</p>
          </div>
          <ArrowUpRight className="h-5 w-5 flex-shrink-0 text-muted transition-colors group-hover:text-accent" />
        </a>

        <div className="mt-10 segmented" role="tablist">
          <button
            role="tab"
            aria-selected={activeTab === 'research'}
            onClick={() => setActiveTab('research')}
            className="segmented-item"
          >
            {t('research.researchTab')}
            <span className="text-muted">{publishedPapers.length + researchPosts.length}</span>
          </button>
          <button
            role="tab"
            aria-selected={activeTab === 'blogs'}
            onClick={() => setActiveTab('blogs')}
            className="segmented-item"
          >
            {t('research.blogs')}
            <span className="text-muted">{loading ? '' : blogPosts.length}</span>
          </button>
        </div>
      </PageHeader>

      <section className="site-container">
        {activeTab === 'research' ? (
          <div>
            <div className="border-t border-line pt-10">
              <h2 className="type-section">{t('research.publishedPapers')}</h2>
              <p className="mt-2 text-muted">{t('research.peerReviewed')}</p>
            </div>

            <ol className="mt-8">
              {publishedPapers.map((paper) => (
                <li key={paper.id} className="grid gap-4 border-t border-line py-10 md:grid-cols-[13rem_1fr] md:gap-12 lg:grid-cols-[16rem_1fr]">
                  <div className="text-sm">
                    <p className="font-medium">{paper.date}</p>
                    <p className="mt-1 text-muted">{paper.venue}</p>
                    <p className="mt-1 text-muted">arXiv:{paper.arxivId}</p>
                  </div>
                  <div className="max-w-[68ch]">
                    <h3 className="text-xl font-semibold leading-snug tracking-tight">{t(paper.titleKey)}</h3>
                    <p className="mt-2 text-[0.9375rem] text-ink/75">{paper.authors}</p>
                    <p className="mt-4 line-clamp-4 text-[0.9375rem] leading-relaxed text-muted">{t(paper.abstractKey)}</p>
                    <ul className="mt-4 flex flex-wrap gap-1.5">
                      {paper.subjects.map((subject) => (
                        <li key={subject} className="chip">{subject}</li>
                      ))}
                    </ul>
                    <div className="mt-6 flex flex-wrap gap-3">
                      <a href={paper.arxivUrl} target="_blank" rel="noopener noreferrer" className="btn-primary">
                        {t('research.viewOnArxiv')}
                      </a>
                      <a href={paper.pdfUrl} target="_blank" rel="noopener noreferrer" className="btn-quiet">
                        <FileText className="h-4 w-4" />
                        {t('research.downloadPdf')}
                      </a>
                    </div>
                  </div>
                </li>
              ))}
            </ol>

            {!loading && !error && researchPosts.length > 0 && (
              <div className="mt-12 border-t border-line pt-10">
                <h2 className="type-section mb-8">{t('research.otherResearch')}</h2>
                {renderPosts(researchPosts)}
              </div>
            )}
          </div>
        ) : (
          <div className="border-t border-line pt-10">
            <h2 className="type-section">{t('research.blogPosts')}</h2>
            <p className="mt-2 text-muted">{t('research.blogDescription')}</p>

            <div className="mt-10">
              {loading ? (
                <p className="py-16 text-muted">{t('common.loading')}</p>
              ) : error ? (
                <div className="rounded-2xl bg-tint p-8">
                  <p className="font-semibold">{error}</p>
                  {errorDetails && <p className="mt-2 text-sm text-muted">{errorDetails}</p>}
                  <button onClick={() => window.location.reload()} className="btn-quiet mt-6">
                    {t('common.tryAgain')}
                  </button>
                </div>
              ) : blogPosts.length > 0 ? (
                renderPosts(blogPosts)
              ) : (
                <div className="rounded-2xl bg-tint p-10">
                  <p className="font-semibold">{t('research.noBlogPosts')}</p>
                  <p className="mt-1 text-muted">{t('research.stayTuned')}</p>
                </div>
              )}
            </div>
          </div>
        )}
      </section>
    </PageShell>
  )
}
