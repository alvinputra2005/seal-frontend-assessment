import { useSearchParams } from 'react-router-dom'

import Navbar from '../components/Navbar'
import Headline from '../components/Headline'
import PopularNews from '../components/PopularNews'
import RecommendedNews from '../components/RecommendedNews'
import PromotionalBanner from '../components/PromotionalBanner'
import Footer from '../components/Footer'

import type { Category } from '../components/Navbar'

import {
  headlineArticles,
  popularArticles,
  recommendedArticles,
} from '../data/news'

// Home page
export default function Home() {
  const [searchParams, setSearchParams] =
    useSearchParams()

  const activeCategory =
    (searchParams.get('category') as Category | null) ??
    'Beranda'

  const setActiveCategory = (category: Category) => {
    setSearchParams(
      category === 'Beranda'
        ? {}
        : { category },
    )
  }

  return (
    <>
      {/* Navigation bar */}
      <Navbar
        activeCategory={activeCategory}
        onCategoryChange={setActiveCategory}
      />

      {/* Main content */}
      <main
        className="mx-auto flex min-h-screen
        max-w-[1440px] flex-col gap-16 px-5 py-8
        md:px-8 xl:gap-32 xl:px-[72px] xl:py-[72px]"
      >
        {/* Headline */}
        <Headline articles={headlineArticles} />

        {/* Popular news */}
        <PopularNews articles={popularArticles} />

        {/* Recommended news */}
        <div
          id="recommended-news"
          className="scroll-mt-32"
        >
          <RecommendedNews
            articles={recommendedArticles}
          />
        </div>

        {/* Promotional banner */}
        <PromotionalBanner />
      </main>

      {/* Footer */}
      <Footer onCategoryChange={setActiveCategory} />
    </>
  )
}