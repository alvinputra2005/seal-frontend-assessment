import NewsImage from './NewsImage'
import { Link } from 'react-router-dom'

import type { NewsArticle } from '../types/news'

interface NewsCardProps {
  article: NewsArticle
}

export default function NewsCard({
  article,
}: NewsCardProps) {
  return (
    <Link
      to={`/news/${article.id}`}
      className="group flex w-full min-w-0
        flex-col gap-4 rounded-xl
        min-[1440px]:min-h-[358px]
        focus-visible:outline-2
        focus-visible:outline-[#0090FF]"
    >
      {/* News thumbnail */}
      <NewsImage
        src={article.image}
        alt={article.title}
        loading="lazy"
        className="aspect-[276/197] w-full
          rounded-xl bg-[#E0E0E0] object-cover
          transition-opacity duration-200
          group-hover:opacity-90"
      />

      {/* News information */}
      <div className="flex flex-col gap-3 px-2">
        {/* News title */}
        <h3
          title={article.title}
          className="line-clamp-3 text-lg font-semibold
            leading-[26px] text-[#333333]
            transition-colors duration-200
            group-hover:text-[#0090FF]"
        >
          {article.title}
        </h3>

        {/* Category and published date */}
        <div
          className="flex flex-wrap items-center gap-3
            text-sm leading-6"
        >
          {article.category && (
            <>
              <span className="font-semibold text-[#0090FF]">
                {article.category}
              </span>

              <span
                aria-hidden="true"
                className="size-[4.76px] shrink-0
                  rounded-full bg-[#D9D9D9]"
              />
            </>
          )}

          <span className="font-medium text-[#526071]">
            {article.publishedAt}
          </span>
        </div>
      </div>
    </Link>
  )
}