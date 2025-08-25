const COUNTRIES = [
    { code: 'us', name: 'United States' },
    { code: 'in', name: 'India' },
    { code: 'gb', name: 'United Kingdom' },
    { code: 'au', name: 'Australia' },
    { code: 'ca', name: 'Canada' },
    { code: 'za', name: 'South Africa' },
  ]
  
  const SORTS = [
    { key: 'relevancy', label: 'Relevancy' },
    { key: 'popularity', label: 'Popularity' },
    { key: 'publishedAt', label: 'Published date' },
  ]
  
  export default function Filters({ country, setCountry, sortBy, setSortBy, searchMode }) {
    return (
      <div className="flex flex-wrap items-center gap-3">
        <label className="text-sm">Country/Region</label>
        <select
          value={country}
          onChange={e => setCountry(e.target.value)}
          className="rounded-lg border px-3 py-2 text-sm"
          title="Country filter"
        >
          {COUNTRIES.map(c => <option key={c.code} value={c.code}>{c.name}</option>)}
        </select>
  
        <div className={`${searchMode ? 'flex' : 'hidden'} items-center gap-2`}>
          <label className="text-sm">Sort by</label>
          <select
            value={sortBy}
            onChange={e => setSortBy(e.target.value)}
            className="rounded-lg border px-3 py-2 text-sm"
            title="Sort search results"
          >
            {SORTS.map(s => <option key={s.key} value={s.key}>{s.label}</option>)}
          </select>
        </div>
      </div>
    )
  }