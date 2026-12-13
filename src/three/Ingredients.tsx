import { useLayoutEffect, useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

/**
 * Real 3D ingredients (instanced meshes, no textures to download): sesame seeds,
 * peppercorns, chilli flakes, basil leaves and glossy cherry tomatoes. They drift
 * in a volume and lean toward the pointer for depth parallax.
 */

interface Spec { count: number; spread: [number, number, number]; center?: [number, number, number] }

function leafGeometry() {
  const s = new THREE.Shape()
  s.moveTo(0, -0.5)
  s.bezierCurveTo(0.38, -0.25, 0.34, 0.3, 0, 0.55)
  s.bezierCurveTo(-0.34, 0.3, -0.38, -0.25, 0, -0.5)
  const g = new THREE.ExtrudeGeometry(s, { depth: 0.012, bevelEnabled: true, bevelThickness: 0.01, bevelSize: 0.012, bevelSegments: 2, curveSegments: 14 })
  // gentle fold along the midrib
  const p = g.attributes.position
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i)
    p.setZ(i, p.getZ(i) + Math.abs(x) * 0.28)
  }
  g.computeVertexNormals()
  g.center()
  return g
}

function useInstances(spec: Spec, scaleRange: [number, number], seed: number) {
  return useMemo(() => {
    let s = seed
    const rnd = () => ((s = (s * 16807) % 2147483647) / 2147483647)
    const [cx, cy, cz] = spec.center ?? [0, 0, 0]
    return Array.from({ length: spec.count }, () => ({
      p: new THREE.Vector3(cx + (rnd() - 0.5) * spec.spread[0], cy + (rnd() - 0.5) * spec.spread[1], cz + (rnd() - 0.5) * spec.spread[2]),
      r: new THREE.Euler(rnd() * Math.PI * 2, rnd() * Math.PI * 2, rnd() * Math.PI * 2),
      s: scaleRange[0] + rnd() * (scaleRange[1] - scaleRange[0]),
      speed: 0.25 + rnd() * 0.6,
      phase: rnd() * Math.PI * 2,
      spin: (rnd() - 0.5) * 0.9,
    }))
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [spec.count, spec.spread.join(), (spec.center ?? []).join(), scaleRange[0], scaleRange[1], seed])
}

function Drifting({ geometry, material, spec, scale, seed, amp = 0.22 }: {
  geometry: THREE.BufferGeometry; material: THREE.Material; spec: Spec; scale: [number, number]; seed: number; amp?: number
}) {
  const ref = useRef<THREE.InstancedMesh>(null)
  const items = useInstances(spec, scale, seed)
  const dummy = useMemo(() => new THREE.Object3D(), [])

  useLayoutEffect(() => {
    const m = ref.current
    if (!m) return
    items.forEach((it, i) => {
      dummy.position.copy(it.p); dummy.rotation.copy(it.r); dummy.scale.setScalar(it.s)
      dummy.updateMatrix(); m.setMatrixAt(i, dummy.matrix)
    })
    m.instanceMatrix.needsUpdate = true
  }, [items, dummy])

  useFrame(({ clock }) => {
    const m = ref.current
    if (!m) return
    const t = clock.elapsedTime
    items.forEach((it, i) => {
      dummy.position.set(
        it.p.x + Math.sin(t * it.speed + it.phase) * amp * 0.5,
        it.p.y + Math.sin(t * it.speed * 0.8 + it.phase) * amp,
        it.p.z + Math.cos(t * it.speed * 0.6 + it.phase) * amp * 0.4,
      )
      dummy.rotation.set(it.r.x + t * it.spin, it.r.y + t * it.spin * 0.7, it.r.z)
      dummy.scale.setScalar(it.s)
      dummy.updateMatrix()
      m.setMatrixAt(i, dummy.matrix)
    })
    m.instanceMatrix.needsUpdate = true
  })

  return <instancedMesh ref={ref} args={[geometry, material, items.length]} frustumCulled={false} />
}

export interface IngredientDensity { seeds: number; pepper: number; chilli: number; leaves: number; tomatoes: number }

export default function Ingredients({
  density, spread = [9, 6, 4], center = [0, 0, 0], pointer = true,
}: { density: IngredientDensity; spread?: [number, number, number]; center?: [number, number, number]; pointer?: boolean }) {
  const group = useRef<THREE.Group>(null)

  const geo = useMemo(() => {
    const seed = new THREE.SphereGeometry(1, 12, 8); seed.scale(1, 0.42, 0.62)
    const pepper = new THREE.IcosahedronGeometry(1, 2)
    const pos = pepper.attributes.position
    for (let i = 0; i < pos.count; i++) {
      const v = new THREE.Vector3().fromBufferAttribute(pos, i)
      v.multiplyScalar(1 + (Math.sin(v.x * 9) * Math.cos(v.y * 7)) * 0.08) // wrinkled skin
      pos.setXYZ(i, v.x, v.y, v.z)
    }
    pepper.computeVertexNormals()
    const chilli = new THREE.BoxGeometry(1, 0.08, 0.7)
    const tomato = new THREE.SphereGeometry(1, 32, 24); tomato.scale(1, 0.9, 1)
    return { seed, pepper, chilli, leaf: leafGeometry(), tomato }
  }, [])

  const mat = useMemo(() => ({
    seed: new THREE.MeshStandardMaterial({ color: '#f1dfb8', roughness: 0.55 }),
    pepper: new THREE.MeshStandardMaterial({ color: '#2b1b12', roughness: 0.85 }),
    chilli: new THREE.MeshStandardMaterial({ color: '#c8321a', roughness: 0.5, side: THREE.DoubleSide }),
    leaf: new THREE.MeshStandardMaterial({ color: '#3d7a2c', roughness: 0.45, side: THREE.DoubleSide }),
    tomato: new THREE.MeshPhysicalMaterial({ color: '#d7301c', roughness: 0.18, clearcoat: 1, clearcoatRoughness: 0.12 }),
  }), [])

  useFrame((state, dt) => {
    if (!group.current || !pointer) return
    const k = 1 - Math.pow(0.04, dt)
    group.current.rotation.y += (state.pointer.x * 0.22 - group.current.rotation.y) * k
    group.current.rotation.x += (-state.pointer.y * 0.12 - group.current.rotation.x) * k
  })

  const spec = (count: number): Spec => ({ count, spread, center })
  return (
    <group ref={group}>
      <Drifting geometry={geo.seed} material={mat.seed} spec={spec(density.seeds)} scale={[0.045, 0.07]} seed={11} />
      <Drifting geometry={geo.pepper} material={mat.pepper} spec={spec(density.pepper)} scale={[0.035, 0.055]} seed={23} />
      <Drifting geometry={geo.chilli} material={mat.chilli} spec={spec(density.chilli)} scale={[0.05, 0.09]} seed={37} />
      <Drifting geometry={geo.leaf} material={mat.leaf} spec={spec(density.leaves)} scale={[0.28, 0.45]} seed={41} amp={0.35} />
      <Drifting geometry={geo.tomato} material={mat.tomato} spec={spec(density.tomatoes)} scale={[0.16, 0.24]} seed={53} amp={0.3} />
    </group>
  )
}
