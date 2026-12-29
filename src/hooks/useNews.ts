import { useCallback, useEffect, useState } from 'react'
import { fetchArticle, fetchNews } from '../services/newsApi'
import type { FeedResult, NewsFeed } from '../services/newsApi'
import type { NewsArticle } from '../types/news'

interface RequestState<T> {
  key: string
  data: T | null
  error: string | null
}

function useRequest<T>(
  resource: string | null,
  loader: (force: boolean) => Promise<T>,
) {
  const [attempt, setAttempt] = useState(0)
  const [state, setState] = useState<RequestState<T> | null>(null)
  const key = JSON.stringify([resource, attempt])

  useEffect(() => {
    if (resource === null) return
    let active = true

    loader(attempt > 0).then(
      (data) => {
        if (active) setState({ key, data, error: null })
      },
      (error: unknown) => {
        if (active) setState({
          key,
          data: null,
          error: error instanceof Error ? error.message : 'Terjadi kesalahan saat memuat berita.',
        })
      },
    )

    return () => { active = false }
  }, [resource, key, loader, attempt])

  const current = resource !== null && state?.key === key ? state : null

  return {
    data: current?.data ?? null,
    error: current?.error ?? null,
    loading: resource !== null && !current,
    retry: () => setAttempt((previous) => previous + 1),
  }
}

export function useNews(feed: NewsFeed | null) {
  const loader = useCallback((force: boolean): Promise<FeedResult> =>
    feed === null ? Promise.reject(new Error('Feed tidak tersedia.')) : fetchNews(feed, force),
  [feed])
  return useRequest(feed, loader)
}

export function useArticle(id: string | undefined) {
  const loader = useCallback((): Promise<NewsArticle | null> => fetchArticle(id ?? ''), [id])
  return useRequest(id ?? '', loader)
}
