import { Canvas } from '@react-three/fiber'
import { useInView } from 'react-intersection-observer'
import Ingredients from './Ingredients'

/** Lightweight hero canvas: lights + floating ingredients. Stops rendering off-screen. */
export default function HeroScene({ mobile }: { mobile: boolean }) {
  const { ref, inView } = useInView({ threshold: 0 })
  return (
    <div ref={ref} className="absolute inset-0">
      <Canvas
        frameloop={inView ? 'always' : 'never'}
        dpr={mobile ? [1, 1.25] : [1, 1.6]}
        gl={{ antialias: !mobile, alpha: true, powerPreference: 'high-performance' }}
        camera={{ position: [0, 0, 7], fov: 40 }}
        eventSource={typeof document !== 'undefined' ? document.body : undefined}
        eventPrefix="client"
      >
        <ambientLight intensity={0.35} />
        <directionalLight position={[4, 5, 5]} intensity={2.4} color="#ffd8b0" />
        <directionalLight position={[-5, -1, 2]} intensity={0.9} color="#ff6a2a" />
        <pointLight position={[0, 0, 3]} intensity={6} distance={10} color="#ffb070" />
        <Ingredients
          density={mobile ? { seeds: 22, pepper: 8, chilli: 8, leaves: 3, tomatoes: 2 } : { seeds: 55, pepper: 18, chilli: 18, leaves: 6, tomatoes: 4 }}
          spread={mobile ? [5, 7, 3] : [11, 6.5, 4]}
          center={mobile ? [0, 0.6, 0] : [1.6, 0, 0]}
        />
      </Canvas>
    </div>
  )
}
