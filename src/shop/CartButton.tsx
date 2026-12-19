// CONTRACT — owner: shop agent. Header cart button. id="cart-target" (fly-to-cart destination). Counter bounces on useCart().bump.
import { useCart, useCartCount } from '../lib/cart'
export function CartButton({ className }: { className?: string }) {
  const count = useCartCount()
  const setOpen = useCart((s) => s.setOpen)
  return <button id="cart-target" className={className} type="button" onClick={() => setOpen(true)}>Кошик {count}</button>
}
