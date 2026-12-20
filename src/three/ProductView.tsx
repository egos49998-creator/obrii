// CONTRACT — owner: 3D agent.
// A DOM box (fills its parent unless className sizes it) that shows the product's procedural 3D model
// through a drei <View>. Used in: home Collection, catalog cards, "you may also like".
import { View } from '@react-three/drei'
import { useFrame, useThree } from '@react-three/fiber'
import { useEffect, useMemo, useRef, type CSSProperties, type RefObject } from 'react'
import type * as THREE from 'three'
import type { Product } from '../data/products'
import { useT } from '../i18n'
import { hasWebGL, prefersReducedMotion } from '../lib/device'
import { Silhouette } from '../shop/Silhouette'
import { Fallback } from './core/Fallback'
import { Stage } from './core/Stage'
import { cx } from './core/cx'
import { frameDistance, getModel, showcaseElevation } from './core/models'
import { useGliders } from './core/useGliders'
import s from './three.module.css'

export interface ProductViewProps {
  product: Product
  /** 'hover' — idle slow spin, on hover of the closest [data-product-hover] ancestor (or self) it zooms in & turns. */
  interaction?: 'hover' | 'none'
  className?: string
  style?: CSSProperties
}

const FOV = 28

interface Pointer { x: number; y: number }

function ProductScene({ product, hover, pointer, interaction }: { product: Product; hover: RefObject<boolean>; pointer: RefObject<Pointer>; interaction: 'hover' | 'none' }) {
  const tpl = getModel(product)
  const obj = useMemo(() => tpl.object.clone(true), [tpl])
  const spin = useRef<THREE.Group>(null)
  const cam = useRef<THREE.PerspectiveCamera>(null)
  const scene = useThree((s3) => s3.scene)
  // start every piece at a flattering 3/4 yaw, varied a little per product
  const st = useRef({ h: 0, px: 0, py: 0, angle: 0.55 + (product.model.seed % 5) * 0.12, reduced: prefersReducedMotion() })
  const animateGliders = useGliders(obj)
  const sway = product.model.kind === 'pendant' || product.model.kind === 'earring'
  const elev = showcaseElevation(product.model.kind)

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05)
    const g = spin.current
    const c = cam.current
    if (!g || !c) return
    const v = st.current
    const target = interaction === 'hover' && hover.current ? 1 : 0
    v.h += (target - v.h) * (1 - Math.exp(-dt * 4.5))
    // slow idle spin; it eases off while hovered so the piece can follow the cursor
    if (!v.reduced) v.angle += dt * 0.26 * (1 - 0.7 * v.h)
    const p = pointer.current
    const k = 1 - Math.exp(-dt * 6)
    v.px += ((interaction === 'hover' && hover.current ? p.x : 0) - v.px) * k
    v.py += ((interaction === 'hover' && hover.current ? p.y : 0) - v.py) * k
    // pendants & earrings have a back side: they sway instead of turning a full circle
    g.rotation.y = (sway ? Math.sin(v.angle * 1.4) * 0.5 : v.angle) + v.px * 0.7
    g.rotation.x = v.py * 0.35
    // hover: a touch closer and a brighter flare off the softboxes
    scene.environmentIntensity = 1 + v.h * 0.75
    const d = frameDistance(tpl.fit, FOV, c.aspect || 1) * (1 - 0.1 * v.h)
    c.position.set(0, Math.sin(elev) * d, Math.cos(elev) * d)
    c.lookAt(0, 0, 0)
    animateGliders(state.clock.elapsedTime, v.reduced)
  })

  return (
    <Stage fov={FOV} position={[0, 0, 6]} cameraRef={cam}>
      <group ref={spin}>
        <primitive object={obj} />
      </group>
    </Stage>
  )
}

export function ProductView({ product, interaction = 'hover', className, style }: ProductViewProps) {
  const { pick } = useT()
  const ref = useRef<HTMLElement>(null)
  const hover = useRef(false)
  const pointer = useRef<Pointer>({ x: 0, y: 0 })
  const webgl = hasWebGL()

  useEffect(() => {
    const el = ref.current
    if (!el || interaction !== 'hover') return
    const target = (el.closest('[data-product-hover]') as HTMLElement | null) ?? el
    const on = () => (hover.current = true)
    const off = () => (hover.current = false)
    // pointer position over the card, -1..1, drives the follow-the-mouse tilt
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect()
      pointer.current.x = Math.max(-1, Math.min(1, ((e.clientX - r.left) / r.width) * 2 - 1))
      pointer.current.y = Math.max(-1, Math.min(1, ((e.clientY - r.top) / r.height) * 2 - 1))
    }
    target.addEventListener('pointerenter', on)
    target.addEventListener('pointerleave', off)
    target.addEventListener('pointermove', move)
    target.addEventListener('focusin', on)
    target.addEventListener('focusout', off)
    return () => {
      target.removeEventListener('pointerenter', on)
      target.removeEventListener('pointerleave', off)
      target.removeEventListener('pointermove', move)
      target.removeEventListener('focusin', on)
      target.removeEventListener('focusout', off)
    }
  }, [interaction, webgl])

  if (!webgl) return <Fallback className={className} style={style} label={pick(product.name)}><Silhouette product={product} /></Fallback>

  return (
    <View
      ref={ref as RefObject<HTMLElement>}
      className={cx(s.box, className)}
      index={2}
      style={style}
      aria-label={pick(product.name)}
    >
      <ProductScene product={product} hover={hover} pointer={pointer} interaction={interaction} />
    </View>
  )
}
