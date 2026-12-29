import NewsImage from '../NewsImage'
import { Link } from 'react-router-dom'

// Types
import type { NewsArticle } from '../../types/news'

// Components
import SectionHeading from './SectionHeading'
import NewsMeta from './NewsMeta'

interface DetailPopularNewsProps {
  articles: NewsArticle[]
  title?: string
}

export default function DetailPopularNews({
  articles,
  title = 'Berita Pilihan ANTARA',
}: DetailPopularNewsProps) {
  return (
    <aside className="nd-popular">
      <SectionHeading title={title} />

      <ol className="nd-popular-list">
        {articles.slice(0, 3).map((article, index) => (
          <li key={article.id}>
            <Link
              to={`/news/${article.id}`}
              className="nd-popular-card"
            >
              <div className="nd-popular-thumbnail">
                <NewsImage
                  src={article.image}
                  alt={article.title}
                  loading="lazy"
                />

                <span className="nd-popular-rank">
                  {index + 1}
                </span>
              </div>

              <div className="nd-popular-text">
                <h3>{article.title}</h3>

                <NewsMeta
                  category={article.category}
                  publishedAt={article.publishedAt}
                  compact
                />
              </div>
            </Link>
          </li>
        ))}
      </ol>
    </aside>
  )
}