export default function BookmarksPanel({ open, items, onClose, onRemove }) {
    if (!open) return null
    return (
      <div className="fixed inset-0 z-50">
        <div className="absolute inset-0 bg-black/40" onClick={onClose} />
        <div className="absolute right-0 top-0 h-full w-full max-w-md overflow-y-auto border-l bg-white p-4 shadow-xl dark:bg-gray-900">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-lg font-semibold">Bookmarks</h2>
            <button className="rounded-lg border px-3 py-1 hover:bg-gray-100 dark:hover:bg-gray-800" onClick={onClose}>Close</button>
          </div>
          {items?.length ? (
            <ul className="space-y-4">
              {items.map((a, i) => (
                <li key={`${a.url}-${i}`} className="rounded-xl border p-3 dark:border-gray-700">
                  <a href={a.url} target="_blank" rel="noreferrer" className="font-medium hover:underline">{a.title}</a>
                  <div className="mt-2 flex items-center gap-2">
                    <button
                      onClick={() => onRemove(a)}
                      className="rounded-lg border px-2 py-1 text-sm hover:bg-gray-100 dark:hover:bg-gray-800"
                    >
                      Remove
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-sm text-gray-500">No bookmarks yet.</p>
          )}
        </div>
      </div>
    )
  }