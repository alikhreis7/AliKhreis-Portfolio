'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { useParams } from 'next/navigation'
import { ArrowLeft } from 'lucide-react'
import { PageShell } from '../../components/PageShell'
import { useLanguage } from '../../components/LanguageProvider'

type RichText = {
  plain_text: string;
}

type NotionBlock = {
  type: string;
  id: string;
  paragraph?: { rich_text: RichText[] };
  heading_1?: { rich_text: RichText[] };
  heading_2?: { rich_text: RichText[] };
  heading_3?: { rich_text: RichText[] };
  bulleted_list_item?: { rich_text: RichText[] };
  numbered_list_item?: { rich_text: RichText[] };
  quote?: { rich_text: RichText[] };
  code?: { rich_text: RichText[] };
  callout?: { rich_text: RichText[] };
  image?: { file?: { url: string }, external?: { url: string } };
  divider?: Record<string, never>;
  [key: string]: unknown;
}

type BlogData = {
  page: {
    id: string;
    properties: Record<string, unknown>;
  };
  blocks: NotionBlock[];
}

export default function BlogPost() {
  const { t } = useLanguage()
  const { id } = useParams()
  const [blogData, setBlogData] = useState<BlogData | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    async function fetchPageContent() {
      try {
        console.log('Fetching page content for ID:', id)
        const response = await fetch(`/api/notion?id=${id}`)
        
        if (!response.ok) {
          throw new Error(`API returned ${response.status}: ${response.statusText}`)
        }
        
        const data = await response.json()
        
        if (data.error) {
          throw new Error(data.error)
        }
        
        setBlogData(data)
        setError(null)
      } catch (error) {
        console.error('Error fetching page content:', error)
        setError('Failed to load blog post. Please try again later.')
      } finally {
        setLoading(false)
      }
    }

    if (id) {
      fetchPageContent()
    }
  }, [id])

  // Function to render different Notion block types
  const renderBlock = (block: NotionBlock) => {
    const { type } = block;
    
    switch (type) {
      case 'paragraph':
        return <p className="leading-relaxed">{block.paragraph?.rich_text?.map((t) => t.plain_text).join('') || ''}</p>;

      case 'heading_1':
        return <h1 className="type-section mt-10 mb-2">{block.heading_1?.rich_text?.map((t) => t.plain_text).join('') || ''}</h1>;

      case 'heading_2':
        return <h2 className="text-xl font-semibold tracking-tight mt-8 mb-1">{block.heading_2?.rich_text?.map((t) => t.plain_text).join('') || ''}</h2>;

      case 'heading_3':
        return <h3 className="text-lg font-semibold tracking-tight mt-6">{block.heading_3?.rich_text?.map((t) => t.plain_text).join('') || ''}</h3>;

      case 'bulleted_list_item':
        return <li className="ml-5 list-disc leading-relaxed">{block.bulleted_list_item?.rich_text?.map((t) => t.plain_text).join('') || ''}</li>;

      case 'numbered_list_item':
        return <li className="ml-5 list-decimal leading-relaxed">{block.numbered_list_item?.rich_text?.map((t) => t.plain_text).join('') || ''}</li>;

      case 'quote':
        return <blockquote className="border-l-2 border-accent pl-4 text-muted">{block.quote?.rich_text?.map((t) => t.plain_text).join('') || ''}</blockquote>;

      case 'code':
        return <pre className="overflow-x-auto rounded-xl bg-tint p-4 text-sm"><code>{block.code?.rich_text?.map((t) => t.plain_text).join('') || ''}</code></pre>;

      case 'callout':
        return <div className="rounded-xl bg-tint p-4">{block.callout?.rich_text?.map((t) => t.plain_text).join('') || ''}</div>;

      case 'image':
        // Handle Notion image blocks
        const imageData = block.image as { file?: { url: string }, external?: { url: string } };
        const imageUrl = imageData?.file?.url || imageData?.external?.url;
        if (imageUrl) {
          return (
            <div className="my-6 flex justify-center">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={imageUrl} alt="Content" className="w-full rounded-xl" />
            </div>
          );
        }
        return null;

      case 'divider':
        return <hr className="my-8 border-line" />;
      
      default:
        return null; // Don't show unsupported block types
    }
  };

  return (
    <PageShell currentPath="/blog">
      <div className="site-container pt-10 md:pt-14">
        <Link href="/blog" className="inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-ink">
          <ArrowLeft className="h-4 w-4" />
          {t('blogPost.backToResearch').replace(/^\s*←\s*/, '')}
        </Link>
      </div>

      <article className="site-container pt-8">
        <div className="max-w-[68ch]">
          {loading ? (
            <p className="py-20 text-muted">{t('blogPost.loadingPost')}</p>
          ) : error ? (
            <div className="rounded-2xl bg-tint p-8">
              <p className="font-semibold">{t('common.error')}</p>
              <p className="mt-1 text-muted">{error}</p>
              <button onClick={() => window.location.reload()} className="btn-quiet mt-6">
                {t('common.tryAgain')}
              </button>
            </div>
          ) : blogData ? (
            <div className="space-y-4 text-[1.0625rem]">
              {blogData.blocks.map((block, index) => (
                <div key={block.id || index}>{renderBlock(block)}</div>
              ))}
            </div>
          ) : (
            <div className="py-20">
              <h1 className="type-page-title">{t('blogPost.postNotFound')}</h1>
              <p className="mt-3 text-muted">{t('blogPost.postNotFoundDesc')}</p>
            </div>
          )}
        </div>
      </article>
    </PageShell>
  )
}
