// CONTRACT — owner: 3D agent. Hero ring made of particles that merge into liquid silver and freeze.
// Fills its parent. Waits for useApp().loaded before the intro. Mouse tilt + cursor light; gyroscope on mobile
// (renders its own small "enable tilt" button on iOS when permission is required).
export function HeroRing({ className }: { className?: string }) {
  return <div className={className} style={{ width: '100%', height: '100%' }} />
}

/** Particle ring for the thank-you page (gathers into a ring, gently breathes). Fills its parent. */
export function ThanksRing({ className }: { className?: string }) {
  return <div className={className} style={{ width: '100%', height: '100%' }} />
}
