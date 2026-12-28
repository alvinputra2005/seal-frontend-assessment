import { useState } from 'react'
import Navbar from '../components/Navbar'
import Headline from '../components/Headline'
import type { Category } from '../components/Navbar'
import type { NewsArticle } from '../types/news'
import headlineImage from '../assets/headline.jpg'

const headlineArticles: NewsArticle[] = [
  {
    id: '1',
    title:
      'Respons PSSI Soal Opsi Pindah dari GBK jika Lolos Babak 3 Kualifikasi',
    description:
      'Ketua Badan Tim Nasional (BTN) PSSI Sumardji merespons peluang Timnas Indonesia pindah dari Stadion Utama Gelora Bung Karno (GBK) apabila lolos ke putaran ketiga Kualifikasi Piala Dunia 2026.',
    image: headlineImage,
    publishedAt: '22 Januari 2024',
  },
]

export default function Home() {
  const [activeCategory, setActiveCategory] =
    useState<Category>('Beranda')

  return (
    <>
      <Navbar
        activeCategory={activeCategory}
        onCategoryChange={setActiveCategory}
      />

      <main className="mx-auto flex min-h-screen
        max-w-[1440px] flex-col gap-16 px-5 py-8
        md:px-8 xl:gap-32 xl:px-[72px] xl:py-[72px]">

        <Headline articles={headlineArticles} />

      </main>
    </>
  )
}