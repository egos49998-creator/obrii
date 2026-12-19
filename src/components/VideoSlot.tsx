// CONTRACT — owner: content agent. Plays src (muted, loop, playsInline, autoplay) if the file exists; otherwise renders fallback.
import type { ReactNode } from 'react'
export function VideoSlot({ src, fallback, className }: { src: string; fallback?: ReactNode; className?: string }) {
  void src
  return <div className={className}>{fallback}</div>
}
