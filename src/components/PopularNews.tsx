import PopularNewsCard from './PopularNewsCard'
import type { NewsArticle } from '../types/news'

interface PopularNewsProps {
  articles: NewsArticle[]
  title?: string
}

export default function PopularNews({
  articles,
  title = 'Berita Pilihan ANTARA',
}: PopularNewsProps) {
  return (
    <section
      aria-labelledby="popular-news-title"
      className="flex flex-col gap-8"
    >

      <div className="flex items-center gap-4 py-3">
        <span className="h-[34px] w-1 rounded-full
          bg-[#0099FF]" />

        <h2
          id="popular-news-title"
          className="text-2xl font-semibold
            leading-[34px] text-[#111111]"
        >
          {title}
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-6
        xl:grid-cols-3 xl:gap-12">

        {articles.slice(0, 3).map((article, index) => (
          <div key={article.id} className="relative">

            {index > 0 && (
              <div
                aria-hidden="true"
                className="absolute -left-6 top-1/2
                  hidden h-[100px] w-px -translate-y-1/2
                  bg-[#E5E7EB] xl:block"
              />
            )}

            <PopularNewsCard
              article={article}
              rank={index + 1}
            />

          </div>
        ))}

      </div>
    </section>
  )
}