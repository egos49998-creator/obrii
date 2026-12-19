// CONTRACT — owner: animation agent. Lenis + GSAP ScrollTrigger sync. Wraps the app once.
// Also: scroll to top on route change; disabled (native scroll) under prefers-reduced-motion.
import type { ReactNode } from 'react'
import type Lenis from 'lenis'

let instance: Lenis | null = null
export const getLenis = () => instance
export const setLenisInstance = (l: Lenis | null) => { instance = l }

export function SmoothScroll({ children }: { children: ReactNode }) {
  return <>{children}</>
}
