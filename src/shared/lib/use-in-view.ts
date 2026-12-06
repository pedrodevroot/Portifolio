import { useEffect, useRef, useState } from 'react'

/**
 * Fica `true` na primeira vez que o elemento entra na tela e não volta (efeito "once").
 * Usado pelo <Section> para trocar data-reveal="false" → "true".
 */
export function useInView<T extends Element = HTMLElement>(
  threshold = 0.15,
  rootMargin = '0px 0px -10% 0px',
) {
  const ref = useRef<T>(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const element = ref.current
    if (!element || inView) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setInView(true)
          observer.disconnect()
        }
      },
      { threshold, rootMargin },
    )
    observer.observe(element)
    return () => observer.disconnect()
  }, [inView, threshold, rootMargin])

  return { ref, inView }
}
