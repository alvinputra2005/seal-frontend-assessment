import NewsImage from './NewsImage'
import { useState } from 'react'

import {
  Link,
  useNavigate,
} from 'react-router-dom'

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

  const navigate = useNavigate()

  if (!articles.length) return null

  const index = currentIndex % articles.length

  const article = articles[index]

  // Navigate to previous headline
  const handlePrevious = () => {
    setCurrentIndex(
      (index - 1 + articles.length) % articles.length
    )
  }

  // Navigate to next headline
  const handleNext = () => {
    setCurrentIndex(
      (index + 1) % articles.length
    )
  }

  // Navigate to news detail
  const handleReadMore = () => {
    if (onReadMore) {
      onReadMore(article)
      return
    }

    navigate(`/news/${article.id}`)
  }

  return (
    <section
      aria-label="Headline berita"
      className="flex flex-col gap-[44px]"
    >
      {/* Headline content */}
      <div className="grid items-start gap-8 lg:grid-cols-2">
        <div className="flex flex-col items-start gap-5">
          {/* Headline label */}
          <span className="text-base font-medium text-[#526071]">
            Headline
          </span>

          {/* Headline title */}
          <h1
            className="max-w-[540px] text-2xl font-semibold
              leading-tight text-[#333333]
              md:text-3xl xl:text-[36px] xl:leading-[46px]"
          >
            {article.title}
          </h1>

          {/* Headline description */}
          <p
            className="max-w-[540px] text-base
              leading-[26px] text-[#666666]"
          >
            {article.description || 'Ringkasan belum tersedia. Buka detail untuk membaca di sumber asli.'}
          </p>

          {/* Published date */}
          <div
            className="flex items-center gap-2
              text-sm text-[#666666]"
          >
            <CalendarDays size={16} />

            <span>{article.publishedAt}</span>
          </div>

          {/* Read more button */}
          <button
            type="button"
            onClick={handleReadMore}
            className="flex cursor-pointer
              items-center gap-2 font-medium
              text-[#0099FF]
              transition-colors duration-200
              hover:text-[#007ACC]
              focus-visible:outline-2
              focus-visible:outline-[#0090FF]"
          >
            Baca Selengkapnya

            <ArrowUpRight size={18} />
          </button>
        </div>

        {/* Clickable headline image */}
        <Link
          to={`/news/${article.id}`}
          className="block rounded-[20px]
            focus-visible:outline-2
            focus-visible:outline-[#0090FF]"
          aria-label={`Baca berita: ${article.title}`}
        >
          <NewsImage
            src={article.image}
            alt={article.title}
            className="aspect-[640/416] w-full
              rounded-[20px] object-cover
              transition-opacity duration-200
              hover:opacity-90"
          />
        </Link>
      </div>

      {/* Headline pagination */}
      <div
        className="flex items-center justify-center
          gap-7 text-sm text-[#666666]"
      >
        <button
          type="button"
          aria-label="Berita sebelumnya"
          onClick={handlePrevious}
          disabled={articles.length <= 1}
          className="hover:text-[#0099FF]
            disabled:cursor-not-allowed
            disabled:opacity-40"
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
          className="hover:text-[#0099FF]
            disabled:cursor-not-allowed
            disabled:opacity-40"
        >
          <ChevronRight size={20} />
        </button>
      </div>
    </section>
  )
}