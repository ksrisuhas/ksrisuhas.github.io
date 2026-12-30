import { useEffect, useState } from 'react'
import snapshot from './data/leetcode.json'

const endpoint = 'https://raw.githubusercontent.com/ksrisuhas/ksrisuhas/main/leetcode.json'
const cacheKey = 'leetcode:' + snapshot.username
const interval = 120_000

function valid(data: unknown): data is typeof snapshot {
  if (!data || typeof data !== 'object') return false
  const {username,total,easy,medium,hard} = data as typeof snapshot
  return username === snapshot.username && total > 0 &&
    [total,easy,medium,hard].every(n => Number.isSafeInteger(n) && n >= 0) &&
    total === easy + medium + hard
}

function initial() {
  try {
    const saved = JSON.parse(localStorage.getItem(cacheKey) || 'null')
    if (valid(saved)) return saved
  } catch { /* A bundled snapshot is available offline. */ }
  return snapshot
}

export function useLeetCode() {
  const [stats, setStats] = useState(initial)
  useEffect(() => {
    let lastRequest = 0
    const controller = new AbortController()
    async function refresh() {
      if (document.hidden || Date.now()-lastRequest < interval-1000) return
      lastRequest = Date.now()
      try {
        const bucket = Math.floor(lastRequest/interval)
        const response = await fetch(endpoint+'?v='+bucket, {
          signal: AbortSignal.any([controller.signal, AbortSignal.timeout(10000)]),
          credentials: 'omit', referrerPolicy: 'no-referrer',
        })
        if (!response.ok) return
        const data: unknown = await response.json()
        if (valid(data) && !controller.signal.aborted) {
          setStats(data)
          localStorage.setItem(cacheKey, JSON.stringify(data))
        }
      } catch { /* Retain the last known counts on network or storage failures. */ }
    }
    void refresh()
    const timer = window.setInterval(refresh, interval)
    document.addEventListener('visibilitychange',refresh)
    return () => {
      controller.abort()
      clearInterval(timer)
      document.removeEventListener('visibilitychange',refresh)
    }
  },[])
  return stats
}
