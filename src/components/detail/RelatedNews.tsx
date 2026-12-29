import NewsImage from '../NewsImage'
import { Link } from 'react-router-dom'

// Types
import type { NewsArticle } from '../../types/news'

// Components
import SectionHeading from './SectionHeading'
import NewsMeta from './NewsMeta'

interface RelatedNewsProps {
  articles: NewsArticle[]
  category?: string
}

export default function RelatedNews({
  articles,
  category,
}: RelatedNewsProps) {
  if (articles.length === 0) return null

  return (
    <section className="nd-related">
      {/* Section heading */}
      <div className="nd-related-header">
        <SectionHeading title="Berita Terkait" />

        <Link
          to={category ? `/?category=${encodeURIComponent(category)}#recommended-news` : "/#recommended-news"}
          className="nd-secondary-button"
        >
          Lihat Semua
        </Link>
      </div>

      {/* Related news cards */}
      <div className="nd-related-grid">
        {articles.slice(0, 3).map((article) => (
          <article
            key={article.id}
            className="nd-related-card"
          >
            <Link to={`/news/${article.id}`}>
              <NewsImage
                src={article.image}
                alt={article.title}
                loading="lazy"
              />

              <div className="nd-related-text">
                <h3>{article.title}</h3>

                <NewsMeta
                  category={article.category}
                  publishedAt={article.publishedAt}
                  compact
                />
              </div>
            </Link>
          </article>
        ))}
      </div>
    </section>
  )
}