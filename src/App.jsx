import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import Navbar from './components/Navbar'
import SearchBar from './components/SearchBar'
import Filters from './components/Filters'
import NewsList from './components/NewsList'
import ThemeToggle from './components/ThemeToggle'
import BookmarksPanel from './components/BookmarksPanel'
import useLocalStorage from './hooks/useLocalStorage'
import useInfiniteScroll from './hooks/useInfiniteScroll'
import useTheme from './hooks/useTheme'
import { fetchTopHeadlines, fetchEverything } from './api/newsApi'
import "./App.css"

const PAGE_SIZE = 12

export default function App() {
  const [theme, setTheme] = useTheme()

  const [mode, setMode] = useState('category') // 'category' | 'search'
  const [category, setCategory] = useState('general')
  const [country, setCountry] = useLocalStorage('country', 'us')

  const [q, setQ] = useState('')
  const [sortBy, setSortBy] = useLocalStorage('sortBy', 'publishedAt')

  const [articles, setArticles] = useState([])
  const [page, setPage] = useState(1)
  const [total, setTotal] = useState(0)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [bookmarks, setBookmarks] = useLocalStorage('bookmarks', [])

  const [openBookmarks, setOpenBookmarks] = useState(false)
  const controllerRef = useRef(null)

  const hasMore = useMemo(() => articles.length < total, [articles.length, total])

  const resetAndLoad = useCallback(async (params) => {
    setLoading(true); setError(''); setArticles([]); setPage(1); setTotal(0)
    controllerRef.current?.abort()
    controllerRef.current = new AbortController()
    try {
      const firstPage = 1
      const api = params.mode === 'search'
        ? fetchEverything({ q: params.q, sortBy: params.sortBy, page: firstPage, pageSize: PAGE_SIZE, signal: controllerRef.current.signal })
        : fetchTopHeadlines({ country: params.country, category: params.category, page: firstPage, pageSize: PAGE_SIZE, signal: controllerRef.current.signal })
      const data = await api
      setArticles(data.articles || [])
      setTotal(Math.min(data.totalResults || 0, 100)) // NewsAPI caps at 100 results
      setPage(2)
    } catch (e) {
      setError(e.message || 'Failed to load news.')
    } finally {
      setLoading(false)
    }
  }, [])

  const loadMore = useCallback(async () => {
    if (!hasMore || loading) return
    setLoading(true); setError('')
    controllerRef.current?.abort()
    controllerRef.current = new AbortController()
    try {
      const api = mode === 'search'
        ? fetchEverything({ q, sortBy, page, pageSize: PAGE_SIZE, signal: controllerRef.current.signal })
        : fetchTopHeadlines({ country, category, page, pageSize: PAGE_SIZE, signal: controllerRef.current.signal })
      const data = await api
      setArticles(prev => [...prev, ...(data.articles || [])])
      setTotal(prev => Math.max(prev, Math.min(data.totalResults || 0, 100)))
      setPage(p => p + 1)
    } catch (e) {
      setError(e.message || 'Failed to load more.')
    } finally {
      setLoading(false)
    }
  }, [hasMore, loading, mode, q, sortBy, country, category, page])

  const sentinelRef = useInfiniteScroll(() => {
    if (hasMore && !loading) loadMore()
  }, { threshold: 0.2 })

  // initial + whenever filters change
  useEffect(() => {
    resetAndLoad({ mode, q, sortBy, country, category })
  }, [mode, q, sortBy, country, category, resetAndLoad])

  const handleCategoryChange = (cat) => {
    setMode('category')
    setCategory(cat)
  }

  const handleSearch = (query) => {
    setQ(query || '')
    setMode('search')
  }

  const toggleBookmark = (article) => {
    setBookmarks(prev => {
      const exists = prev.find(a => a.url === article.url)
      if (exists) return prev.filter(a => a.url !== article.url)
      // store minimal footprint
      const { title, url, source } = article
      return [{ title, url, source }, ...prev].slice(0, 100)
    })
  }

  const removeBookmark = (a) => {
    setBookmarks(prev => prev.filter(x => x.url !== a.url))
  }

  return (
    <div className="min-h-screen">
      <Navbar
        activeCategory={category}
        onCategoryChange={handleCategoryChange}
        onOpenBookmarks={() => setOpenBookmarks(true)}
      >
        <ThemeToggle theme={theme} setTheme={setTheme} />
      </Navbar>

      <main className="container mt-6 space-y-4">
        <div className="flex flex-col gap-3 md:flex-row md:items-center">
          <SearchBar onSearch={handleSearch} />
          <Filters
            country={country}
            setCountry={setCountry}
            sortBy={sortBy}
            setSortBy={setSortBy}
            searchMode={mode === 'search'}
          />
        </div>

        {/* Status line */}
        <div className="text-sm text-gray-500">
          {mode === 'search'
            ? <>Showing results for <span className="font-medium text-gray-700 dark:text-gray-200">“{q || 'All'}”</span> sorted by <span className="font-medium">{sortBy}</span>.</>
            : <>Top headlines in <span className="font-medium uppercase">{country}</span> — <span className="capitalize font-medium">{category}</span>.</>
          }
        </div>

        {/* Error / Empty */}
        {error && (
          <div className="rounded-xl border border-red-300 bg-red-50 p-4 text-red-700 dark:border-red-800 dark:bg-red-900/30 dark:text-red-300">
            {error.includes('426') || error.includes('429')
              ? 'Rate limit hit; please try again in a moment.'
              : error}
          </div>
        )}

        {!loading && !error && !articles.length && (
          <div className="rounded-xl border p-6 text-center text-gray-600 dark:text-gray-300">
            No results. Try another keyword or adjust filters.
          </div>
        )}

        {/* List */}
        <NewsList items={articles} onToggleBookmark={toggleBookmark} bookmarks={bookmarks} />

        {/* Infinite scroll sentinel */}
        <div ref={sentinelRef} className="h-12" />

        {/* Loader */}
        {loading && (
          <div className="flex items-center justify-center py-8">
            <div className="h-6 w-6 animate-spin rounded-full border-2 border-gray-300 border-t-transparent dark:border-gray-600"></div>
            <span className="ml-3 text-sm text-gray-500">Loading…</span>
          </div>
        )}
      </main>

      <footer className="container my-10 text-center text-xs text-gray-500">
        Powered by NewsAPI.org • This demo fetches live news with infinite scroll, bookmarks, and dark mode.
      </footer>

      <BookmarksPanel
        open={openBookmarks}
        items={bookmarks}
        onClose={() => setOpenBookmarks(false)}
        onRemove={removeBookmark}
      />
    </div>
  )
}