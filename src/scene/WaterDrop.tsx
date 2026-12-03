import { useMemo, useRef } from "react"
import { useFrame } from "@react-three/fiber"
import * as THREE from "three"
import { useStoryProgress } from "../hooks/useStoryProgress"

function clamp01(v: number) {
  return Math.min(1, Math.max(0, v))
}

function range(p: number, a: number, b: number) {
  return clamp01((p - a) / (b - a))
}

function smooth(t: number) {
  return t * t * (3 - 2 * t)
}

function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t
}

function makeDropGeometry() {
  // Ponta alongada em cima, barriga baixa, base arredondada
  const points: THREE.Vector2[] = []
  const steps = 48
  for (let i = 0; i <= steps; i++) {
    const t = i / steps
    const y = 0.95 - t * 1.45
    let r: number
    if (t < 0.62) {
      // ponta longa → barriga (mais larga só no fim)
      const u = t / 0.62
      r = 0.012 + 0.42 * Math.pow(u, 1.65)
    } else {
      // fecha em hemisfério
      const u = (t - 0.62) / 0.38
      r = Math.cos(u * (Math.PI / 2)) * 0.42
    }
    points.push(new THREE.Vector2(Math.max(0.008, r), y))
  }
  return new THREE.LatheGeometry(points, 64)
}

/** Gota caindo do céu até o tanque, no lado direito da tela. */
export function WaterDrop() {
  const group = useRef<THREE.Group>(null)
  const splash = useRef<THREE.Group>(null)
  const dropMat = useRef<THREE.MeshPhysicalMaterial>(null)
  const splashMats = useRef<THREE.MeshStandardMaterial[]>([])
  const { progress } = useStoryProgress()

  const geometry = useMemo(() => makeDropGeometry(), [])

  useFrame((state) => {
    if (!group.current || !splash.current) return

    const fall = smooth(range(progress, 0, 0.72))
    const impact = smooth(range(progress, 0.68, 0.82))
    const settle = smooth(range(progress, 0.78, 0.95))

    const y = lerp(7.35, 2.22, fall)
    const x = lerp(2.7, 2.35, fall)
    const z = lerp(0.55, -0.85, fall)
    const wobble = Math.sin(state.clock.elapsedTime * 2.6 + progress * 6) * (1 - fall) * 0.1

    group.current.position.set(x + wobble, y, z)
    group.current.rotation.set(
      lerp(0.12, 0.02, fall),
      Math.sin(state.clock.elapsedTime * 1.2) * 0.12 * (1 - impact),
      Math.sin(state.clock.elapsedTime * 1.8) * 0.07 * (1 - impact)
    )

    const scale = lerp(1.5, 0.65, fall) * lerp(1, 0.08, impact) * lerp(1, 0, settle * 0.95)
    group.current.scale.setScalar(Math.max(0.01, scale))
    group.current.visible = scale > 0.03

    if (dropMat.current) {
      dropMat.current.opacity = lerp(0.97, 0.15, impact)
    }

    const splashT = Math.sin(impact * Math.PI) * (1 - settle * 0.4)
    splash.current.visible = splashT > 0.05
    splash.current.position.set(2.35, 2.18, -0.85)
    splash.current.scale.setScalar(1 + splashT * 1.8)
    splashMats.current.forEach((mat, i) => {
      mat.opacity = splashT * (0.65 - i * 0.18)
    })
  })

  return (
    <>
      <group ref={group}>
        <mesh geometry={geometry}>
          <meshPhysicalMaterial
            ref={dropMat}
            color="#6ec8ff"
            roughness={0.05}
            metalness={0}
            transmission={0.62}
            thickness={1.6}
            ior={1.33}
            transparent
            opacity={0.97}
            attenuationColor="#3aa0e8"
            attenuationDistance={1.5}
          />
        </mesh>
        <mesh position={[0.14, 0.08, 0.2]}>
          <sphereGeometry args={[0.09, 16, 16]} />
          <meshBasicMaterial color="#ffffff" transparent opacity={0.45} />
        </mesh>
      </group>

      <group ref={splash} visible={false}>
        {[0.35, 0.55, 0.75].map((radius, i) => (
          <mesh key={radius} rotation={[-Math.PI / 2, 0, 0]}>
            <ringGeometry args={[radius * 0.55, radius, 48]} />
            <meshStandardMaterial
              ref={(mat) => {
                if (mat) splashMats.current[i] = mat
              }}
              color="#8fd2ff"
              transparent
              opacity={0}
              roughness={0.2}
              emissive="#4eb7ff"
              emissiveIntensity={0.4}
              depthWrite={false}
            />
          </mesh>
        ))}
      </group>
    </>
  )
}
