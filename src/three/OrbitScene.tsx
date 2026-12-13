import { useMemo, useRef, useState, type MutableRefObject } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { ContactShadows, useTexture } from '@react-three/drei'
import { useInView } from 'react-intersection-observer'
import * as THREE from 'three'
import { categories } from '../data/menuData'
import { unsplash } from '../lib/image'
import Ingredients from './Ingredients'

const COUNT = categories.length
const RADIUS = 3.5
const STEP = (Math.PI * 2) / COUNT

/** Ceramic plate profile, lathed around Y — a real modelled plate, not a CSS shape. */
function usePlateGeometry() {
  return useMemo(() => {
    const pts = [
      [0, 0], [0.86, 0], [0.9, 0.012], [0.98, 0.05], [1.08, 0.11], [1.16, 0.135], [1.19, 0.13], [1.18, 0.11],
      [1.06, 0.075], [0.92, 0.02], [0.8, -0.04], [0.7, -0.06], [0, -0.06],
    ].map(([x, y]) => new THREE.Vector2(x, y))
    const g = new THREE.LatheGeometry(pts, 72)
    g.computeVertexNormals()
    return g
  }, [])
}

function Plate({ index, texture, geometry, ceramic, progress, onSelect }: {
  index: number; texture: THREE.Texture; geometry: THREE.BufferGeometry; ceramic: THREE.Material
  progress: MutableRefObject<number>; onSelect: (i: number) => void
}) {
  const ref = useRef<THREE.Group>(null)
  const [hovered, setHovered] = useState(false)
  const angle = index * STEP

  useFrame((_, dt) => {
    const g = ref.current
    if (!g) return
    const front = Math.round(progress.current * (COUNT - 1))
    const isFront = front === index
    const target = isFront ? 1.08 : hovered ? 0.92 : 0.8
    const k = 1 - Math.pow(0.002, dt)
    g.scale.setScalar(THREE.MathUtils.lerp(g.scale.x, target, k))
    g.position.y = THREE.MathUtils.lerp(g.position.y, isFront ? 0.15 : 0, k)
    g.rotation.z += dt * (isFront ? 0.12 : 0.04)
  })

  return (
    <group position={[Math.sin(angle) * RADIUS, 0, Math.cos(angle) * RADIUS]} rotation={[0, angle, 0]}>
      <group rotation={[-0.32, 0, 0]}>
        <group
          ref={ref}
          onClick={(e) => { e.stopPropagation(); onSelect(index) }}
          onPointerOver={(e) => { e.stopPropagation(); setHovered(true); document.body.style.cursor = 'pointer' }}
          onPointerOut={() => { setHovered(false); document.body.style.cursor = '' }}
        >
          <group rotation={[Math.PI / 2, 0, 0]}>
            <mesh geometry={geometry} material={ceramic} castShadow />
            <mesh position={[0, 0.004, 0]} rotation={[-Math.PI / 2, 0, 0]}>
              <circleGeometry args={[0.87, 64]} />
              <meshStandardMaterial map={texture} roughness={0.55} />
            </mesh>
          </group>
        </group>
      </group>
    </group>
  )
}

function Ring({ progress, onSelect }: { progress: MutableRefObject<number>; onSelect: (i: number) => void }) {
  const ring = useRef<THREE.Group>(null)
  const tilt = useRef<THREE.Group>(null)
  const urls = useMemo(() => categories.map((c) => unsplash(c.photo, 512, 512, 70)), [])
  const textures = useTexture(urls)
  textures.forEach((t) => { t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4 })
  const geometry = usePlateGeometry()
  const ceramic = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#fbf8f3', roughness: 0.3, clearcoat: 0.8, clearcoatRoughness: 0.2 }), [])
  const { camera } = useThree()

  useFrame((state, dt) => {
    const p = progress.current
    const k = 1 - Math.pow(0.01, dt)
    if (ring.current) {
      const target = -p * (COUNT - 1) * STEP
      ring.current.rotation.y = THREE.MathUtils.lerp(ring.current.rotation.y, target, k)
    }
    if (tilt.current) {
      tilt.current.rotation.x = THREE.MathUtils.lerp(tilt.current.rotation.x, 0.12 + state.pointer.y * 0.1, k)
      tilt.current.rotation.z = THREE.MathUtils.lerp(tilt.current.rotation.z, -state.pointer.x * 0.06, k)
    }
    // slow camera dolly with scroll
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, 11.6 - p * 1.0, k)
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, 2.1 - p * 0.5, k)
    camera.position.x = THREE.MathUtils.lerp(camera.position.x, state.pointer.x * 0.6, k)
    camera.lookAt(0, 0.35, 0)
  })

  return (
    <group ref={tilt} position={[0, -0.35, 0]}>
      <group ref={ring}>
        {categories.map((c, i) => (
          <Plate key={c.id} index={i} texture={textures[i]} geometry={geometry} ceramic={ceramic} progress={progress} onSelect={onSelect} />
        ))}
      </group>
    </group>
  )
}

export default function OrbitScene({ progress, onSelect, mobile }: {
  progress: MutableRefObject<number>; onSelect: (i: number) => void; mobile: boolean
}) {
  const { ref, inView } = useInView({ threshold: 0 })
  return (
    <div ref={ref} className="absolute inset-0">
      <Canvas
        frameloop={inView ? 'always' : 'never'}
        dpr={mobile ? [1, 1.25] : [1, 1.75]}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        camera={{ position: [0, 2.1, 11.6], fov: mobile ? 50 : 36 }}
        shadows={!mobile}
      >
        <fog attach="fog" args={['#0d0b09', 10, 17]} />
        <ambientLight intensity={0.45} />
        <spotLight position={[2, 7, 7]} angle={0.5} penumbra={0.8} intensity={60} color="#fff6ec" castShadow={!mobile} />
        <directionalLight position={[-6, 2, -3]} intensity={1.2} color="#ff6a2a" />
        <pointLight position={[0, -1, 6]} intensity={3} distance={9} color="#ff8a4a" />
        <Ring progress={progress} onSelect={onSelect} />
        <Ingredients
          density={mobile ? { seeds: 22, pepper: 8, chilli: 8, leaves: 3, tomatoes: 2 } : { seeds: 60, pepper: 20, chilli: 20, leaves: 7, tomatoes: 4 }}
          spread={[14, 6, 10]}
          center={[0, 0.5, 0]}
        />
        {!mobile && <ContactShadows position={[0, -1.85, 0]} opacity={0.55} scale={14} blur={2.6} far={4} resolution={256} color="#000000" />}
      </Canvas>
    </div>
  )
}
