// CONTRACT — owner: animation agent. Mounted once in App. Silver horizon line sweeps the screen and opens the new page.
// Navigation goes through TransitionLink / useTransitionNavigate so the curtain can cover BEFORE the route swaps.
import { forwardRef, useCallback, type AnchorHTMLAttributes, type MouseEvent } from 'react'
import { Link, useNavigate } from 'react-router'

export type TransitionVariant = 'curtain' | 'none'
export interface TransitionOptions { variant?: TransitionVariant; replace?: boolean }

export function PageTransition() {
  return null
}

/** Navigate with the curtain (default) or instantly ('none' — used by shared-element catalog→product transitions). */
export function useTransitionNavigate() {
  const navigate = useNavigate()
  return useCallback((to: string, opts: TransitionOptions = {}) => navigate(to, { replace: opts.replace }), [navigate])
}

export interface TransitionLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  to: string
  variant?: TransitionVariant
}
export const TransitionLink = forwardRef<HTMLAnchorElement, TransitionLinkProps>(function TransitionLink(
  { to, variant, onClick, ...rest },
  ref,
) {
  void variant
  const handle = (e: MouseEvent<HTMLAnchorElement>) => onClick?.(e)
  return <Link ref={ref} to={to} onClick={handle} {...rest} />
})
