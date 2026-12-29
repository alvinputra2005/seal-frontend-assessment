import { categorySlugs, getCategoryFromSlug } from '../data/categories'
import type { Category, NewsCategory } from '../data/categories'
import type { NewsArticle } from '../types/news'

const PRIMARY_API = 'https://berita-indo-api-next.vercel.app'
const BACKUP_API = 'https://api-berita-indonesia-iota.vercel.app'
const CACHE_TTL = 3 * 60 * 1000
const REQUEST_TIMEOUT = 10_000
const ARTICLE_CACHE_KEY = 'berita-kini:articles:v1'
const MAX_SAVED_ARTICLES = 300

export type NewsFeed = NewsCategory | 'ANTARA'
type Provider = 'primary' | 'backup'
type Source = NonNullable<NewsArticle['source']>

export interface FeedResult {
  articles: NewsArticle[]
  provider: Provider
  feed: NewsFeed
}

type JsonObject = Record<string, unknown>

function object(value: unknown): JsonObject {
  return value !== null && typeof value === 'object' && !Array.isArray(value)
    ? value as JsonObject
    : {}
}

function cleanText(value: unknown): string {
  if (typeof value !== 'string') return ''
  // RSS text can contain HTML entities or markup. Render text, never raw HTML.
  if (typeof document !== 'undefined' && /[<&]/.test(value)) {
    const template = document.createElement('template')
    template.innerHTML = value
    // Template contents are inert; discard scripts/styles and keep text only.
    template.content.querySelectorAll('script, style').forEach((node) => node.remove())
    return (template.content.textContent ?? '').replace(/\s+/g, ' ').trim()
  }
  return value.replace(/\s+/g, ' ').trim()
}

function httpUrl(value: unknown): string {
  if (typeof value !== 'string' || !value.trim()) return ''
  try {
    const url = new URL(value.startsWith('//') ? 'https:' + value : value)
    if (url.protocol !== 'https:' && url.protocol !== 'http:') return ''
    if (url.username || url.password) return ''
    url.hash = ''
    return url.href
  } catch {
    return ''
  }
}

function sourceFromUrl(url: string): Source | undefined {
  try {
    const host = new URL(url).hostname.toLowerCase()
    if (host === 'cnnindonesia.com' || host.endsWith('.cnnindonesia.com')) return 'CNN Indonesia'
    if (host === 'antaranews.com' || host.endsWith('.antaranews.com')) return 'ANTARA'
  } catch {
    // Invalid or unavailable URL.
  }
  return undefined
}

function base64UrlEncode(value: string): string {
  const bytes = new TextEncoder().encode(value)
  return btoa(Array.from(bytes, (byte) => String.fromCharCode(byte)).join(''))
    .replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '')
}

function base64UrlDecode(value: string): string {
  const encoded = value.replace(/-/g, '+').replace(/_/g, '/')
  const padded = encoded.padEnd(Math.ceil(encoded.length / 4) * 4, '=')
  return new TextDecoder().decode(Uint8Array.from(atob(padded), (char) => char.charCodeAt(0)))
}

function createId(source: Source, url: string): string {
  return (source === 'CNN Indonesia' ? 'cnn' : 'antara') + '~' + base64UrlEncode(url)
}

export function getArticleReference(id: string | undefined) {
  if (!id || id.length > 4096) return null
  const match = /^(cnn|antara)~([A-Za-z0-9_-]+)$/.exec(id)
  if (!match) return null
  try {
    const sourceUrl = httpUrl(base64UrlDecode(match[2]))
    const source: Source = match[1] === 'cnn' ? 'CNN Indonesia' : 'ANTARA'
    if (!sourceUrl || sourceFromUrl(sourceUrl) !== source) return null
    return { source, sourceUrl }
  } catch {
    return null
  }
}

function cnnCategory(url: string, fallback: NewsCategory): NewsCategory {
  const segments = new URL(url).pathname.split('/')
  return segments.map(getCategoryFromSlug).find(Boolean) ?? fallback
}

function formatDate(timestamp: number | undefined): string {
  return timestamp === undefined ? 'Tanggal tidak tersedia' : new Intl.DateTimeFormat('id-ID', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'Asia/Jakarta',
  }).format(new Date(timestamp))
}

function getImage(raw: JsonObject): string {
  const image = object(raw.image)
  return httpUrl(image.large) || httpUrl(image.small)
    || httpUrl(raw.image) || httpUrl(raw.thumbnail)
}

function getPosts(payload: unknown): unknown[] {
  const root = object(payload)
  if (root.success === false) throw new Error('API mengembalikan respons gagal.')
  // Primary: { data: [...] }; backup: { data: { posts: [...] } }.
  if (Array.isArray(root.data)) return root.data
  const data = object(root.data)
  if (Array.isArray(data.posts)) return data.posts
  throw new Error('Format respons API tidak dikenali.')
}

export function normalizeNews(payload: unknown, feed: NewsFeed): NewsArticle[] {
  const posts = getPosts(payload)
  const source: Source = feed === 'ANTARA' ? 'ANTARA' : 'CNN Indonesia'
  const seen = new Set<string>()
  const articles: NewsArticle[] = []

  for (const post of posts) {
    const raw = object(post)
    const title = cleanText(raw.title)
    const sourceUrl = httpUrl(raw.link)
    if (!title || !sourceUrl || sourceFromUrl(sourceUrl) !== source || seen.has(sourceUrl)) continue

    seen.add(sourceUrl)
    // CNN primary provides contentSnippet; ANTARA and the backup provide description.
    const description = cleanText(raw.contentSnippet) || cleanText(raw.description)
    const image = getImage(raw)
    const date = Date.parse(String(raw.isoDate ?? raw.pubDate ?? ''))
    const publishedTimestamp = Number.isFinite(date) ? date : undefined

    articles.push({
      id: createId(source, sourceUrl),
      title,
      description,
      image,
      publishedAt: formatDate(publishedTimestamp),
      publishedTimestamp,
      category: feed === 'ANTARA' ? 'Terbaru' : cnnCategory(sourceUrl, feed),
      source,
      sourceUrl,
      // The feed does not supply photographer credits or full article bodies.
      caption: image ? 'Sumber gambar pada feed: ' + source : undefined,
    })
  }

  if (posts.length && !articles.length) {
    throw new Error('Data artikel tidak dapat dibaca.')
  }

  return articles
}

export function categoryToFeed(category: Category): NewsFeed {
  return category === 'Beranda' ? 'Terbaru' : category
}

export function articleToFeed(article: NewsArticle): NewsFeed {
  if (article.source === 'ANTARA') return 'ANTARA'
  const category = article.category
  if (category && Object.hasOwn(categorySlugs, category)) return category as NewsCategory
  return 'Terbaru'
}

export function getEndpoint(feed: NewsFeed, provider: Provider): string {
  if (feed === 'ANTARA') {
    return provider === 'primary'
      ? PRIMARY_API + '/api/antara-news/top-news'
      : BACKUP_API + '/antara/terbaru/'
  }
  const slug = categorySlugs[feed]
  if (provider === 'primary') {
    return PRIMARY_API + '/api/cnn-news' + (feed === 'Terbaru' ? '' : '/' + slug)
  }
  // The supplied backup uses camelCase, tested: /cnn/gayaHidup/.
  return BACKUP_API + '/cnn/' + (feed === 'Gaya Hidup' ? 'gayaHidup' : slug) + '/'
}

async function fetchProvider(feed: NewsFeed, provider: Provider): Promise<FeedResult> {
  const controller = new AbortController()
  const timeout = setTimeout(() => controller.abort(), REQUEST_TIMEOUT)
  try {
    const response = await fetch(getEndpoint(feed, provider), { signal: controller.signal })
    if (!response.ok) throw new Error('HTTP ' + response.status)
    const payload: unknown = await response.json()
    return { articles: normalizeNews(payload, feed), provider, feed }
  } finally {
    clearTimeout(timeout)
  }
}

const feedCache = new Map<NewsFeed, { result: FeedResult; savedAt: number }>()
const pendingFeeds = new Map<NewsFeed, Promise<FeedResult>>()
const articleCache = new Map<string, NewsArticle>()
let snapshotsRestored = false

function restoreSnapshots() {
  if (snapshotsRestored) return
  snapshotsRestored = true
  try {
    const items: unknown = JSON.parse(sessionStorage.getItem(ARTICLE_CACHE_KEY) ?? '[]')
    if (!Array.isArray(items)) return
    for (const item of items.slice(-MAX_SAVED_ARTICLES)) {
      const candidate = object(item)
      const reference = typeof candidate.id === 'string' ? getArticleReference(candidate.id) : null
      if (reference && candidate.sourceUrl === reference.sourceUrl &&
        typeof candidate.title === 'string' && typeof candidate.description === 'string' &&
        typeof candidate.image === 'string' && typeof candidate.publishedAt === 'string') {
        articleCache.set(candidate.id as string, candidate as unknown as NewsArticle)
      }
    }
  } catch {
    // Storage can be unavailable; the feed can still be used.
  }
}

function rememberArticles(articles: NewsArticle[]) {
  restoreSnapshots()
  for (const article of articles) {
    articleCache.delete(article.id)
    articleCache.set(article.id, article)
  }
  while (articleCache.size > MAX_SAVED_ARTICLES) {
    const oldest = articleCache.keys().next().value
    if (oldest === undefined) break
    articleCache.delete(oldest)
  }
  try {
    sessionStorage.setItem(ARTICLE_CACHE_KEY, JSON.stringify([...articleCache.values()]))
  } catch {
    // Ignore disabled storage or quota errors.
  }
}

export function fetchNews(feed: NewsFeed, force = false): Promise<FeedResult> {
  const existing = pendingFeeds.get(feed)
  if (existing) return existing

  const cached = feedCache.get(feed)
  if (!force && cached && Date.now() - cached.savedAt < CACHE_TTL) {
    return Promise.resolve(cached.result)
  }

  const pending = (async () => {
    let emptyResult: FeedResult | undefined
    for (const provider of ['primary', 'backup'] as const) {
      try {
        const result = await fetchProvider(feed, provider)
        if (result.articles.length) {
          feedCache.set(feed, { result, savedAt: Date.now() })
          rememberArticles(result.articles)
          return result
        }
        emptyResult = result
      } catch (error) {
        console.warn('[Berita Kini] ' + provider + ' / ' + feed, error)
      }
    }
    if (emptyResult) return emptyResult
    throw new Error('Berita belum dapat dimuat. Periksa koneksi internet lalu coba lagi.')
  })().finally(() => pendingFeeds.delete(feed))

  pendingFeeds.set(feed, pending)
  return pending
}

export async function fetchArticle(id: string): Promise<NewsArticle | null> {
  const reference = getArticleReference(id)
  if (!reference) return null

  restoreSnapshots()
  const saved = articleCache.get(id)
  if (saved) return saved

  // A direct URL can recover its article from an allowlisted feed after refresh.
  const feed = reference.source === 'ANTARA' ? 'ANTARA' : cnnCategory(reference.sourceUrl, 'Terbaru')
  const candidates: NewsFeed[] = feed === 'ANTARA' || feed === 'Terbaru'
    ? [feed]
    : [feed, 'Terbaru']

  let anySuccessfulFeed = false
  for (const candidate of candidates) {
    try {
      const result = await fetchNews(candidate)
      anySuccessfulFeed = true
      const article = result.articles.find((item) => item.id === id)
      if (article) return article
      // If the article was linked from backup while primary was unavailable,
      // check the backup list too (it can have different active entries).
      if (result.provider === 'primary') {
        try {
          const backup = await fetchProvider(candidate, 'backup')
          rememberArticles(backup.articles)
          const alternate = backup.articles.find((item) => item.id === id)
          if (alternate) return alternate
        } catch {
          // A successful primary list is sufficient to show not found.
        }
      }
    } catch {
      // Try the remaining relevant feed.
    }
  }

  if (!anySuccessfulFeed) throw new Error('Detail berita belum dapat dimuat. Coba lagi.')
  return null
}

