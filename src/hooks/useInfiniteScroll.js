import { useEffect, useRef } from 'react'

export default function useInfiniteScroll(onIntersect, { root = null, rootMargin = '0px', threshold = 1.0 } = {}) {
  const sentinelRef = useRef(null)
  useEffect(() => {
    if (!sentinelRef.current) return
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => { if (entry.isIntersecting) onIntersect() })
    }, { root, rootMargin, threshold })
    observer.observe(sentinelRef.current)
    return () => observer.disconnect()
  }, [onIntersect, root, rootMargin, threshold])
  return sentinelRef
}