// CONTRACT — owner: content agent. Image placeholder slot for client files.
// If src loads → shows image. If missing → beautiful gradient placeholder with a travelling glint (or nothing when hideIfMissing).
import type { CSSProperties } from 'react'
export interface ImageSlotProps { src: string; alt: string; className?: string; style?: CSSProperties; hideIfMissing?: boolean; label?: string }
export function ImageSlot({ src, alt, className, style }: ImageSlotProps) {
  return <img src={src} alt={alt} className={className} style={style} />
}
