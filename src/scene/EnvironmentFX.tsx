import { useMemo, useRef } from "react"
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
  const mist = useRef<THREE.Points>(null)
  const { progress } = useStoryProgress()

  const mistGeo = useMemo(() => {
    const count = 180
    const positions = new Float32Array(count * 3)
    for (let i = 0; i < count; i += 1) {
      positions[i * 3] = (Math.random() - 0.5) * 8
      positions[i * 3 + 1] = Math.random() * 4 - 1
      positions[i * 3 + 2] = (Math.random() - 0.5) * 6
    }
    const geometry = new THREE.BufferGeometry()
    geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3))
    return geometry
  }, [])

  useFrame((state) => {
    const depth = range(progress, 0.08, 0.4)
    const wave = range(progress, 0.2, 0.7)
    if (ripples.current) {
      ripples.current.rotation.z = state.clock.elapsedTime * 0.08
      ripples.current.scale.setScalar(1.2 + wave * 1.4)
      const mat = ripples.current.material as THREE.MeshBasicMaterial
      mat.opacity = 0.08 + depth * 0.18
    }
    if (mist.current) {
      mist.current.rotation.y = state.clock.elapsedTime * 0.03
      const mat = mist.current.material as THREE.PointsMaterial
      mat.opacity = 0.12 + depth * 0.25
    }
  })

  return (
    <>
      <mesh ref={ripples} rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.45, 0]}>
        <ringGeometry args={[0.8, 2.4, 64]} />
        <meshBasicMaterial color="#9ad8ff" transparent opacity={0.12} side={THREE.DoubleSide} />
      </mesh>
      <points ref={mist} geometry={mistGeo}>
        <pointsMaterial color="#c8e7ff" size={0.045} transparent opacity={0.2} depthWrite={false} />
      </points>
      <mesh position={[0, -1.6, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[6, 64]} />
        <meshStandardMaterial color="#0a1a3a" roughness={0.9} metalness={0.1} />
      </mesh>
    </>
  )
}
