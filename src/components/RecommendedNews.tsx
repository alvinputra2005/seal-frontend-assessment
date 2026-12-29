import { useState } from 'react'

import NewsCard from './NewsCard'
import SearchBar from './SearchBar'
import Pagination from './Pagination'

import type { NewsArticle } from '../types/news'

interface RecommendedNewsProps {
  articles: NewsArticle[]
}

const PAGE_SIZE = 8

export default function RecommendedNews({
  articles,
}: RecommendedNewsProps) {
  const [searchQuery, setSearchQuery] = useState('')
  const [currentPage, setCurrentPage] = useState(1)

  const filteredArticles = articles.filter((article) =>
    [article.title, article.description, article.category, article.source]
      .join(' ')
      .toLowerCase()
      .includes(searchQuery.trim().toLowerCase()),
  )

  const totalPages = Math.max(
    1,
    Math.ceil(filteredArticles.length / PAGE_SIZE),
  )

  const activePage = Math.min(currentPage, totalPages)
  const startIndex = (activePage - 1) * PAGE_SIZE

  const displayedArticles = filteredArticles.slice(
    startIndex,
    startIndex + PAGE_SIZE,
  )

  function handleSearchChange(value: string) {
    setSearchQuery(value)
    setCurrentPage(1)
  }

  return (
    <section className="flex w-full flex-col gap-11">
      <div
        className="flex flex-col gap-4
        md:flex-row md:items-center md:justify-between"
      >
        <div className="flex items-center gap-4 py-3">
          <span
            aria-hidden="true"
            className="h-[34px] w-1 shrink-0
            rounded-full bg-[#0090FF]"
          />

          <h2 className="text-xl font-semibold
            leading-[34px] text-[#333333] md:text-2xl">
            Rekomendasi Untuk Anda
          </h2>
        </div>

        <SearchBar
          value={searchQuery}
          onChange={handleSearchChange}
        />
      </div>

      <div className="flex flex-col gap-16">
        {displayedArticles.length > 0 ? (
          <div
            className="grid grid-cols-1 gap-8
            sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4
            min-[1440px]:gap-16"
          >
            {displayedArticles.map((article) => (
              <NewsCard
                key={article.id}
                article={article}
              />
            ))}
          </div>
        ) : (
          <div className="py-16 text-center text-[#526071]">
            Berita tidak ditemukan.
          </div>
        )}

        <Pagination
          currentPage={activePage}
          totalItems={filteredArticles.length}
          pageSize={PAGE_SIZE}
          onPageChange={setCurrentPage}
        />
      </div>
    </section>
  )
}