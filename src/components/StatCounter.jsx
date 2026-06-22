import { useEffect, useRef, useState } from 'react'

export default function StatCounter({ target, suffix = '', duration = 1500 }) {
  const [count, setCount] = useState(0)
  const domRef = useRef()
  const [hasStarted, setHasStarted] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasStarted) {
            setHasStarted(true)
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.1 }
    )

    const current = domRef.current
    if (current) {
      observer.observe(current)
    }

    return () => {
      if (current) {
        observer.unobserve(current)
      }
    }
  }, [hasStarted])

  useEffect(() => {
    if (!hasStarted) return

    // Respect reduced motion settings
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) {
      setCount(parseFloat(target))
      return
    }

    const end = parseFloat(target)
    if (isNaN(end)) return

    let start = 0
    const isDecimal = target.toString().includes('.')
    const increment = isDecimal ? 0.1 : 1
    const steps = end / increment
    const stepTime = Math.max(Math.floor(duration / steps), 16) // roughly 60fps cap

    const timer = setInterval(() => {
      start += increment
      if (start >= end) {
        setCount(end)
        clearInterval(timer)
      } else {
        setCount(isDecimal ? parseFloat(start.toFixed(1)) : Math.floor(start))
      }
    }, stepTime)

    return () => clearInterval(timer)
  }, [hasStarted, target, duration])

  return (
    <span ref={domRef} className="font-mono text-4xl md:text-5xl font-bold bg-gradient-to-r from-accent-cyan to-accent-violet bg-clip-text text-transparent">
      {count}{suffix}
    </span>
  )
}
