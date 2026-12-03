import { Canvas, useFrame, useThree } from "@react-three/fiber"
import { ContactShadows } from "@react-three/drei"
import * as THREE from "three"
import { Bottle } from "./Bottle"
import { EnvironmentFX } from "./EnvironmentFX"
import { useStoryProgress, useReducedMotion } from "../hooks/useStoryProgress"

function CameraRig() {
  const { camera } = useThree()
  const { progress } = useStoryProgress()

  useFrame(() => {
    const t = progress
    const x = THREE.MathUtils.lerp(1.4, 2, Math.min(1, t * 1.1))
    const y = THREE.MathUtils.lerp(1, 0.5, Math.min(1, t * 1.2))
    const z = THREE.MathUtils.lerp(5, 3.7, Math.min(1, t))
    camera.position.lerp(new THREE.Vector3(x, y, z), 0.08)
    camera.lookAt(0.95, 0.05, 0)
  })

  return null
}

function SceneBody() {
  return (
    <>
      <CameraRig />
      <color attach="background" args={["#eef3f8"]} />
      <fog attach="fog" args={["#eef3f8", 7, 16]} />
      <ambientLight intensity={0.85} />
      <directionalLight position={[4, 7, 3]} intensity={1.2} color="#ffffff" />
      <directionalLight position={[-4, 2, -2]} intensity={0.35} color="#d7e6f5" />
      <Bottle />
      <EnvironmentFX />
      <ContactShadows position={[0, -1.48, 0]} opacity={0.28} scale={10} blur={2.2} far={4} color="#1f2937" />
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
        camera={{ position: [1.4, 1, 5], fov: 40, near: 0.1, far: 40 }}
      >
        <SceneBody />
      </Canvas>
    </div>
  )
}
