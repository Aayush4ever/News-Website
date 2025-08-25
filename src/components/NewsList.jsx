import NewsCard from './NewsCard'

export default function NewsList({ items, onToggleBookmark, bookmarks }) {
  const ids = new Set((bookmarks || []).map(b => b.url))
  return (
    <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
      {items.map((a, idx) => (
        <NewsCard
          key={`${a.url}-${idx}`}
          article={a}
          onToggleBookmark={onToggleBookmark}
          isBookmarked={ids.has(a.url)}
        />
      ))}
    </div>
  )
}