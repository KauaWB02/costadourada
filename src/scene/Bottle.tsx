import { useMemo, useRef } from "react"
import { useFrame } from "@react-three/fiber"
import * as THREE from "three"
import { useStoryProgress } from "../hooks/useStoryProgress"

function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t
}

function clamp01(value: number) {
  return Math.min(1, Math.max(0, value))
}

function range(progress: number, start: number, end: number) {
  return clamp01((progress - start) / (end - start))
}

function smooth(t: number) {
  return t * t * (3 - 2 * t)
}

export function Bottle() {
  const root = useRef<THREE.Group>(null)
  const drop = useRef<THREE.Group>(null)
  const bottle = useRef<THREE.Group>(null)
  const liquid = useRef<THREE.Mesh>(null)
  const { progress } = useStoryProgress()

  const materials = useMemo(
    () => ({
      glass: new THREE.MeshPhysicalMaterial({
        color: "#e7f5ff",
        transmission: 0.78,
        thickness: 0.9,
        roughness: 0.12,
        metalness: 0,
        transparent: true,
        opacity: 0.92,
        ior: 1.45,
        attenuationColor: "#9ad8ff",
        attenuationDistance: 2.5,
      }),
      liquid: new THREE.MeshStandardMaterial({
        color: "#4eb7ff",
        emissive: "#1a6fa8",
        emissiveIntensity: 0.25,
        roughness: 0.28,
        metalness: 0.05,
        transparent: true,
        opacity: 0.95,
      }),
      cap: new THREE.MeshStandardMaterial({
        color: "#2b1b9e",
        roughness: 0.35,
        metalness: 0.2,
        transparent: true,
        opacity: 0,
      }),
      label: new THREE.MeshStandardMaterial({
        color: "#2b1b9e",
        roughness: 0.5,
        metalness: 0.08,
        transparent: true,
        opacity: 0,
        side: THREE.DoubleSide,
      }),
      band: new THREE.MeshStandardMaterial({
        color: "#ffd21f",
        roughness: 0.32,
        metalness: 0.45,
        transparent: true,
        opacity: 0,
      }),
      drop: new THREE.MeshPhysicalMaterial({
        color: "#8fd2ff",
        transmission: 0.72,
        thickness: 1.1,
        roughness: 0.08,
        transparent: true,
        opacity: 0.96,
        ior: 1.33,
      }),
    }),
    []
  )

  useFrame((state) => {
    if (!root.current || !drop.current || !bottle.current || !liquid.current) return

    const t = progress
    const dive = smooth(range(t, 0.04, 0.26))
    const morph = smooth(range(t, 0.18, 0.4))
    const fill = smooth(range(t, 0.32, 0.52))
    const products = smooth(range(t, 0.55, 0.78))
    const settle = smooth(range(t, 0.8, 0.96))

    const productScale =
      products < 0.34
        ? lerp(1, 1.08, products / 0.34)
        : products < 0.67
          ? lerp(1.08, 0.96, (products - 0.34) / 0.33)
          : lerp(0.96, 0.84, (products - 0.67) / 0.33)

    root.current.position.set(
      lerp(0.85, 1.15, settle) + Math.sin(state.clock.elapsedTime * 0.35) * 0.025,
      lerp(0.15, -0.25, dive) + lerp(0, 0.12, settle),
      0
    )
    root.current.rotation.set(
      lerp(0.12, 0.02, morph),
      state.clock.elapsedTime * 0.22 + t * Math.PI * 0.85,
      lerp(-0.06, 0.03, morph)
    )
    root.current.scale.setScalar(lerp(0.95, 1, morph) * productScale)

    const dropOpacity = 1 - morph
    drop.current.visible = dropOpacity > 0.02
    drop.current.scale.setScalar(lerp(1.15, 0.35, morph))
    drop.current.position.y = lerp(0.55, 0.1, dive)
    materials.drop.opacity = dropOpacity * 0.96

    bottle.current.visible = morph > 0.04
    bottle.current.scale.setScalar(lerp(0.35, 1, morph))
    materials.glass.opacity = lerp(0.15, 0.92, morph)
    materials.label.opacity = morph
    materials.cap.opacity = morph
    materials.band.opacity = morph

    const liquidHeight = lerp(0.08, 1.45, fill)
    liquid.current.visible = morph > 0.2
    liquid.current.scale.set(1, Math.max(0.05, liquidHeight), 1)
    liquid.current.position.y = -0.85 + liquidHeight / 2
    materials.liquid.opacity = lerp(0.2, 0.92, fill) * morph
  })

  return (
    <group ref={root}>
      <group ref={drop}>
        <mesh material={materials.drop} position={[0, 0.18, 0]} scale={[1, 1.25, 1]}>
          <sphereGeometry args={[0.48, 48, 48]} />
        </mesh>
        <mesh material={materials.drop} position={[0, -0.28, 0]} rotation={[Math.PI, 0, 0]}>
          <coneGeometry args={[0.28, 0.55, 32]} />
        </mesh>
      </group>

      <group ref={bottle}>
        <mesh material={materials.glass} position={[0, -0.12, 0]}>
          <cylinderGeometry args={[0.48, 0.56, 1.9, 48]} />
        </mesh>
        <mesh material={materials.glass} position={[0, 0.98, 0]}>
          <cylinderGeometry args={[0.2, 0.38, 0.48, 32]} />
        </mesh>
        <mesh material={materials.cap} position={[0, 1.32, 0]}>
          <cylinderGeometry args={[0.22, 0.22, 0.2, 24]} />
        </mesh>
        <mesh material={materials.band} position={[0, 1.2, 0]}>
          <torusGeometry args={[0.225, 0.025, 12, 40]} />
        </mesh>
        <mesh material={materials.label} position={[0, -0.05, 0]}>
          <cylinderGeometry args={[0.505, 0.545, 0.72, 48, 1, true]} />
        </mesh>
        <mesh ref={liquid} material={materials.liquid} position={[0, -0.85, 0]}>
          <cylinderGeometry args={[0.42, 0.48, 1, 32]} />
        </mesh>
      </group>
    </group>
  )
}
