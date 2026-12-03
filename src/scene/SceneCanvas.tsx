import { Canvas, useFrame, useThree } from "@react-three/fiber"
import { Environment, ContactShadows } from "@react-three/drei"
import { Suspense } from "react"
import * as THREE from "three"
import { Bottle } from "./Bottle"
import { EnvironmentFX } from "./EnvironmentFX"
import { useStoryProgress, useReducedMotion } from "../hooks/useStoryProgress"

function CameraRig() {
  const { camera } = useThree()
  const { progress } = useStoryProgress()

  useFrame(() => {
    const t = progress
    const x = THREE.MathUtils.lerp(1.35, 2.1, Math.min(1, t * 1.1))
    const y = THREE.MathUtils.lerp(1.05, 0.45, Math.min(1, t * 1.3))
    const z = THREE.MathUtils.lerp(5.2, 3.6, Math.min(1, t))
    camera.position.lerp(new THREE.Vector3(x, y, z), 0.08)
    camera.lookAt(0.9, 0.05, 0)
  })

  return null
}

function SceneBody() {
  return (
    <>
      <CameraRig />
      <color attach="background" args={["#07122a"]} />
      <fog attach="fog" args={["#07122a", 6, 14]} />
      <ambientLight intensity={0.55} />
      <directionalLight position={[4, 6, 2]} intensity={1.35} color="#fff4d8" />
      <directionalLight position={[-3, 2, -2]} intensity={0.45} color="#7ec8ff" />
      <Bottle />
      <EnvironmentFX />
      <ContactShadows position={[0, -1.48, 0]} opacity={0.45} scale={10} blur={2.5} far={4} />
      <Suspense fallback={null}>
        <Environment preset="city" />
      </Suspense>
    </>
  )
}

export function SceneCanvas() {
  const reduced = useReducedMotion()

  if (reduced) {
    return (
      <div className="scene-fallback" aria-hidden="true">
        <img
          src="/assets/linha-produtos-1152.webp"
          alt=""
          width={1152}
          height={864}
        />
      </div>
    )
  }

  return (
    <div className="scene-stage" aria-hidden="true">
      <Canvas
        dpr={[1, 1.75]}
        gl={{ antialias: true, alpha: false, powerPreference: "high-performance" }}
        camera={{ position: [0.2, 1.2, 4.8], fov: 42, near: 0.1, far: 40 }}
      >
        <SceneBody />
      </Canvas>
    </div>
  )
}
