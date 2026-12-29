import { useEffect } from 'react'

import {
  BrowserRouter,
  Routes,
  Route,
  useLocation,
  Link,
} from 'react-router-dom'

// Pages
import Home from './pages/Home'
import NewsDetail from './pages/NewsDetail'

// Scroll to top or anchor on navigation
function ScrollManager() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (hash) {
      const frame = requestAnimationFrame(() => {
        document
          .getElementById(hash.slice(1))
          ?.scrollIntoView({
            behavior: 'smooth',
            block: 'start',
          })
      })

      return () => cancelAnimationFrame(frame)
    }

    window.scrollTo(0, 0)
  }, [pathname, hash])

  return null
}

// Fallback page
function NotFoundPage() {
  return (
    <main
      className="flex min-h-screen flex-col
      items-center justify-center gap-4
      px-6 text-center"
    >
      <h1
        className="text-6xl font-bold
        text-[#0090FF]"
      >
        404
      </h1>

      <p className="text-xl font-semibold">
        Halaman tidak ditemukan
      </p>

      <Link
        to="/"
        className="rounded-lg bg-[#0090FF]
        px-5 py-3 text-white"
      >
        Kembali ke Beranda
      </Link>
    </main>
  )
}

// Application routes
export default function App() {
  return (
    <BrowserRouter>
      <ScrollManager />

      <Routes>
        <Route
          path="/"
          element={<Home />}
        />

        <Route
          path="/news/:id"
          element={<NewsDetail />}
        />

        <Route
          path="*"
          element={<NotFoundPage />}
        />
      </Routes>
    </BrowserRouter>
  )
}