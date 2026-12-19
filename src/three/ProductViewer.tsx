// CONTRACT — owner: 3D agent. Large interactive viewer for the product page:
// drag/touch to rotate, wheel/pinch zoom (clamped), angle buttons (front / side / top) rendered by this component.
import type { Product } from '../data/products'

export interface ProductViewerProps { product: Product; className?: string }

export function ProductViewer({ className }: ProductViewerProps) {
  return <div className={className} style={{ width: '100%', height: '100%' }} />
}
