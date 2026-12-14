import { useState, useEffect } from 'react'

// Custom hook: the returned value updates only after the user
// has stopped changing `value` for `delay` milliseconds.
export default function useDebounce(value, delay = 500) {
  const [debouncedValue, setDebouncedValue] = useState(value)

  useEffect(() => {
    // start a timer every time the value changes
    const timer = setTimeout(() => setDebouncedValue(value), delay)

    // cleanup: if the value changes again, cancel the old timer
    return () => clearTimeout(timer)
  }, [value, delay])

  return debouncedValue
}
