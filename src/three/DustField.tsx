// CONTRACT — owner: 3D agent. Barely-visible drifting silver dust behind a section. Fills its parent (absolute inset 0).
export function DustField({ className, density = 1 }: { className?: string; density?: number }) {
  void density
  return <div className={className} style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }} />
}
