// CONTRACT — owner: animation agent. Reusable motion primitives. Keep names and props; implement freely.
import type { CSSProperties, ElementType, ReactNode } from 'react'

/** Element slightly pulled toward the cursor. Wrap a single button/link. */
export function Magnetic({ children, strength = 0.35, className }: { children: ReactNode; strength?: number; className?: string }) {
  void strength
  return <span className={className} style={{ display: 'inline-block' }}>{children}</span>
}

/** Text that reveals by chars / words / lines from darkness. trigger 'mount' plays after preloader; 'scroll' on enter. */
export function SplitReveal({
  as: Tag = 'div', children, type = 'chars', trigger = 'scroll', delay = 0, className, style,
}: { as?: ElementType; children: string; type?: 'chars' | 'words' | 'lines'; trigger?: 'mount' | 'scroll'; delay?: number; className?: string; style?: CSSProperties }) {
  void type; void trigger; void delay
  return <Tag className={className} style={style}>{children}</Tag>
}

/** Hover link text: current text slides up, a copy rises from below. Put inside a/button. */
export function RollText({ children, className }: { children: string; className?: string }) {
  return <span className={className}>{children}</span>
}

/** clip-path mask reveal on scroll (for images, 3D windows, blocks). */
export function Reveal({ children, className, style, direction = 'up', delay = 0 }: { children: ReactNode; className?: string; style?: CSSProperties; direction?: 'up' | 'down' | 'left' | 'right' | 'center'; delay?: number }) {
  void direction; void delay
  return <div className={className} style={style}>{children}</div>
}

/** Scroll parallax. speed: -1..1 (fraction of viewport travel). */
export function Parallax({ children, speed = 0.15, className, style }: { children: ReactNode; speed?: number; className?: string; style?: CSSProperties }) {
  void speed
  return <div className={className} style={style}>{children}</div>
}

/** Infinite marquee; accelerates with scroll velocity and flips direction with scroll direction. */
export function Marquee({ children, baseSpeed = 1, className }: { children: ReactNode; baseSpeed?: number; className?: string }) {
  void baseSpeed
  return <div className={className}>{children}</div>
}

/** Pinned horizontal scroll on desktop; native swipe with scroll-snap on mobile / reduced motion. */
export function HorizontalScroll({ children, className, trackClassName }: { children: ReactNode; className?: string; trackClassName?: string }) {
  return <div className={className}><div className={trackClassName} style={{ display: 'flex' }}>{children}</div></div>
}

/** Number that tweens to its new value (cart totals). */
export function AnimatedNumber({ value, format = (n: number) => String(Math.round(n)), className }: { value: number; format?: (n: number) => string; className?: string }) {
  return <span className={className}>{format(value)}</span>
}
