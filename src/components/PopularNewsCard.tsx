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
    <article className="flex min-h-[160px] items-start
      gap-4 rounded-xl p-4">

      <div className="relative shrink-0">
        <img
          src={article.image}
          alt={article.title}
          loading="lazy"
          className="h-[112px] w-[110px] rounded-xl
            object-cover sm:h-[128px] sm:w-[147px]"
        />

        <span
          className="absolute -left-3 -top-3 flex size-9
            items-center justify-center rounded-full
            bg-[#1F2937] text-sm font-medium text-white"
        >
          {rank}
        </span>
      </div>

      <div className="flex min-w-0 flex-1 flex-col gap-4">

        <h3 className="line-clamp-3 text-base
          font-medium leading-[22px] text-[#333333]">
          {article.title}
        </h3>

        <div className="flex flex-wrap items-center
          gap-2 text-sm">

          <span className="font-medium text-[#0099FF]">
            {article.category}
          </span>

          <span className="text-gray-300">•</span>

          <span className="text-[#666666]">
            {article.publishedAt}
          </span>

        </div>
      </div>
    </article>
  )
}