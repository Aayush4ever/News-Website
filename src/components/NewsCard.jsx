import { formatDistanceToNow } from '../utils/date'

const placeholder =
  'https://images.unsplash.com/photo-1526378722484-bd91ca387e72?q=80&w=1200&auto=format&fit=crop'

export default function NewsCard({ article, onToggleBookmark, isBookmarked }) {
  const {
    urlToImage, title, description, author, publishedAt, url, source,
  } = article
  const img = urlToImage || placeholder

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border bg-white shadow-sm transition hover:shadow-md dark:bg-gray-900">
      <div className="relative aspect-video overflow-hidden">
        <img
          src={img}
          alt={title || 'News image'}
          className="h-full w-full object-cover transition group-hover:scale-105"
          loading="lazy"
        />
        <span className="absolute left-2 top-2 rounded-full bg-black/70 px-2 py-1 text-xs text-white">
          {source?.name || 'Source'}
        </span>
      </div>
      <div className="flex flex-1 flex-col gap-2 p-4">
        <h3 className="line-clamp-2 text-lg font-semibold">{title}</h3>
        <p className="line-clamp-3 text-sm text-gray-600 dark:text-gray-300">{description || 'No description available.'}</p>
        <div className="mt-auto flex items-center justify-between text-xs text-gray-500">
          <span>{author || 'Unknown Author'}</span>
          <span>{formatDistanceToNow(publishedAt)}</span>
        </div>
        <div className="mt-3 flex items-center gap-2">
          <a
            href={url}
            target="_blank"
            rel="noreferrer"
            className="flex-1 rounded-lg bg-gray-900 px-3 py-2 text-center text-sm text-white hover:opacity-90 dark:bg-white dark:text-gray-900"
          >
            Read Full Article ↗
          </a>
          <button
            onClick={() => onToggleBookmark(article)}
            className={`rounded-lg border px-3 py-2 text-sm ${isBookmarked ? 'bg-yellow-100 dark:bg-yellow-900/40' : 'hover:bg-gray-100 dark:hover:bg-gray-800'}`}
            title={isBookmarked ? 'Remove bookmark' : 'Save for later'}
          >
            {isBookmarked ? '★' : '☆'}
          </button>
        </div>
      </div>
    </article>
  )
}