// CONTRACT — owner: 3D agent. Full-bleed GLSL "molten silver". Fills its parent (position:absolute; inset:0).
export function MoltenSilverShader({ className }: { className?: string }) {
  return <div className={className} style={{ position: 'absolute', inset: 0, background: '#16151a' }} />
}
