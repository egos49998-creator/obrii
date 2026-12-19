// CONTRACT — owner: 3D agent. Exploded view of a ring driven by an external scroll progress.
// progressRef.current: 0 = assembled → 0.5 = fully exploded → 1 = assembled again.
// Parts (in order, top→bottom when exploded): 0 metal body, 1 engraving layer, 2 polish (light sweep shell), 3 hallmark "925".
// onPartsProjected (optional) gives screen-space (px, relative to the element) anchors of each part every frame so DOM labels can follow.
export interface ExplodedRingProps {
  progressRef: { current: number }
  className?: string
  onPartsProjected?: (points: { x: number; y: number }[]) => void
}
export function ExplodedRing({ className }: ExplodedRingProps) {
  return <div className={className} style={{ width: '100%', height: '100%' }} />
}
