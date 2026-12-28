import { useState } from 'react'
import {
  ArrowUpRight,
  CalendarDays,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react'
import type { NewsArticle } from '../types/news'

interface HeadlineProps {
  articles: NewsArticle[]
  onReadMore?: (article: NewsArticle) => void
}

export default function Headline({
  articles,
  onReadMore,
}: HeadlineProps) {
  const [currentIndex, setCurrentIndex] = useState(0)

  if (!articles.length) return null

  const index = currentIndex % articles.length
  const article = articles[index]

  const handlePrevious = () => {
    setCurrentIndex(
      (index - 1 + articles.length) % articles.length
    )
  }

  const handleNext = () => {
    setCurrentIndex((index + 1) % articles.length)
  }

  return (
    <section
      aria-label="Headline berita"
      className="flex flex-col gap-[44px]"
    >
      <div className="grid items-start gap-8 lg:grid-cols-2">
        <div className="flex flex-col items-start gap-5">
          <span className="text-base font-medium text-[#526071]">
            Headline
          </span>

          <h1 className="max-w-[540px] text-2xl font-semibold
            leading-tight text-[#333333]
            md:text-3xl xl:text-[36px] xl:leading-[46px]">
            {article.title}
          </h1>

          <p className="max-w-[540px] text-base
            leading-[26px] text-[#666666]">
            {article.description}
          </p>

          <div className="flex items-center gap-2
            text-sm text-[#666666]">
            <CalendarDays size={16} />
            <span>{article.publishedAt}</span>
          </div>

          <button
            type="button"
            onClick={() => onReadMore?.(article)}
            disabled={!onReadMore}
            className="flex items-center gap-2
              font-medium text-[#0099FF]"
          >
            Baca Selengkapnya
            <ArrowUpRight size={18} />
          </button>
        </div>

        <img
          src={article.image}
          alt={article.title}
          className="aspect-[640/416] w-full
            rounded-[20px] object-cover"
        />
      </div>

      <div className="flex items-center justify-center
        gap-7 text-sm text-[#666666]">

        <button
          type="button"
          aria-label="Berita sebelumnya"
          onClick={handlePrevious}
          disabled={articles.length <= 1}
          className="hover:text-[#0099FF] disabled:opacity-40"
        >
          <ChevronLeft size={20} />
        </button>

        <span aria-live="polite">
          {index + 1}
        </span>

        <span>dari</span>

        <span>{articles.length}</span>

        <button
          type="button"
          aria-label="Berita berikutnya"
          onClick={handleNext}
          disabled={articles.length <= 1}
          className="hover:text-[#0099FF] disabled:opacity-40"
        >
          <ChevronRight size={20} />
        </button>
      </div>
    </section>
  )
}