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

function Bottle({
  position,
  scale = 1,
  mats,
}: {
  position: [number, number, number]
  scale?: number
  mats: Record<string, THREE.Material>
}) {
  return (
    <group position={position} scale={scale}>
      <mesh material={mats.bottle} castShadow>
        <cylinderGeometry args={[0.26, 0.32, 0.85, 28]} />
      </mesh>
      <mesh position={[0, 0.52, 0]} material={mats.bottle}>
        <cylinderGeometry args={[0.11, 0.2, 0.26, 20]} />
      </mesh>
      <mesh position={[0, 0.7, 0]} material={mats.cap}>
        <cylinderGeometry args={[0.12, 0.12, 0.11, 18]} />
      </mesh>
      <mesh position={[0, 0.02, 0]} material={mats.label}>
        <cylinderGeometry args={[0.275, 0.325, 0.38, 28, 1, true]} />
      </mesh>
      <mesh position={[0, 0.08, 0.28]} material={mats.yellow}>
        <boxGeometry args={[0.18, 0.12, 0.02]} />
      </mesh>
    </group>
  )
}

/** Indústria de água com mais detalhe: tanque, prédio, tubos e linha de envase. */
export function Industry() {
  const root = useRef<THREE.Group>(null)
  const water = useRef<THREE.Mesh>(null)
  const waterMat = useRef<THREE.MeshPhysicalMaterial>(null)
  const { progress } = useStoryProgress()

  const mats = useMemo(
    () => ({
      wall: new THREE.MeshStandardMaterial({ color: "#d8e1eb", roughness: 0.88 }),
      wallDark: new THREE.MeshStandardMaterial({ color: "#c5d0dc", roughness: 0.9 }),
      roof: new THREE.MeshStandardMaterial({ color: "#2b1b9e", roughness: 0.5 }),
      metal: new THREE.MeshStandardMaterial({
        color: "#8fa0b3",
        roughness: 0.32,
        metalness: 0.45,
      }),
      metalDark: new THREE.MeshStandardMaterial({
        color: "#64748b",
        roughness: 0.35,
        metalness: 0.5,
      }),
      tank: new THREE.MeshStandardMaterial({
        color: "#c9d5e2",
        roughness: 0.28,
        metalness: 0.35,
      }),
      glass: new THREE.MeshPhysicalMaterial({
        color: "#9ad8ff",
        transparent: true,
        opacity: 0.45,
        roughness: 0.08,
        transmission: 0.55,
        thickness: 0.3,
      }),
      ground: new THREE.MeshStandardMaterial({ color: "#e2eaf2", roughness: 1 }),
      pad: new THREE.MeshStandardMaterial({ color: "#cbd5e1", roughness: 0.95 }),
      label: new THREE.MeshStandardMaterial({ color: "#2b1b9e", roughness: 0.45 }),
      cap: new THREE.MeshStandardMaterial({ color: "#2b1b9e", roughness: 0.35 }),
      bottle: new THREE.MeshPhysicalMaterial({
        color: "#eaf6ff",
        transmission: 0.7,
        thickness: 0.55,
        roughness: 0.1,
        transparent: true,
        opacity: 0.92,
        clearcoat: 0.4,
      }),
      yellow: new THREE.MeshStandardMaterial({ color: "#ffd21f", roughness: 0.35 }),
      accent: new THREE.MeshStandardMaterial({ color: "#2b1b9e", roughness: 0.4 }),
    }),
    []
  )

  useFrame(() => {
    if (!root.current || !water.current) return
    const appear = smooth(range(progress, 0.18, 0.44))
    const fill = smooth(range(progress, 0.7, 0.9))

    root.current.position.y = lerp(-2.4, 0, appear)
    root.current.visible = appear > 0.02

    const level = lerp(0.18, 1.2, fill)
    water.current.scale.y = Math.max(0.05, level)
    water.current.position.y = 0.25 + level / 2
    if (waterMat.current) {
      waterMat.current.opacity = lerp(0.45, 0.95, fill)
      waterMat.current.emissiveIntensity = lerp(0.1, 0.35, fill)
    }
  })

  return (
    <group ref={root} position={[2.7, 0, -0.95]}>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.02, 0]} material={mats.ground}>
        <circleGeometry args={[12, 64]} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0.4, 0.005, 0.2]} material={mats.pad}>
        <planeGeometry args={[9, 6]} />
      </mesh>

      {/* Prédio principal */}
      <mesh position={[2.65, 1.25, -1.5]} material={mats.wall} castShadow>
        <boxGeometry args={[3.6, 2.5, 2.5]} />
      </mesh>
      <mesh position={[2.65, 2.55, -1.5]} material={mats.roof}>
        <boxGeometry args={[3.85, 0.16, 2.7]} />
      </mesh>
      <mesh position={[2.65, 2.72, -1.5]} material={mats.accent}>
        <boxGeometry args={[1.2, 0.12, 0.5]} />
      </mesh>
      {[-0.95, 0.05, 1.05].map((x) => (
        <group key={x}>
          <mesh position={[2.65 + x, 1.45, -0.22]} material={mats.glass}>
            <boxGeometry args={[0.55, 0.7, 0.05]} />
          </mesh>
          <mesh position={[2.65 + x, 1.45, -0.2]} material={mats.metalDark}>
            <boxGeometry args={[0.58, 0.04, 0.02]} />
          </mesh>
        </group>
      ))}
      <mesh position={[2.65, 0.6, -0.22]} material={mats.metalDark}>
        <boxGeometry args={[0.85, 1.2, 0.08]} />
      </mesh>
      <mesh position={[2.65, 2.15, -0.18]} material={mats.yellow}>
        <boxGeometry args={[1.7, 0.34, 0.06]} />
      </mesh>
      {/* Anexo / depósito */}
      <mesh position={[4.55, 0.75, -1.1]} material={mats.wallDark} castShadow>
        <boxGeometry args={[1.4, 1.5, 1.8]} />
      </mesh>
      <mesh position={[4.55, 1.55, -1.1]} material={mats.roof}>
        <boxGeometry args={[1.5, 0.12, 1.9]} />
      </mesh>

      {/* Tanque principal */}
      <mesh position={[-0.35, 1.0, 0.1]} material={mats.tank} castShadow>
        <cylinderGeometry args={[1.08, 1.08, 2.0, 48]} />
      </mesh>
      {[0.35, 0.85, 1.35].map((y) => (
        <mesh
          key={y}
          position={[-0.35, y, 0.1]}
          rotation={[Math.PI / 2, 0, 0]}
          material={mats.metal}
        >
          <torusGeometry args={[1.09, 0.035, 10, 48]} />
        </mesh>
      ))}
      <mesh position={[-0.35, 2.05, 0.1]} material={mats.metal}>
        <cylinderGeometry args={[1.15, 1.15, 0.14, 48]} />
      </mesh>
      <mesh position={[-0.35, 2.25, 0.1]} material={mats.metalDark}>
        <cylinderGeometry args={[0.34, 0.5, 0.42, 32]} />
      </mesh>
      {/* Escada do tanque */}
      <mesh position={[0.7, 1.0, 0.1]} material={mats.metalDark}>
        <boxGeometry args={[0.06, 1.9, 0.06]} />
      </mesh>
      {[0.3, 0.65, 1.0, 1.35, 1.7].map((y) => (
        <mesh key={y} position={[0.55, y, 0.1]} material={mats.metal}>
          <boxGeometry args={[0.28, 0.04, 0.04]} />
        </mesh>
      ))}
      <mesh ref={water} position={[-0.35, 0.25, 0.1]}>
        <cylinderGeometry args={[0.96, 0.96, 1, 40]} />
        <meshPhysicalMaterial
          ref={waterMat}
          color="#4eb7ff"
          emissive="#1a6fa8"
          emissiveIntensity={0.2}
          roughness={0.15}
          metalness={0}
          transparent
          opacity={0.9}
          transmission={0.35}
          thickness={1.2}
          ior={1.33}
        />
      </mesh>

      {/* Tubulação */}
      <mesh position={[1.05, 1.62, 0.1]} rotation={[0, 0, Math.PI / 2]} material={mats.metal}>
        <cylinderGeometry args={[0.11, 0.11, 2.0, 20]} />
      </mesh>
      <mesh position={[2.0, 1.15, 0.1]} material={mats.metal}>
        <cylinderGeometry args={[0.11, 0.11, 1.05, 20]} />
      </mesh>
      <mesh position={[2.0, 0.62, 0.1]} material={mats.metalDark}>
        <boxGeometry args={[0.28, 0.18, 0.28]} />
      </mesh>
      <mesh position={[1.05, 1.62, 0.1]} material={mats.metalDark}>
        <sphereGeometry args={[0.16, 16, 16]} />
      </mesh>

      {/* Torre / chaminé */}
      <mesh position={[3.85, 2.65, -1.95]} material={mats.metal}>
        <cylinderGeometry args={[0.2, 0.26, 2.15, 20]} />
      </mesh>
      <mesh position={[3.85, 3.8, -1.95]} material={mats.metalDark}>
        <cylinderGeometry args={[0.28, 0.22, 0.18, 20]} />
      </mesh>

      {/* Esteira + garrafões */}
      <mesh position={[-2.55, 0.18, 1.3]} material={mats.metalDark}>
        <boxGeometry args={[3.3, 0.1, 0.95]} />
      </mesh>
      <mesh position={[-2.55, 0.28, 1.3]} material={mats.metal}>
        <boxGeometry args={[3.15, 0.04, 0.7]} />
      </mesh>
      {[-0.55, 0.55].map((z) => (
        <mesh key={z} position={[-2.55, 0.22, 1.3 + z]} material={mats.accent}>
          <boxGeometry args={[3.15, 0.03, 0.05]} />
        </mesh>
      ))}
      <Bottle position={[-3.45, 0.62, 1.3]} scale={0.95} mats={mats} />
      <Bottle position={[-2.55, 0.62, 1.3]} scale={1} mats={mats} />
      <Bottle position={[-1.65, 0.62, 1.3]} scale={1.05} mats={mats} />

      {/* Palete com garrafões extras */}
      <mesh position={[-3.9, 0.08, -0.3]} material={mats.metalDark}>
        <boxGeometry args={[1.2, 0.12, 0.9]} />
      </mesh>
      <Bottle position={[-4.15, 0.55, -0.3]} scale={0.85} mats={mats} />
      <Bottle position={[-3.65, 0.55, -0.3]} scale={0.85} mats={mats} />
    </group>
  )
}
