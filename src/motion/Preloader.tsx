// CONTRACT — owner: animation agent. Horizon line fills with a 0–100 counter, bends into a ring, screen opens.
// Calls onComplete exactly once when the page is revealed.
import { useEffect } from 'react'
export function Preloader({ onComplete }: { onComplete: () => void }) {
  useEffect(() => { onComplete() }, [onComplete])
  return null
}
