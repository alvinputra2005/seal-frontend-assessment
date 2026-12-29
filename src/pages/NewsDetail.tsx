import {
  Link,
  useNavigate,
  useParams,
} from 'react-router-dom'

import {
  Home as HomeIcon,
  ChevronRight,
} from 'lucide-react'

// Components
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

import NewsMeta from '../components/detail/NewsMeta'
import DetailPopularNews from '../components/detail/DetailPopularNews'
import CommentSection from '../components/detail/CommentSection'
import RelatedNews from '../components/detail/RelatedNews'

// Shared news data
import {
  getArticleById,
  getRelatedArticles,
  popularArticles,
} from '../data/news'

// Styles
import '../styles/news-detail.css'

export default function NewsDetail() {
  const { id } = useParams<{ id: string }>()

  const navigate = useNavigate()

  const article = getArticleById(id ?? '')

  // Navigate to home category
  function handleCategoryChange(category: string) {
    navigate(
      category === 'Beranda'
        ? '/'
        : `/?category=${encodeURIComponent(category)}`,
    )
  }

  // Article not found
  if (!article) {
    return (
      <>
        <Navbar
          activeCategory="Beranda"
          onCategoryChange={handleCategoryChange}
        />

        <main className="nd-not-found">
          <h1>Berita tidak ditemukan</h1>

          <p>
            Berita yang Anda cari tidak tersedia.
          </p>

          <Link
            to="/"
            className="nd-primary-button"
          >
            Kembali ke Beranda
          </Link>
        </main>

        <Footer
          onCategoryChange={handleCategoryChange}
        />
      </>
    )
  }

  // Get related articles
  const relatedArticles =
    getRelatedArticles(article)

  // Get available article content
  const articleContent =
    article.content && article.content.length > 0
      ? article.content
      : article.description
        ? [article.description]
        : []

  return (
    <>
      {/* Navigation bar */}
      <Navbar
        activeCategory="Beranda"
        onCategoryChange={handleCategoryChange}
      />

      <main className="nd-page">
        {/* Breadcrumb */}
        <div className="nd-breadcrumb-wrapper">
          <nav
            className="nd-breadcrumb"
            aria-label="Breadcrumb"
          >
            <Link to="/">
              <HomeIcon size={16} />
              <span>Beranda</span>
            </Link>

            <ChevronRight
              size={16}
              aria-hidden="true"
            />

            <Link
              to={`/?category=${encodeURIComponent(
                article.category ?? 'Terbaru',
              )}`}
            >
              {article.category ?? 'Terbaru'}
            </Link>

            <ChevronRight
              size={16}
              aria-hidden="true"
            />

            <span aria-current="page">
              Detail
            </span>
          </nav>
        </div>

        {/* Article and sidebar layout */}
        <div className="nd-layout">
          <div className="nd-main-column">
            {/* Main article */}
            <article className="nd-article">
              <div className="nd-article-top">
                <header className="nd-article-header">
                  <h1 className="nd-article-title">
                    {article.title}
                  </h1>

                  <NewsMeta
                    category={article.category}
                    publishedAt={
                      article.publishedAt
                    }
                  />
                </header>

                {/* Article image */}
                <figure className="nd-article-figure">
                  <img
                    src={article.image}
                    alt={article.title}
                    className="nd-article-image"
                    fetchPriority="high"
                  />

                  {article.caption && (
                    <figcaption>
                      {article.caption}
                    </figcaption>
                  )}
                </figure>
              </div>

              {/* Article content */}
              <div className="nd-article-content">
                {articleContent.length > 0 ? (
                  articleContent.map(
                    (paragraph, index) => (
                      <p key={index}>
                        {paragraph}
                      </p>
                    ),
                  )
                ) : (
                  <p>
                    Konten lengkap artikel belum
                    tersedia pada data demonstrasi.
                  </p>
                )}

                {article.sourceUrl && (
                  <a
                    href={article.sourceUrl}
                    className="nd-source-link"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Baca berita di sumber asli
                  </a>
                )}
              </div>
            </article>

            {/* Comment section */}
            <CommentSection key={article.id} />

            {/* Related news */}
            <RelatedNews
              articles={relatedArticles}
            />
          </div>

          {/* Popular news sidebar */}
          <DetailPopularNews
            articles={popularArticles}
          />
        </div>
      </main>

      {/* Footer */}
      <Footer
        onCategoryChange={handleCategoryChange}
      />
    </>
  )
}