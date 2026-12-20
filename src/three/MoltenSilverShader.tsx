// CONTRACT — owner: 3D agent. Full-bleed GLSL "molten silver". Fills its parent (position:absolute; inset:0).
// Domain-warped fbm height → screen-space normals → fake night-studio reflection in silver tones.
import { View } from '@react-three/drei'
import { useFrame } from '@react-three/fiber'
import { useEffect, useMemo, useRef, type RefObject } from 'react'
import * as THREE from 'three'
import { hasWebGL, isMobile, prefersReducedMotion } from '../lib/device'
import { cx } from './core/cx'
import { shared } from './core/glints'
import s from './three.module.css'

const vertex = /* glsl */ `
  varying vec2 vUv;
  void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }
`

const fragment = /* glsl */ `
  precision highp float;
  uniform float uTime;
  uniform vec2 uRes;
  uniform vec2 uMouse;
  varying vec2 vUv;

  float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
  float noise(vec2 p) {
    vec2 i = floor(p), f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash(i), hash(i + vec2(1, 0)), u.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), u.x), u.y);
  }
  float fbm(vec2 p) {
    float v = 0.0, a = 0.5;
    mat2 m = mat2(1.6, 1.2, -1.2, 1.6);
    for (int i = 0; i < OCTAVES; i++) { v += a * noise(p); p = m * p; a *= 0.5; }
    return v;
  }
  float heightAt(vec2 p, float t) {
    vec2 q = vec2(fbm(p + vec2(0.0, t * 0.05)), fbm(p + vec2(5.2, 1.3) - t * 0.04));
    vec2 r = vec2(fbm(p + 2.6 * q + vec2(1.7, 9.2) + t * 0.06), fbm(p + 2.6 * q + vec2(8.3, 2.8) - t * 0.03));
    return fbm(p + 2.2 * r);
  }
  // bright studio reflected by liquid silver: lit dome, three softboxes, a moon spot and a faint candle
  vec3 env(vec3 R, float t) {
    vec3 c = mix(vec3(0.36, 0.38, 0.43), vec3(0.86, 0.89, 0.95), smoothstep(-0.7, 0.8, R.y)); // silver body, never black
    c += vec3(1.35, 1.4, 1.5) * exp(-pow((R.x + 0.42 + 0.05 * sin(t * 0.3)) / 0.12, 2.0)) * smoothstep(-0.5, 0.5, R.y); // key softbox
    c += vec3(1.0, 1.05, 1.15) * exp(-pow((R.x - 0.55) / 0.06, 2.0));                // tall strip, right
    c += vec3(0.9, 0.95, 1.05) * exp(-pow((R.y - 0.72) / 0.1, 2.0));                 // overhead box
    c += vec3(0.85, 0.92, 1.1) * pow(max(dot(R, normalize(vec3(-0.35, 0.55, 0.75))), 0.0), 60.0) * 3.0; // moon spot
    c += vec3(0.91, 0.70, 0.48) * pow(max(dot(R, normalize(vec3(0.7, -0.35, 0.6))), 0.0), 18.0) * 0.35; // candle glint
    return c;
  }
  void main() {
    float aspect = uRes.x / max(uRes.y, 1.0);
    // scale by the short side so a tall phone screen gets the same crisp ripple density as a desktop
    float k = 1.25 / min(aspect, 1.0);
    vec2 p = (vUv - 0.5) * vec2(aspect, 1.0) * k;
    float t = uTime;
    vec2 m = (uMouse - 0.5) * vec2(aspect, 1.0) * k;
    float md = length(p - m);
    float h = heightAt(p * 0.9, t);
    h += 0.14 * exp(-md * md * 3.0);                            // the cursor warms a soft swell
    vec2 grad = vec2(dFdx(h), dFdy(h)) * min(uRes.x, uRes.y) * 0.09;
    vec3 n = normalize(vec3(-grad, 1.0));
    vec3 R = reflect(vec3(0.0, 0.0, -1.0), n);
    R.z = -R.z;
    vec3 col = env(R, t);
    // liquid-metal body: troughs fall into graphite, crests flare toward white
    col *= 0.72 + 0.6 * smoothstep(0.2, 0.8, h);
    // thin-film shimmer on the slopes: a cool moon / warm candle play of colour, very restrained
    float slope = clamp(length(grad) * 0.6, 0.0, 1.0);
    col += slope * 0.12 * (0.5 + 0.5 * cos(6.2831 * (h * 1.7 + vec3(0.0, 0.08, 0.18)) + t * 0.2));
    float fres = pow(1.0 - n.z, 2.0);
    col += fres * vec3(0.25, 0.27, 0.32);
    // quieter zone under the headline (bottom-left) so the type stays readable
    float txt = smoothstep(0.75, 0.0, length((vUv - vec2(0.3, 0.18)) * vec2(1.2, 1.6)));
    col *= 1.0 - 0.38 * txt;
    col = 1.12 * col / (1.0 + 0.28 * col);                              // soft shoulder, keeps the flares crisp
    // thin dissolve at the very top/bottom so the block meets the page without a hard line
    float edge = smoothstep(0.0, 0.2, vUv.y) * smoothstep(0.0, 0.09, 1.0 - vUv.y);
    gl_FragColor = vec4(col, edge);
  }
`

function Molten({ el }: { el: RefObject<HTMLElement | null> }) {
  const mat = useMemo(() => {
    const low = isMobile()
    return new THREE.ShaderMaterial({
      uniforms: { uTime: { value: 0 }, uRes: { value: new THREE.Vector2(1, 1) }, uMouse: { value: new THREE.Vector2(0.5, 0.5) } },
      defines: { OCTAVES: low ? 4 : 5 },
      vertexShader: vertex,
      fragmentShader: fragment,
      depthTest: false,
      depthWrite: false,
      transparent: true,
      toneMapped: false,
    })
  }, [])
  const geo = useMemo(() => new THREE.PlaneGeometry(2, 2), [])
  useEffect(() => () => (mat.dispose(), geo.dispose()), [mat, geo])
  const mouse = useRef({ x: 0.5, y: 0.5, tx: 0.5, ty: 0.5, reduced: prefersReducedMotion() })

  useEffect(() => {
    const on = (e: PointerEvent) => {
      const r = el.current?.getBoundingClientRect()
      if (!r) return
      mouse.current.tx = (e.clientX - r.left) / r.width
      mouse.current.ty = 1 - (e.clientY - r.top) / r.height
    }
    window.addEventListener('pointermove', on, { passive: true })
    return () => window.removeEventListener('pointermove', on)
  }, [el])

  useFrame((state, delta) => {
    const m = mouse.current
    const k = 1 - Math.exp(-Math.min(delta, 0.05) * 1.5)
    m.x += (m.tx - m.x) * k
    m.y += (m.ty - m.y) * k
    mat.uniforms.uMouse.value.set(m.x, m.y)
    mat.uniforms.uTime.value = m.reduced ? 12 : shared.uTime.value * 0.6
    const dpr = state.gl.getPixelRatio()
    const e = el.current
    if (e) mat.uniforms.uRes.value.set(e.clientWidth * dpr, e.clientHeight * dpr)
  })
  return <mesh geometry={geo} material={mat} frustumCulled={false} renderOrder={-10} />
}

export function MoltenSilverShader({ className }: { className?: string }) {
  const ref = useRef<HTMLElement>(null)
  if (!hasWebGL()) return <div className={cx(s.fill, s.molten, className)} />
  return (
    <View ref={ref as RefObject<HTMLElement>} className={cx(s.fill, className)} index={1} aria-hidden>
      <Molten el={ref} />
    </View>
  )
}
