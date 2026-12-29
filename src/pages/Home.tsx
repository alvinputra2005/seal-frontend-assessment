import { useState } from 'react'

// Components
import Navbar from '../components/Navbar'
import Headline from '../components/Headline'
import PopularNews from '../components/PopularNews'
import RecommendedNews from '../components/RecommendedNews'
import PromotionalBanner from '../components/PromotionalBanner'
import Footer from '../components/Footer'

// Types
import type { Category } from '../components/Navbar'
import type { NewsArticle } from '../types/news'

// Headline assets
import headlineImage from '../assets/headline.jpg'

// Popular news assets
import popularImage1 from '../assets/popular-1.jpg'
import popularImage2 from '../assets/popular-2.jpg'
import popularImage3 from '../assets/popular-3.jpg'

// Recommended news assets
import recommendedImage1 from '../assets/recommended-1.jpg'
import recommendedImage2 from '../assets/recommended-2.jpg'
import recommendedImage3 from '../assets/recommended-3.jpg'
import recommendedImage4 from '../assets/recommended-4.jpg'
import recommendedImage5 from '../assets/recommended-5.jpg'
import recommendedImage6 from '../assets/recommended-6.jpg'
import recommendedImage7 from '../assets/recommended-7.jpg'
import recommendedImage8 from '../assets/recommended-8.jpg'

// Headline articles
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

// Popular articles
const popularArticles: NewsArticle[] = [
  {
    id: '2',
    title:
      'Kenapa Eks Jenderal Israel Kritik Cara IDF Bebaskan 4 Sandera Hamas?',
    description: '',
    image: popularImage1,
    category: 'Politik',
    publishedAt: '22 Jan 2024',
  },
  {
    id: '3',
    title:
      'Daftar 6 Lahan Tambang Jatah Ormas Agama, NU Dapat Bekas Grup Bakrie',
    description: '',
    image: popularImage2,
    category: 'Nasional',
    publishedAt: '22 Jan 2024',
  },
  {
    id: '4',
    title:
      'Kementerian BUMN Mulai Uji Coba Pegawai Kerja 4 Hari Sepekan',
    description: '',
    image: popularImage3,
    category: 'Nasional',
    publishedAt: '22 Jan 2024',
  },
]

// Recommended articles
const recommendedArticles: NewsArticle[] = [
  {
    id: '5',
    title:
      'Pj. Gubernur Adhy Tekankan Pelayanan Berkualitas saat Sharing Session di RSUD Dr. Soetomo',
    description: '',
    image: recommendedImage1,
    category: 'Nasional',
    publishedAt: '22 Jan 2024',
  },
  {
    id: '6',
    title:
      'Flypass Bonanza dan Heli Bell 505 Warnai Tupdik dan Wing Day 11 Penerbang TNI AL',
    description: '',
    image: recommendedImage2,
    category: 'Nasional',
    publishedAt: '22 Jan 2024',
  },
  {
    id: '7',
    title:
      'Perwira Penerbangan TNI AL Raih Gelar Double Degree di PSL Université Paris',
    description: '',
    image: recommendedImage3,
    category: 'Nasional',
    publishedAt: '22 Jan 2024',
  },
  {
    id: '8',
    title:
      'Bank Jatim QRIS Ramadan Vaganza Resmi Dibuka Selama Sepekan',
    description: '',
    image: recommendedImage4,
    category: 'Nasional',
    publishedAt: '22 Jan 2024',
  },
  {
    id: '9',
    title:
      'PLN Sukses Lakukan Pemeliharaan GIS 2 Tahunan PMT GISTET 500kV Gresik',
    description: '',
    image: recommendedImage5,
    category: 'Nasional',
    publishedAt: '22 Jan 2024',
  },
  {
    id: '10',
    title:
      'Baru Pertama di Indonesia, Profesor ITS Ciptakan Bahan Antiradar',
    description: '',
    image: recommendedImage6,
    category: 'Nasional',
    publishedAt: '22 Jan 2024',
  },
  {
    id: '11',
    title:
      'BKD Jatim Bersama BNN Gelar Tes Narkoba Bagi Pegawai Non ASN',
    description: '',
    image: recommendedImage7,
    category: 'Nasional',
    publishedAt: '22 Jan 2024',
  },
  {
    id: '12',
    title:
      'Bank Indonesia Prediksi Ekonomi Jatim 2024 Tumbuh Lebih Tinggi',
    description: '',
    image: recommendedImage8,
    category: 'Nasional',
    publishedAt: '22 Jan 2024',
  },
]

// Home page
export default function Home() {
  const [activeCategory, setActiveCategory] =
    useState<Category>('Beranda')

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
        <Headline articles={headlineArticles} />

        <PopularNews articles={popularArticles} />

        <RecommendedNews articles={recommendedArticles} />

        <PromotionalBanner />
      </main>

      {/* Footer */}
      <Footer onCategoryChange={setActiveCategory} />
    </>
  )
}