import { useRef, useEffect, useState } from 'react'
import './RevealOnScroll.css'

export default function RevealOnScroll({ children, className = '' }) {
  const ref = useRef(null)
  const [revealed, setRevealed] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setRevealed(true)
            break
          }
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={ref}
      className={`reveal ${revealed ? 'reveal--visible' : ''} ${className}`.trim()}
    >
      {children}
    </div>
  )
}
