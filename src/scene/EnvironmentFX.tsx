import { useRef } from "react"
import { useFrame } from "@react-three/fiber"
import * as THREE from "three"
import { useStoryProgress } from "../hooks/useStoryProgress"

function clamp01(value: number) {
  return Math.min(1, Math.max(0, value))
}

function range(progress: number, start: number, end: number) {
  return clamp01((progress - start) / (end - start))
}

export function EnvironmentFX() {
  const ripples = useRef<THREE.Mesh>(null)
  const { progress } = useStoryProgress()

  useFrame((state) => {
    const wave = range(progress, 0.15, 0.65)
    if (!ripples.current) return
    ripples.current.rotation.z = state.clock.elapsedTime * 0.05
    ripples.current.scale.setScalar(1.1 + wave * 0.8)
    const mat = ripples.current.material as THREE.MeshBasicMaterial
    mat.opacity = 0.06 + wave * 0.08
  })

  return (
    <>
      <mesh ref={ripples} rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.45, 0]}>
        <ringGeometry args={[0.9, 2.2, 64]} />
        <meshBasicMaterial color="#2b1b9e" transparent opacity={0.08} side={THREE.DoubleSide} />
      </mesh>
      <mesh position={[0, -1.6, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[4.5, 64]} />
        <meshStandardMaterial color="#e8eef5" roughness={1} metalness={0} />
      </mesh>
    </>
  )
}
