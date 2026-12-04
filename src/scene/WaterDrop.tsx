import { useEffect, useMemo, useRef } from "react"
import { useFrame } from "@react-three/fiber"
import { useGLTF } from "@react-three/drei"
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

const DROP_URL = "/models/water-drop.glb"
const SPLASH_URL = "/models/splash-ring.glb"
const DROP_HEIGHT = 1.35

useGLTF.preload(DROP_URL)
useGLTF.preload(SPLASH_URL)

function normalizeObject(root: THREE.Object3D, targetHeight: number) {
  root.updateMatrixWorld(true)
  const box = new THREE.Box3().setFromObject(root)
  const size = box.getSize(new THREE.Vector3())
  const center = box.getCenter(new THREE.Vector3())
  const longest = Math.max(size.x, size.y, size.z) || 1
  const factor = targetHeight / longest
  root.position.sub(center)
  root.position.multiplyScalar(factor)
  root.scale.multiplyScalar(factor)
  root.updateMatrixWorld(true)
}

/**
 * Gota PBR (CC0 — plaggy / OpenGameArt) caindo do céu até o tanque.
 * Modelo: https://opengameart.org/content/drops
 */
export function WaterDrop() {
  const group = useRef<THREE.Group>(null)
  const splash = useRef<THREE.Group>(null)
  const materials = useRef<THREE.MeshPhysicalMaterial[]>([])
  const { progress } = useStoryProgress()

  const { scene: dropScene } = useGLTF(DROP_URL)
  const { scene: splashScene } = useGLTF(SPLASH_URL)

  const drop = useMemo(() => {
    const clone = dropScene.clone(true)
    const mats: THREE.MeshPhysicalMaterial[] = []
    clone.traverse((obj) => {
      const mesh = obj as THREE.Mesh
      if (!mesh.isMesh) return
      mesh.castShadow = true
      const src = mesh.material as THREE.MeshStandardMaterial
      const mat = new THREE.MeshPhysicalMaterial({
        map: src.map ?? null,
        normalMap: src.normalMap ?? null,
        roughnessMap: src.roughnessMap ?? null,
        metalnessMap: src.metalnessMap ?? null,
        emissiveMap: src.emissiveMap ?? null,
        color: new THREE.Color("#b7e4ff"),
        emissive: new THREE.Color("#5ebfff"),
        emissiveIntensity: 0.18,
        metalness: 0,
        roughness: 0.06,
        transmission: 0.55,
        thickness: 1.6,
        ior: 1.33,
        transparent: true,
        opacity: 0.98,
        attenuationColor: new THREE.Color("#3aa0e8"),
        attenuationDistance: 1.2,
        envMapIntensity: 1.4,
        clearcoat: 0.65,
        clearcoatRoughness: 0.1,
      })
      mesh.material = mat
      mats.push(mat)
    })
    materials.current = mats
    normalizeObject(clone, DROP_HEIGHT)
    return clone
  }, [dropScene])

  const splashModel = useMemo(() => {
    const clone = splashScene.clone(true)
    clone.traverse((obj) => {
      const mesh = obj as THREE.Mesh
      if (!mesh.isMesh) return
      mesh.material = new THREE.MeshPhysicalMaterial({
        color: "#8fd2ff",
        emissive: "#4eb7ff",
        emissiveIntensity: 0.5,
        roughness: 0.22,
        metalness: 0,
        transparent: true,
        opacity: 0.8,
        transmission: 0.25,
        thickness: 0.35,
        depthWrite: false,
      })
    })
    normalizeObject(clone, 1.1)
    return clone
  }, [splashScene])

  useEffect(
    () => () => {
      materials.current.forEach((mat) => mat.dispose())
    },
    []
  )

  useFrame((state) => {
    if (!group.current || !splash.current) return

    const fall = smooth(range(progress, 0, 0.72))
    const impact = smooth(range(progress, 0.68, 0.82))
    const settle = smooth(range(progress, 0.78, 0.95))

    const y = lerp(7.35, 2.35, fall)
    const x = lerp(2.7, 2.35, fall)
    const z = lerp(0.55, -0.85, fall)
    const wobble = Math.sin(state.clock.elapsedTime * 2.6 + progress * 6) * (1 - fall) * 0.1

    group.current.position.set(x + wobble, y, z)
    group.current.rotation.set(
      lerp(0.08, 0.02, fall),
      Math.sin(state.clock.elapsedTime * 1.15) * 0.14 * (1 - impact),
      Math.sin(state.clock.elapsedTime * 1.7) * 0.08 * (1 - impact)
    )

    const scale = lerp(1.25, 0.72, fall) * lerp(1, 0.12, impact) * lerp(1, 0, settle * 0.95)
    group.current.scale.setScalar(Math.max(0.01, scale))
    group.current.visible = scale > 0.03

    materials.current.forEach((mat) => {
      mat.opacity = lerp(0.98, 0.2, impact)
      mat.transmission = lerp(0.55, 0.15, impact)
    })

    const splashT = Math.sin(impact * Math.PI) * (1 - settle * 0.35)
    splash.current.visible = splashT > 0.05
    splash.current.position.set(2.35, 2.12, -0.85)
    splash.current.scale.setScalar(0.85 + splashT * 2.2)
    splash.current.rotation.y = state.clock.elapsedTime * 0.8
    splash.current.traverse((obj) => {
      const mesh = obj as THREE.Mesh
      const mat = mesh.material as THREE.MeshPhysicalMaterial | undefined
      if (mat && "opacity" in mat) mat.opacity = splashT * 0.85
    })
  })

  return (
    <>
      <group ref={group}>
        <primitive object={drop} />
      </group>
      <group ref={splash} visible={false}>
        <primitive object={splashModel} />
      </group>
    </>
  )
}
