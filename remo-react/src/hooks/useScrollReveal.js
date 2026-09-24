import { useEffect } from 'react'

/**
 * Observes elements with `.reveal` class and adds `.visible`
 * when they enter the viewport — replicating the original script.js behaviour.
 */
export function useScrollReveal() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry, i) => {
          if (entry.isIntersecting) {
            setTimeout(() => entry.target.classList.add('visible'), i * 80)
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.12 }
    )

    const elements = document.querySelectorAll('.reveal')
    elements.forEach((element) => observer.observe(element))

    // IntersectionObserver can be deferred by browsers during a cold load.
    // Make above-the-fold content visible without waiting for the first callback.
    const timer = setTimeout(() => {
      elements.forEach((element) => {
        const rect = element.getBoundingClientRect()
        if (rect.top < window.innerHeight && rect.bottom > 0) {
          element.classList.add('visible')
          observer.unobserve(element)
        }
      })
    }, 180)

    return () => {
      clearTimeout(timer)
      observer.disconnect()
    }
  }, [])
}
