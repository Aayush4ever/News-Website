import { useState } from 'react'

export default function SearchBar({ onSearch }) {
  const [q, setQ] = useState('')
  return (
    <form
      onSubmit={e => { e.preventDefault(); onSearch(q.trim()) }}
      className="flex w-full gap-2"
    >
      <input
        value={q}
        onChange={e => setQ(e.target.value)}
        placeholder="Search news (e.g., AI, spaceX, cricket)..."
        className="flex-1 rounded-lg border px-4 py-2 outline-none focus:ring"
      />
      <button
        className="rounded-lg bg-gray-900 px-4 py-2 text-white hover:opacity-90 dark:bg-white dark:text-gray-900"
        type="submit"
      >
        Search
      </button>
    </form>
  )
}