const API_KEY = import.meta.env.VITE_NEWS_API_KEY || '2cf7d8b2bd564d8e91b923904191fe52'
const BASE = 'https://newsapi.org/v2'

const sleep = (ms) => new Promise(r => setTimeout(r, ms))

export async function fetchTopHeadlines({ country = 'us', category = 'general', page = 1, pageSize = 12, signal }) {
  const url = new URL(`${BASE}/top-headlines`)
  url.searchParams.set('country', country)
  if (category && category !== 'all') url.searchParams.set('category', category)
  url.searchParams.set('page', page)
  url.searchParams.set('pageSize', pageSize)
  const res = await fetch(url.toString(), { headers: { 'X-Api-Key': API_KEY }, signal })
  if (res.status === 429) { await sleep(1000) } // gentle back-off
  if (!res.ok) throw new Error(`Top headlines error: ${res.status}`)
  return res.json()
}

export async function fetchEverything({ q, sortBy = 'publishedAt', page = 1, pageSize = 12, language = 'en', signal }) {
  const url = new URL(`${BASE}/everything`)
  url.searchParams.set('q', q || '')
  url.searchParams.set('sortBy', sortBy) // relevancy | popularity | publishedAt
  url.searchParams.set('page', page)
  url.searchParams.set('pageSize', pageSize)
  url.searchParams.set('language', language)
  const res = await fetch(url.toString(), { headers: { 'X-Api-Key': API_KEY }, signal })
  if (res.status === 429) { await sleep(1000) }
  if (!res.ok) throw new Error(`Search error: ${res.status}`)
  return res.json()
}