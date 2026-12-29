export interface NewsArticle {
  id: string
  title: string
  description: string
  image: string
  publishedAt: string
  category?: string
  content?: string[]
  caption?: string
  sourceUrl?: string
  source?: 'CNN Indonesia' | 'ANTARA'
  publishedTimestamp?: number
}
