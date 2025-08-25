const CATEGORIES = [
    { key: 'general', label: 'Top' },
    { key: 'business', label: 'Business' },
    { key: 'sports', label: 'Sports' },
    { key: 'technology', label: 'Technology' },
    { key: 'health', label: 'Health' },
    { key: 'entertainment', label: 'Entertainment' },
    { key: 'science', label: 'Science' },
  ]
  
  export default function Navbar({ activeCategory, onCategoryChange, onOpenBookmarks, children }) {
    return (
      <header className="sticky top-0 z-50 border-b border-gray-200 bg-white/70 backdrop-blur-xl shadow-sm dark:border-gray-800 dark:bg-gray-900/70">
        <div className="container flex flex-wrap items-center gap-4 py-4">
          {/* Logo */}
          <h1 className="text-2xl font-extrabold tracking-tight text-accent-light dark:text-accent-dark">
            🗞️ NewsHub
          </h1>
  
          {/* Category Pills */}
          <nav className="flex gap-2 overflow-x-auto no-scrollbar">
            {CATEGORIES.map((c) => (
              <button
                key={c.key}
                onClick={() => onCategoryChange(c.key)}
                className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                  activeCategory === c.key
                    ? 'bg-accent-light text-white shadow dark:bg-accent-dark'
                    : 'border border-gray-300 bg-gray-100 text-gray-700 hover:bg-gray-200 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700'
                }`}
              >
                {c.label}
              </button>
            ))}
          </nav>
  
          {/* Right Controls */}
          <div className="ml-auto flex items-center gap-3">
            {children}
            <button
              onClick={onOpenBookmarks}
              className="rounded-full border border-gray-300 bg-white px-4 py-2 text-sm shadow hover:shadow-md dark:border-gray-700 dark:bg-gray-800 dark:text-gray-200"
            >
              🔖 Bookmarks
            </button>
          </div>
        </div>
      </header>
    )
  }