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

/** Indústria à direita: tanque alinhado com a queda da gota. */
export function Industry() {
  const root = useRef<THREE.Group>(null)
  const water = useRef<THREE.Mesh>(null)
  const waterMat = useRef<THREE.MeshStandardMaterial>(null)
  const { progress } = useStoryProgress()

  const mats = useMemo(
    () => ({
      wall: new THREE.MeshStandardMaterial({ color: "#d5dee8", roughness: 0.85 }),
      roof: new THREE.MeshStandardMaterial({ color: "#2b1b9e", roughness: 0.55 }),
      metal: new THREE.MeshStandardMaterial({ color: "#94a3b8", roughness: 0.4, metalness: 0.35 }),
      tank: new THREE.MeshStandardMaterial({ color: "#c5d0dc", roughness: 0.32, metalness: 0.28 }),
      glass: new THREE.MeshStandardMaterial({
        color: "#9ad8ff",
        transparent: true,
        opacity: 0.55,
        roughness: 0.15,
      }),
      ground: new THREE.MeshStandardMaterial({ color: "#e4ebf3", roughness: 1 }),
      label: new THREE.MeshStandardMaterial({ color: "#2b1b9e", roughness: 0.5 }),
      cap: new THREE.MeshStandardMaterial({ color: "#2b1b9e", roughness: 0.4 }),
      bottle: new THREE.MeshPhysicalMaterial({
        color: "#e7f5ff",
        transmission: 0.65,
        thickness: 0.5,
        roughness: 0.12,
        transparent: true,
        opacity: 0.9,
      }),
      yellow: new THREE.MeshStandardMaterial({ color: "#ffd21f", roughness: 0.4 }),
    }),
    []
  )

  useFrame(() => {
    if (!root.current || !water.current) return
    const appear = smooth(range(progress, 0.18, 0.44))
    const fill = smooth(range(progress, 0.7, 0.9))

    root.current.position.y = lerp(-2.4, 0, appear)
    root.current.visible = appear > 0.02

    const level = lerp(0.18, 1.15, fill)
    water.current.scale.y = Math.max(0.05, level)
    water.current.position.y = 0.22 + level / 2
    if (waterMat.current) {
      waterMat.current.opacity = lerp(0.4, 0.95, fill)
    }
  })

  // Grupo em x=2.7 → tanque relativo (-0.35) ≈ mundo x 2.35 (alvo da gota)
  return (
    <group ref={root} position={[2.7, 0, -0.95]}>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.02, 0]} material={mats.ground}>
        <circleGeometry args={[12, 64]} />
      </mesh>

      <mesh position={[2.6, 1.2, -1.45]} material={mats.wall} castShadow>
        <boxGeometry args={[3.5, 2.4, 2.4]} />
      </mesh>
      <mesh position={[2.6, 2.5, -1.45]} material={mats.roof}>
        <boxGeometry args={[3.7, 0.18, 2.6]} />
      </mesh>
      {[-0.85, 0.15, 1.15].map((x) => (
        <mesh key={x} position={[2.6 + x, 1.3, -0.22]} material={mats.glass}>
          <boxGeometry args={[0.52, 0.62, 0.05]} />
        </mesh>
      ))}
      <mesh position={[2.6, 0.58, -0.22]} material={mats.metal}>
        <boxGeometry args={[0.8, 1.15, 0.06]} />
      </mesh>
      <mesh position={[2.6, 2.1, -0.2]} material={mats.yellow}>
        <boxGeometry args={[1.55, 0.32, 0.06]} />
      </mesh>

      <mesh position={[-0.35, 0.98, 0.1]} material={mats.tank} castShadow>
        <cylinderGeometry args={[1.05, 1.05, 1.95, 40]} />
      </mesh>
      <mesh position={[-0.35, 2.0, 0.1]} material={mats.metal}>
        <cylinderGeometry args={[1.12, 1.12, 0.14, 40]} />
      </mesh>
      <mesh position={[-0.35, 2.22, 0.1]} material={mats.metal}>
        <cylinderGeometry args={[0.32, 0.48, 0.4, 28]} />
      </mesh>
      <mesh ref={water} position={[-0.35, 0.22, 0.1]}>
        <cylinderGeometry args={[0.94, 0.94, 1, 36]} />
        <meshStandardMaterial
          ref={waterMat}
          color="#4eb7ff"
          emissive="#1a6fa8"
          emissiveIntensity={0.2}
          roughness={0.28}
          transparent
          opacity={0.9}
        />
      </mesh>

      <mesh position={[1.0, 1.58, 0.1]} rotation={[0, 0, Math.PI / 2]} material={mats.metal}>
        <cylinderGeometry args={[0.1, 0.1, 1.9, 16]} />
      </mesh>
      <mesh position={[1.85, 1.12, 0.1]} material={mats.metal}>
        <cylinderGeometry args={[0.1, 0.1, 1.0, 16]} />
      </mesh>

      <mesh position={[3.7, 2.55, -1.85]} material={mats.metal}>
        <cylinderGeometry args={[0.22, 0.26, 2.0, 16]} />
      </mesh>

      <mesh position={[-2.55, 0.22, 1.25]} material={mats.metal}>
        <boxGeometry args={[3.1, 0.12, 0.8]} />
      </mesh>
      {[-3.4, -2.55, -1.7].map((x, i) => (
        <group key={x} position={[x, 0.58, 1.25]} scale={0.6 + i * 0.04}>
          <mesh material={mats.bottle}>
            <cylinderGeometry args={[0.28, 0.32, 0.95, 24]} />
          </mesh>
          <mesh position={[0, 0.58, 0]} material={mats.bottle}>
            <cylinderGeometry args={[0.12, 0.22, 0.28, 16]} />
          </mesh>
          <mesh position={[0, 0.78, 0]} material={mats.cap}>
            <cylinderGeometry args={[0.13, 0.13, 0.12, 16]} />
          </mesh>
          <mesh position={[0, 0.05, 0]} material={mats.label}>
            <cylinderGeometry args={[0.3, 0.33, 0.35, 24, 1, true]} />
          </mesh>
        </group>
      ))}
    </group>
  )
}
