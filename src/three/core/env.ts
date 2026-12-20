// "Night studio" environment: black room, crisp strip softboxes, a small moon disc and a faint candle panel.
// Pre-filtered once with PMREM and shared by every View's portal scene (scene.environment).
import * as THREE from 'three'

export const MOON = new THREE.Color('#BFD4FF')
export const CANDLE = new THREE.Color('#E8B27A')
/** Direction (world) of the dominant highlight; used by key lights and glint sprites. */
export const KEY_DIR = new THREE.Vector3(-0.55, 0.65, 0.55).normalize()

let envTex: THREE.Texture | null = null

function buildScene() {
  const scene = new THREE.Scene()
  const geo = new THREE.PlaneGeometry(1, 1)
  const disposables: { dispose: () => void }[] = [geo]

  // room: dark gradient dome (never pure black so silver keeps a faint body)
  const dome = new THREE.SphereGeometry(30, 32, 16)
  const col: number[] = []
  const p = dome.getAttribute('position')
  for (let i = 0; i < p.count; i++) {
    const y = p.getY(i) / 30
    const top = new THREE.Color(0.035, 0.038, 0.05)
    const mid = new THREE.Color(0.006, 0.006, 0.009)
    const bot = new THREE.Color(0.03, 0.026, 0.024)
    const c = y > 0 ? mid.clone().lerp(top, Math.pow(y, 1.5)) : mid.clone().lerp(bot, Math.pow(-y, 0.8))
    col.push(c.r, c.g, c.b)
  }
  dome.setAttribute('color', new THREE.Float32BufferAttribute(col, 3))
  const domeMat = new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.BackSide })
  scene.add(new THREE.Mesh(dome, domeMat))
  disposables.push(dome, domeMat)

  const panel = (w: number, h: number, pos: [number, number, number], color: THREE.Color, intensity: number, circle = false) => {
    const m = new THREE.MeshBasicMaterial({ color: color.clone().multiplyScalar(intensity), side: THREE.DoubleSide })
    const g = circle ? new THREE.CircleGeometry(0.5, 48) : geo
    if (circle) disposables.push(g)
    const mesh = new THREE.Mesh(g, m)
    mesh.scale.set(w, h, 1)
    mesh.position.set(...pos)
    mesh.lookAt(0, 0, 0)
    scene.add(mesh)
    disposables.push(m)
    return mesh
  }
  const cool = new THREE.Color(0.9, 0.94, 1)
  const white = new THREE.Color(1, 1, 1)
  // three bright studio softboxes: crisp, high-contrast highlights that run across the metal as it turns
  // 1. big key softbox, upper-left-front (matches KEY_DIR)
  panel(3.2, 4.2, [-5.2, 4.2, 4.6], white, 14)
  // 2. tall strip box on the right, slightly behind: a sharp vertical streak on the band edges
  panel(1.1, 11, [6.2, 1.2, -1.6], cool, 11)
  // 3. overhead box: lights the top of the band and the inside of the ring for the 3/4 camera
  panel(5.5, 2.4, [0.6, 7.5, 1.2], white, 9)
  // fill: low front diffuser (long horizontal highlight), kept dim for contrast
  panel(6, 0.6, [0.5, -0.8, 7], cool, 1.6)
  // thin back-left kicker strip for a rim line in the dark side
  panel(0.35, 8, [-4.5, 1, -5.5], cool, 7)
  // small moon disc high left-back
  panel(1.6, 1.6, [-3.5, 5, -5], MOON, 9, true)
  // faint candle, low right
  panel(2.2, 1.4, [5, -1.8, 3.5], CANDLE, 0.9)
  // floor bounce
  const floor = panel(14, 14, [0, -6, 0], new THREE.Color(0.16, 0.16, 0.18), 1)
  floor.rotation.set(-Math.PI / 2, 0, 0)
  return { scene, dispose: () => disposables.forEach((d) => d.dispose()) }
}

export function getNightEnv(gl: THREE.WebGLRenderer) {
  if (envTex) return envTex
  const pmrem = new THREE.PMREMGenerator(gl)
  const { scene, dispose } = buildScene()
  const rt = pmrem.fromScene(scene, 0, 0.1, 100)
  envTex = rt.texture
  dispose()
  pmrem.dispose()
  return envTex
}
