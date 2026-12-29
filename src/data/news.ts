import type { NewsArticle } from '../types/news'

export function getRelatedNews(article: NewsArticle, candidates: NewsArticle[], limit = 3) {
  const seen = new Set<string>([article.sourceUrl ?? article.id])
  return candidates.filter((candidate) => {
    const key = candidate.sourceUrl ?? candidate.id
    if (seen.has(key)) return false
    seen.add(key)
    return true
  }).sort((a, b) =>
    Number(b.category === article.category) - Number(a.category === article.category)
  ).slice(0, limit)
}
