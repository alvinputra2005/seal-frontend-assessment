import NewsImage from './NewsImage'
import { Link } from 'react-router-dom'

import type { NewsArticle } from '../types/news'

interface PopularNewsCardProps {
  article: NewsArticle
  rank: number
}

export default function PopularNewsCard({
  article,
  rank,
}: PopularNewsCardProps) {
  return (
    <Link
      to={`/news/${article.id}`}
      className="group flex min-h-[160px]
        items-start gap-4 rounded-xl p-4
        transition-colors duration-200
        hover:bg-[#F7FBFF]
        focus-visible:outline-2
        focus-visible:outline-[#0090FF]"
    >
      {/* Thumbnail */}
      <div className="relative shrink-0">
        <NewsImage
          src={article.image}
          alt={article.title}
          loading="lazy"
          className="h-[112px] w-[110px] rounded-xl
            object-cover sm:h-[128px] sm:w-[147px]"
        />

        {/* Ranking */}
        <span
          className="absolute -left-3 -top-3 flex size-9
            items-center justify-center rounded-full
            bg-[#1F2937] text-sm font-medium text-white"
        >
          {rank}
        </span>
      </div>

      {/* News information */}
      <div className="flex min-w-0 flex-1 flex-col gap-4">
        <h3
          className="line-clamp-3 text-base
            font-medium leading-[22px] text-[#333333]
            transition-colors duration-200
            group-hover:text-[#0099FF]"
        >
          {article.title}
        </h3>

        {/* Category and published date */}
        <div
          className="flex flex-wrap items-center
            gap-2 text-sm"
        >
          {article.category && (
            <>
              <span className="font-medium text-[#0099FF]">
                {article.category}
              </span>

              <span
                aria-hidden="true"
                className="text-gray-300"
              >
                •
              </span>
            </>
          )}

          <span className="text-[#666666]">
            {article.publishedAt}
          </span>
        </div>
      </div>
    </Link>
  )
}