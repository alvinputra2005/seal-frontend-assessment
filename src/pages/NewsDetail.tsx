import { useEffect } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { Home as HomeIcon, ChevronRight } from 'lucide-react'

import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import NewsImage from '../components/NewsImage'
import NewsStatus from '../components/NewsStatus'
import NewsMeta from '../components/detail/NewsMeta'
import DetailPopularNews from '../components/detail/DetailPopularNews'
import CommentSection from '../components/detail/CommentSection'
import RelatedNews from '../components/detail/RelatedNews'
import SectionHeading from '../components/detail/SectionHeading'

import { getCategory } from '../data/categories'
import type { Category } from '../data/categories'
import { getRelatedNews } from '../data/news'
import { articleToFeed, getArticleReference } from '../services/newsApi'
import { useArticle, useNews } from '../hooks/useNews'

import '../styles/news-detail.css'

export default function NewsDetail() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const detail = useArticle(id)
  const article = detail.data
  const reference = getArticleReference(id)
  const popular = useNews('ANTARA')
  const related = useNews(article ? articleToFeed(article) : null)

  useEffect(() => {
    document.title = article ? article.title + ' | Berita Kini' : 'Detail Berita | Berita Kini'
  }, [article])

  function handleCategoryChange(category: Category) {
    navigate(category === 'Beranda' ? '/' : '/?category=' + encodeURIComponent(category))
  }

  const category = getCategory(article?.category)
  const relatedArticles = article ? getRelatedNews(article, related.data?.articles ?? []) : []
  const popularArticles = (popular.data?.articles ?? []).filter(
    (item) => item.sourceUrl !== article?.sourceUrl,
  )

  if (!article) {
    return (
      <>
        <Navbar activeCategory="Beranda" onCategoryChange={handleCategoryChange} />
        <main className="nd-not-found">
          {detail.loading || detail.error ? (
            <NewsStatus loading={detail.loading} error={detail.error} onRetry={detail.retry} />
          ) : (
            <>
              <h1>Berita tidak ditemukan</h1>
              <p>Berita mungkin sudah tidak tersedia pada feed terbaru.</p>
              {reference && (
                <a href={reference.sourceUrl} target="_blank" rel="noopener noreferrer"
                  className="nd-source-link">
                  Buka artikel asli di {reference.source}
                </a>
              )}
            </>
          )}
          <Link to="/" className="nd-primary-button">Kembali ke Beranda</Link>
        </main>
        <Footer onCategoryChange={handleCategoryChange} />
      </>
    )
  }

  return (
    <>
      <Navbar
        activeCategory={category === 'Beranda' ? 'Terbaru' : category}
        onCategoryChange={handleCategoryChange}
      />

      <main className="nd-page">
        <div className="nd-breadcrumb-wrapper">
          <nav className="nd-breadcrumb" aria-label="Breadcrumb">
            <Link to="/"><HomeIcon size={16} /><span>Beranda</span></Link>
            <ChevronRight size={16} aria-hidden="true" />
            <Link to={'/?category=' + encodeURIComponent(category === 'Beranda' ? 'Terbaru' : category)}>
              {category === 'Beranda' ? 'Terbaru' : category}
            </Link>
            <ChevronRight size={16} aria-hidden="true" />
            <span aria-current="page">Detail</span>
          </nav>
        </div>

        <div className="nd-layout">
          <div className="nd-main-column">
            <article className="nd-article">
              <div className="nd-article-top">
                <header className="nd-article-header">
                  <h1 className="nd-article-title">{article.title}</h1>
                  <NewsMeta category={article.category} publishedAt={article.publishedAt} />
                  <p className="text-sm font-medium text-[#526071]">Sumber: {article.source}</p>
                </header>

                <figure className="nd-article-figure">
                  <NewsImage src={article.image} alt={article.title}
                    className="nd-article-image" fetchPriority="high" />
                  {article.caption && <figcaption>{article.caption}</figcaption>}
                </figure>
              </div>

              <div className="nd-article-content">
                <h2 className="text-lg font-semibold text-[#333333]">Ringkasan berita</h2>
                {article.description ? (
                  <p>{article.description}</p>
                ) : (
                  <p>Ringkasan berita tidak tersedia pada feed sumber.</p>
                )}

                {article.sourceUrl && (
                  <a href={article.sourceUrl} className="nd-source-link" target="_blank"
                    rel="noopener noreferrer">
                    Baca artikel selengkapnya di {article.source}
                  </a>
                )}
              </div>
            </article>

            <CommentSection key={article.id} articleId={article.id} />

            {related.loading || related.error ? (
              <section className="nd-related">
                <SectionHeading title="Berita Terkait" />
                <NewsStatus loading={related.loading} error={related.error} onRetry={related.retry} />
              </section>
            ) : (
              <RelatedNews articles={relatedArticles}
                category={article.source === 'CNN Indonesia' ? article.category : undefined} />
            )}
          </div>

          {popular.loading || popular.error || !popularArticles.length ? (
            <aside className="nd-popular">
              <SectionHeading title="Berita Pilihan ANTARA" />
              <NewsStatus loading={popular.loading} error={popular.error} onRetry={popular.retry} />
            </aside>
          ) : (
            <DetailPopularNews articles={popularArticles} title={
              popular.data?.provider === 'backup' ? 'Berita Terkini ANTARA' : 'Berita Pilihan ANTARA'
            } />
          )}
        </div>
      </main>
      <Footer onCategoryChange={handleCategoryChange} />
    </>
  )
}
