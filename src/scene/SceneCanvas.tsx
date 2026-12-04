import { Suspense, useRef } from "react"
import { Canvas, useFrame, useThree } from "@react-three/fiber"
import { ContactShadows, Environment } from "@react-three/drei"
import * as THREE from "three"
import { Industry } from "./Industry"
import { WaterDrop } from "./WaterDrop"
import { useStoryProgress, useReducedMotion } from "../hooks/useStoryProgress"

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

function CameraRig() {
  const { camera } = useThree()
  const { progress } = useStoryProgress()
  const look = useRef(new THREE.Vector3())
  const pos = useRef(new THREE.Vector3())

  useFrame(() => {
    const fall = smooth(range(progress, 0, 0.72))
    const land = smooth(range(progress, 0.5, 0.88))

    // lookAt à ESQUERDA da gota → a gota (x≈2.5) cai no terço direito
    pos.current.set(lerp(-0.4, 0.35, land), lerp(5.8, 3.2, fall), lerp(10.4, 8.4, land))
    look.current.set(lerp(0.35, 0.55, fall), lerp(5.7, 1.6, fall), lerp(0.2, -0.85, fall))

    camera.position.lerp(pos.current, 0.1)
    camera.lookAt(look.current)
  })

  return null
}

function SkyWash() {
  const { progress } = useStoryProgress()
  const { scene } = useThree()
  const top = useRef(new THREE.Color())
  const cold = useRef(new THREE.Color("#b9d7f5"))
  const warm = useRef(new THREE.Color("#d7e3ef"))

  useFrame(() => {
    const land = smooth(range(progress, 0.3, 0.65))
    top.current.copy(cold.current).lerp(warm.current, land)
    scene.background = top.current
    const fog = scene.fog as THREE.Fog | null
    if (fog) {
      fog.color.copy(top.current)
      fog.near = lerp(10, 8, land)
      fog.far = lerp(28, 22, land)
    }
  })

  return null
}

function GroundShadow() {
  const { progress } = useStoryProgress()
  const group = useRef<THREE.Group>(null)

  useFrame(() => {
    if (!group.current) return
    const show = smooth(range(progress, 0.2, 0.45))
    group.current.visible = show > 0.05
    group.current.scale.setScalar(0.7 + show * 0.3)
  })

  return (
    <group ref={group} visible={false}>
      <ContactShadows
        position={[2.2, 0.01, -0.5]}
        opacity={0.22}
        scale={14}
        blur={2.6}
        far={7}
        color="#334155"
      />
    </group>
  )
}

function SceneBody() {
  return (
    <>
      <CameraRig />
      <SkyWash />
      <color attach="background" args={["#b9d7f5"]} />
      <fog attach="fog" args={["#b9d7f5", 10, 28]} />
      <ambientLight intensity={0.75} />
      <hemisphereLight args={["#e8f4ff", "#c5d0db", 0.5]} />
      <directionalLight position={[6, 11, 5]} intensity={1.55} color="#ffffff" castShadow />
      <directionalLight position={[-5, 3, -2]} intensity={0.4} color="#a8c8e8" />
      <Suspense fallback={null}>
        <Environment preset="warehouse" environmentIntensity={0.55} />
        <WaterDrop />
      </Suspense>
      <Industry />
      <GroundShadow />
    </>
  )
}

export function SceneCanvas() {
  const reduced = useReducedMotion()

  if (reduced) {
    return (
      <div className="scene-fallback" aria-hidden="true">
        <img src="/assets/linha-produtos-1152.webp" alt="" width={1152} height={864} />
      </div>
    )
  }

  return (
    <div className="scene-stage" aria-hidden="true">
      <Canvas
        dpr={[1, 1.6]}
        gl={{ antialias: true, alpha: false, powerPreference: "high-performance" }}
        camera={{ position: [-0.4, 5.5, 10.4], fov: 40, near: 0.1, far: 60 }}
      >
        <SceneBody />
      </Canvas>
    </div>
  )
}
