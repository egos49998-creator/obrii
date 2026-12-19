// CONTRACT — owner: 3D agent.
// A DOM box (fills its parent unless className sizes it) that shows the product's procedural 3D model
// through a drei <View>. Used in: home Collection, catalog cards, "you may also like".
import type { CSSProperties } from 'react'
import type { Product } from '../data/products'

export interface ProductViewProps {
  product: Product
  /** 'hover' — idle slow spin, on hover of the closest [data-product-hover] ancestor (or self) it zooms in & turns. */
  interaction?: 'hover' | 'none'
  className?: string
  style?: CSSProperties
}

export function ProductView({ product, className, style }: ProductViewProps) {
  return <div className={className} style={{ width: '100%', height: '100%', ...style }} aria-label={product.name.ua} />
}
