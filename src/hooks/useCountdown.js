import { useEffect, useState } from 'react'

const calc = (target) => {
  const diff = Math.max(0, target.getTime() - Date.now())
  return {
    days: Math.floor(diff / 86400000),
    hours: Math.floor((diff / 3600000) % 24),
    minutes: Math.floor((diff / 60000) % 60),
    seconds: Math.floor((diff / 1000) % 60),
    finished: diff === 0,
  }
}

/** `target` debe ser un Date estable (memoízalo). */
export function useCountdown(target) {
  const [time, setTime] = useState(() => calc(target))

  useEffect(() => {
    setTime(calc(target))
    const id = setInterval(() => setTime(calc(target)), 1000)
    return () => clearInterval(id)
  }, [target])

  return time
}
