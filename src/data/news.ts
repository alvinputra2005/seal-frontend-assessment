import type { NewsArticle } from '../types/news'
export type { NewsArticle } from '../types/news'

import headlineImage from '../assets/headline.jpg'

import popularImage1 from '../assets/popular-1.jpg'
import popularImage2 from '../assets/popular-2.jpg'
import popularImage3 from '../assets/popular-3.jpg'

import recommendedImage1 from '../assets/recommended-1.jpg'
import recommendedImage2 from '../assets/recommended-2.jpg'
import recommendedImage3 from '../assets/recommended-3.jpg'
import recommendedImage4 from '../assets/recommended-4.jpg'
import recommendedImage5 from '../assets/recommended-5.jpg'
import recommendedImage6 from '../assets/recommended-6.jpg'
import recommendedImage7 from '../assets/recommended-7.jpg'
import recommendedImage8 from '../assets/recommended-8.jpg'

const gbkArticleContent = [
  'Jakarta, CNN Indonesia --Ketua Badan Tim Nasional (BTN) PSSI Sumardji merespons peluang Timnas Indonesia pindah dari Stadion Utama Gelora Bung Karno (GBK) apabila lolos ke putaran ketiga Kualifikasi Piala Dunia 2026. Akhir-akhir ini rumput lapangan Stadion GBK yang jadi markas Indonesia dalam babak kedua Kualifikasi Piala Dunia 2026 kerap bermasalah. Pada pertandingan kandang pertama melawan Vietnam, Maret lalu, rumput GBK rusak parah. PPKGBK selalu pengelola pun mendapat kritik deras.',

  'Acara-acara di luar sepak bola itu kerap membuat kondisi rumput tidak sehat dan tidak terlihat bagus saat pertandingan, khususnya laga Timnas Indonesia. Sampai saat melawan Irak, rumput GBK tidak terlihat sempurna meskipun kondisinya lebih bagus dibanding lawan Vietnam. Opsi pindah kandang pun muncul.',

  '"Nanti kami akan sampaikan [rencana pindah dari GBK]," ujar Sumardji saat ditanya kemungkinan menggunakan stadion lain di putaran ketiga kualifikasi. Sumardji tidak membantah kondisi rumput GBK yang masih kurang bagus dalam duel Indonesia vs Irak. PSSI pun berharap PPKGBK bisa lebih memperhatikan kondisi rumput untuk pertandingan Skuad Garuda. "Kami sampai saat ini sudah telepon dengan pengelola GBK karena kondisi rumput kemarin kurang bagus, kami memohon ke pihak GBK supaya betul-betul disiapkan dan diperhatikan kondisi rumput," tutur Sumardji. "Kalau dilihat-lihat sepertinya kondisi rumput GBK kayaknya stres itu, sehingga dengan kondisi itu akan memengaruhi, tadi saya telepon supaya diperhatikan," kata Sumardji menambahkan.',
]

export const headlineArticles: NewsArticle[] = [
  {
    id: '1',

    title:
      'Respons PSSI Soal Opsi Pindah dari GBK jika Lolos Babak 3 Kualifikasi',

    description:
      'Ketua Badan Tim Nasional (BTN) PSSI Sumardji merespons peluang Timnas Indonesia pindah dari Stadion Utama Gelora Bung Karno (GBK) apabila lolos ke putaran ketiga Kualifikasi Piala Dunia 2026.',

    image: headlineImage,

    publishedAt: '22 Januari 2024',

    category: 'Olahraga',

    caption:
      'Rumput GBK tidak kunjung bagus, Timnas Indonesia bisa pindah kandang.',

    content: gbkArticleContent,
  },
]

export const popularArticles: NewsArticle[] = [
  {
    id: '2',

    title:
      'Kenapa Eks Jenderal Israel Kritik Cara IDF Bebaskan 4 Sandera Hamas?',

    description:
      'Berita mengenai kritik seorang mantan jenderal Israel terhadap operasi pembebasan sandera yang dilakukan oleh IDF.',

    image: popularImage1,

    category: 'Politik',

    publishedAt: '22 Jan 2024',

    caption:
      'Ilustrasi berita mengenai operasi pembebasan sandera.',
  },

  {
    id: '3',

    title:
      'Daftar 6 Lahan Tambang Jatah Ormas Agama, NU Dapat Bekas Grup Bakrie',

    description:
      'Berita mengenai alokasi lahan pertambangan bagi organisasi kemasyarakatan keagamaan, termasuk Nahdlatul Ulama.',

    image: popularImage2,

    category: 'Nasional',

    publishedAt: '22 Jan 2024',

    caption:
      'Ilustrasi kawasan pertambangan di Indonesia.',
  },

  {
    id: '4',

    title:
      'Kementerian BUMN Mulai Uji Coba Pegawai Kerja 4 Hari Sepekan',

    description:
      'Kementerian Badan Usaha Milik Negara menjadi sorotan terkait uji coba pengaturan waktu kerja empat hari dalam satu minggu.',

    image: popularImage3,

    category: 'Nasional',

    publishedAt: '22 Jan 2024',

    caption:
      'Kementerian Badan Usaha Milik Negara Republik Indonesia.',
  },
]

export const recommendedArticles: NewsArticle[] = [
  {
    id: '5',

    title:
      'Pj. Gubernur Adhy Tekankan Pelayanan Berkualitas saat Sharing Session di RSUD Dr. Soetomo',

    description:
      'Penjabat Gubernur Adhy menekankan pentingnya pelayanan berkualitas dalam kegiatan sharing session di RSUD Dr. Soetomo.',

    image: recommendedImage1,

    category: 'Nasional',

    publishedAt: '22 Jan 2024',

    caption:
      'Contoh tampilan Figma — foto kegiatan RSUD Dr. Soetomo dengan teks artikel PSSI sebagai konten demonstrasi.',

    content: gbkArticleContent,
  },

  {
    id: '6',

    title:
      'Flypass Bonanza dan Heli Bell 505 Warnai Tupdik dan Wing Day 11 Penerbang TNI AL',

    description:
      'Penampilan flypass Bonanza dan helikopter Bell 505 turut mewarnai kegiatan Tupdik dan Wing Day penerbang TNI Angkatan Laut.',

    image: recommendedImage2,

    category: 'Nasional',

    publishedAt: '22 Jan 2024',

    caption:
      'Kegiatan flypass dalam rangkaian Tupdik dan Wing Day penerbang TNI AL.',
  },

  {
    id: '7',

    title:
      'Perwira Penerbangan TNI AL Raih Gelar Double Degree di PSL Université Paris',

    description:
      'Seorang perwira penerbangan TNI Angkatan Laut meraih gelar double degree di PSL Université Paris.',

    image: recommendedImage3,

    category: 'Nasional',

    publishedAt: '22 Jan 2024',

    caption:
      'Dokumentasi pencapaian akademik perwira penerbangan TNI AL.',
  },

  {
    id: '8',

    title:
      'Bank Jatim QRIS Ramadan Vaganza Resmi Dibuka Selama Sepekan',

    description:
      'Bank Jatim membuka kegiatan QRIS Ramadan Vaganza yang berlangsung selama satu pekan.',

    image: recommendedImage4,

    category: 'Nasional',

    publishedAt: '22 Jan 2024',

    caption:
      'Kegiatan Bank Jatim QRIS Ramadan Vaganza.',
  },

  {
    id: '9',

    title:
      'PLN Sukses Lakukan Pemeliharaan GIS 2 Tahunan PMT GISTET 500kV Gresik',

    description:
      'PLN melaksanakan kegiatan pemeliharaan berkala pada fasilitas GIS PMT GISTET 500 kV Gresik.',

    image: recommendedImage5,

    category: 'Nasional',

    publishedAt: '22 Jan 2024',

    caption:
      'Ilustrasi kegiatan pemeliharaan infrastruktur kelistrikan PLN.',
  },

  {
    id: '10',

    title:
      'Baru Pertama di Indonesia, Profesor ITS Ciptakan Bahan Antiradar',

    description:
      'Profesor Institut Teknologi Sepuluh Nopember mengembangkan inovasi bahan antiradar.',

    image: recommendedImage6,

    category: 'Nasional',

    publishedAt: '22 Jan 2024',

    caption:
      'Ilustrasi berita pengembangan inovasi teknologi oleh ITS.',
  },

  {
    id: '11',

    title:
      'BKD Jatim Bersama BNN Gelar Tes Narkoba Bagi Pegawai Non ASN',

    description:
      'Badan Kepegawaian Daerah Jawa Timur bersama Badan Narkotika Nasional menyelenggarakan tes narkoba bagi pegawai non-ASN.',

    image: recommendedImage7,

    category: 'Nasional',

    publishedAt: '22 Jan 2024',

    caption:
      'Dokumentasi kegiatan terkait pemeriksaan pegawai oleh BKD Jatim dan BNN.',
  },

  {
    id: '12',

    title:
      'Bank Indonesia Prediksi Ekonomi Jatim 2024 Tumbuh Lebih Tinggi',

    description:
      'Bank Indonesia menyampaikan prediksi mengenai pertumbuhan ekonomi Jawa Timur pada tahun 2024.',

    image: recommendedImage8,

    category: 'Nasional',

    publishedAt: '22 Jan 2024',

    caption:
      'Ilustrasi berita perkembangan ekonomi Jawa Timur.',
  },
]

export const allArticles: NewsArticle[] = [
  ...headlineArticles,
  ...popularArticles,
  ...recommendedArticles,
]

export function getArticleById(id: string) {
  return allArticles.find(
    (article) => article.id === id,
  )
}

export function getRelatedArticles(
  currentArticle: NewsArticle,
  limit = 3,
) {
  const candidates = [
    ...recommendedArticles,
    ...popularArticles,
    ...headlineArticles,
  ]

  return candidates
    .filter(
      (article) => article.id !== currentArticle.id,
    )
    .sort(
      (a, b) =>
        Number(
          b.category === currentArticle.category,
        ) -
        Number(
          a.category === currentArticle.category,
        ),
    )
    .slice(0, limit)
}