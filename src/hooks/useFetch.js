import { useState, useEffect } from 'react'

// Custom hook: fetches data from a URL and gives back data, loading and error
export default function useFetch(url) {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    // AbortController lets us cancel the request if the component is removed
    const controller = new AbortController()
    setLoading(true)
    setError(null)

    fetch(url, { signal: controller.signal })
      .then((res) => {
        if (!res.ok) throw new Error(`Request failed (${res.status})`)
        return res.json()
      })
      .then((json) => {
        setData(json)
        setLoading(false)
      })
      .catch((err) => {
        if (err.name === 'AbortError') return // cancelled on purpose, not a real error
        setError(err.message)
        setLoading(false)
      })

    return () => controller.abort()
  }, [url])

  return { data, loading, error }
}
