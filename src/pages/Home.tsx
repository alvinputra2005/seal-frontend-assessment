import { useEffect } from 'react'
import { useLocation, useSearchParams } from 'react-router-dom'

import Navbar from '../components/Navbar'
import Headline from '../components/Headline'
import PopularNews from '../components/PopularNews'
import RecommendedNews from '../components/RecommendedNews'
import PromotionalBanner from '../components/PromotionalBanner'
import Footer from '../components/Footer'
import NewsStatus from '../components/NewsStatus'

import { getCategory } from '../data/categories'
import type { Category } from '../data/categories'
import { categoryToFeed } from '../services/newsApi'
import { useNews } from '../hooks/useNews'

export default function Home() {
  const [searchParams, setSearchParams] = useSearchParams()
  const { hash } = useLocation()

  const activeCategory = getCategory(searchParams.get('category'))
  const feed = categoryToFeed(activeCategory)
  const news = useNews(feed)
  const popular = useNews('ANTARA')

  const articles = news.data?.articles ?? []
  const popularArticles = popular.data?.articles ?? []
  const popularTitle = popular.data?.provider === 'backup'
    ? 'Berita Terkini ANTARA' : 'Berita Pilihan ANTARA'

  useEffect(() => {
    document.title = activeCategory === 'Beranda'
      ? 'Berita Kini — Berita Indonesia'
      : activeCategory + ' | Berita Kini'
  }, [activeCategory])

  useEffect(() => {
    if (hash !== '#recommended-news' || news.loading || popular.loading) return
    const frame = requestAnimationFrame(() => {
      document.getElementById('recommended-news')?.scrollIntoView({ behavior: 'smooth' })
    })
    return () => cancelAnimationFrame(frame)
  }, [hash, news.loading, popular.loading])

  const setActiveCategory = (category: Category) => {
    setSearchParams(category === 'Beranda' ? {} : { category })
    window.scrollTo({ top: 0, behavior: 'instant' })
  }

  return (
    <>
      <Navbar activeCategory={activeCategory} onCategoryChange={setActiveCategory} />

      <main className="mx-auto flex min-h-screen max-w-[1440px] flex-col gap-16
        px-5 py-8 md:px-8 xl:gap-32 xl:px-[72px] xl:py-[72px]">

        {news.loading || news.error || !articles.length ? (
          <NewsStatus loading={news.loading} error={news.error}
            emptyMessage="Belum ada berita untuk kategori ini." onRetry={news.retry} />
        ) : (
          <Headline key={feed} articles={articles.slice(0, 4)} />
        )}

        {popular.loading || popular.error || !popularArticles.length ? (
          <section className="flex flex-col gap-5">
            <h2 className="border-l-4 border-[#0090FF] pl-4 text-2xl font-semibold">
              Berita Pilihan ANTARA
            </h2>
            <NewsStatus loading={popular.loading} error={popular.error} onRetry={popular.retry} />
          </section>
        ) : (
          <PopularNews articles={popularArticles} title={popularTitle} />
        )}

        <div id="recommended-news" className="scroll-mt-32">
          {articles.length > 0 && (
            <RecommendedNews key={feed} articles={articles} />
          )}
        </div>

        <PromotionalBanner />
      </main>

      <Footer onCategoryChange={setActiveCategory} />
    </>
  )
}
