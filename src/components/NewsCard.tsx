import type { NewsArticle } from '../types/news'

interface NewsCardProps {
  article: NewsArticle
}

export default function NewsCard({ article }: NewsCardProps) {
  return (
    <article
      className="flex w-full min-w-0 flex-col gap-4
      rounded-xl min-[1440px]:min-h-[358px]"
    >
      <img
        src={article.image}
        alt={article.title}
        loading="lazy"
        className="aspect-[276/197] w-full
        rounded-xl bg-[#E0E0E0] object-cover"
      />

      <div className="flex flex-col gap-3 px-2">
        <h3
          title={article.title}
          className="line-clamp-3 text-lg font-semibold
          leading-[26px] text-[#333333]"
        >
          {article.title}
        </h3>

        <div className="flex flex-wrap items-center gap-3
          text-sm leading-6">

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
    </article>
  )
}