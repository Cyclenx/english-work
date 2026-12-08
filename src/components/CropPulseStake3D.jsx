import { useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { useGLTF } from '@react-three/drei'
import * as THREE from 'three'

const TARGET_HEIGHT = 2.55

/**
 * Clones a GLTF scene, isolates its materials for safe opacity animation,
 * centers it at [0, 0, 0] via Box3, ensures upright Y-axis orientation,
 * and scales it to TARGET_HEIGHT.
 */
function prepareNormalizedModel(sourceScene, targetHeight = TARGET_HEIGHT) {
  const wrapper = new THREE.Group()
  const cloned = sourceScene.clone(true)
  const materials = []

  cloned.traverse((child) => {
    if (!child.isMesh) return
    child.castShadow = true
    child.receiveShadow = true

    if (child.material) {
      const matList = Array.isArray(child.material)
        ? child.material
        : [child.material]
      const clonedMats = matList.map((mat) => {
        const m = mat.clone()
        m.userData.baseOpacity = typeof m.opacity === 'number' ? m.opacity : 1
        m.userData.baseTransparent = Boolean(m.transparent)
        m.userData.baseDepthWrite = m.depthWrite !== false
        if ('envMapIntensity' in m) {
          m.envMapIntensity = 1.35
        }
        materials.push(m)
        return m
      })
      child.material = Array.isArray(child.material)
        ? clonedMats
        : clonedMats[0]
    }
  })

  wrapper.add(cloned)
  wrapper.updateMatrixWorld(true)

  let box = new THREE.Box3().setFromObject(cloned)
  const size = new THREE.Vector3()
  box.getSize(size)

  if (size.z > size.y * 1.4 && size.z > size.x) {
    cloned.rotation.x = -Math.PI / 2
    wrapper.updateMatrixWorld(true)
    box = new THREE.Box3().setFromObject(cloned)
    box.getSize(size)
  }

  const maxVertical = Math.max(size.y, 0.001)
  const scaleFactor = targetHeight / maxVertical
  cloned.scale.multiplyScalar(scaleFactor)

  wrapper.updateMatrixWorld(true)
  box = new THREE.Box3().setFromObject(cloned)
  const center = new THREE.Vector3()
  box.getCenter(center)

  cloned.position.sub(center)
  wrapper.updateMatrixWorld(true)

  return { group: wrapper, materials }
}

/**
 * High-segment displaced organic wet loam terrain geometry.
 * Creates subtle agricultural furrows and organic micro-undulations
 * that naturally fade out into the scene fog.
 */
function createOrganicSoilGeometry() {
  const geo = new THREE.PlaneGeometry(18, 18, 96, 96)
  geo.rotateX(-Math.PI / 2)

  const pos = geo.attributes.position
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i)
    const z = pos.getZ(i)
    const dist = Math.hypot(x, z)

    // Multi-frequency organic loam undulations + subtle paddy micro-ridges
    const macro =
      Math.sin(x * 0.55) * Math.cos(z * 0.48) * 0.11 +
      Math.sin(x * 1.35 + z * 0.9) * 0.045
    const micro =
      Math.sin(x * 3.8 + z * 2.7) * 0.018 +
      Math.cos(x * 5.2 - z * 4.4) * 0.012

    // Slight depression around the stake entry zone so paddy water pools cleanly
    const basin = -Math.exp(-(dist * dist) * 0.45) * 0.09
    // Gentle slope downward at outer perimeter to melt into fog
    const edgeDrop = Math.max(0, dist - 4.2) * -0.08

    pos.setY(i, macro + micro + basin + edgeDrop)
  }

  geo.computeVertexNormals()
  return geo
}

/**
 * Procedural wet dark loam albedo + bump texture.
 */
function createWetLoamTextures() {
  const size = 512
  const colorCanvas = document.createElement('canvas')
  colorCanvas.width = size
  colorCanvas.height = size
  const cCtx = colorCanvas.getContext('2d')

  const bumpCanvas = document.createElement('canvas')
  bumpCanvas.width = size
  bumpCanvas.height = size
  const bCtx = bumpCanvas.getContext('2d')

  cCtx.fillStyle = '#14100d'
  cCtx.fillRect(0, 0, size, size)
  bCtx.fillStyle = '#808080'
  bCtx.fillRect(0, 0, size, size)

  let seed = 733
  const rand = () => {
    seed = (seed * 16807) % 2147483647
    return (seed - 1) / 2147483646
  }

  for (let i = 0; i < 6500; i++) {
    const x = rand() * size
    const y = rand() * size
    const r = 0.8 + rand() * 4.2
    const v = Math.floor(10 + rand() * 24)
    cCtx.fillStyle = `rgb(${v + 9}, ${v + 5}, ${v + 2})`
    cCtx.beginPath()
    cCtx.arc(x, y, r, 0, Math.PI * 2)
    cCtx.fill()

    const b = Math.floor(45 + rand() * 175)
    bCtx.fillStyle = `rgb(${b}, ${b}, ${b})`
    bCtx.beginPath()
    bCtx.arc(x, y, r, 0, Math.PI * 2)
    bCtx.fill()
  }

  const map = new THREE.CanvasTexture(colorCanvas)
  map.wrapS = THREE.RepeatWrapping
  map.wrapT = THREE.RepeatWrapping
  map.repeat.set(6, 6)
  map.colorSpace = THREE.SRGBColorSpace

  const bumpMap = new THREE.CanvasTexture(bumpCanvas)
  bumpMap.wrapS = THREE.RepeatWrapping
  bumpMap.wrapT = THREE.RepeatWrapping
  bumpMap.repeat.set(6, 6)

  return { map, bumpMap }
}

/**
 * Procedural subtle water ripple normal/bump map for the paddy water layer.
 */
function createWaterRippleTexture() {
  const size = 256
  const canvas = document.createElement('canvas')
  canvas.width = size
  canvas.height = size
  const ctx = canvas.getContext('2d')

  ctx.fillStyle = '#808080'
  ctx.fillRect(0, 0, size, size)

  for (let y = 0; y < size; y += 2) {
    for (let x = 0; x < size; x += 2) {
      const nx = (x / size) * Math.PI * 2
      const ny = (y / size) * Math.PI * 2
      const wave =
        Math.sin(nx * 3 + ny * 2) * 0.45 +
        Math.cos(nx * 5 - ny * 4) * 0.35 +
        Math.sin((nx + ny) * 7) * 0.2
      const v = Math.floor(128 + wave * 42)
      ctx.fillStyle = `rgb(${v},${v},${v})`
      ctx.fillRect(x, y, 2, 2)
    }
  }

  const tex = new THREE.CanvasTexture(canvas)
  tex.wrapS = THREE.RepeatWrapping
  tex.wrapT = THREE.RepeatWrapping
  tex.repeat.set(5, 5)
  return tex
}

function applyOpacity(materials, opacityValue) {
  const isGhost = opacityValue < 0.99
  for (let i = 0; i < materials.length; i++) {
    const m = materials[i]
    const baseOp = m.userData.baseOpacity ?? 1
    m.opacity = baseOp * opacityValue
    if (isGhost) {
      m.transparent = true
      m.depthWrite = false
    } else {
      m.transparent = Boolean(m.userData.baseTransparent)
      m.depthWrite = m.userData.baseDepthWrite !== false
    }
  }
}

/**
 * CropPulse 3D Hardware Stage:
 * - /luaran.glb: Outer IP68 product shell
 * - /dalaman.glb: Internal exploded engineering hardware
 * - Displaced organic wet loam terrain + dark reflective paddy water layer
 */
export default function CropPulseStake3D({
  scrollProgressRef,
  simulationMode = 'normal',
}) {
  const { viewport } = useThree()
  const luaranGltf = useGLTF('/luaran.glb')
  const dalamanGltf = useGLTF('/dalaman.glb')

  const luaran = useMemo(
    () => prepareNormalizedModel(luaranGltf.scene, TARGET_HEIGHT),
    [luaranGltf.scene]
  )
  const dalaman = useMemo(
    () => prepareNormalizedModel(dalamanGltf.scene, TARGET_HEIGHT * 0.98),
    [dalamanGltf.scene]
  )
  const soilGeometry = useMemo(() => createOrganicSoilGeometry(), [])
  const loamTextures = useMemo(() => createWetLoamTextures(), [])
  const waterRippleMap = useMemo(() => createWaterRippleTexture(), [])

  const rootRef = useRef()
  const luaranHolderRef = useRef()
  const dalamanHolderRef = useRef()
  const terrainGroupRef = useRef()
  const waterMatRef = useRef()

  const depthRing1Ref = useRef()
  const depthRing2Ref = useRef()
  const depthRing3Ref = useRef()

  const signalRing1Ref = useRef()
  const signalRing2Ref = useRef()
  const signalRing3Ref = useRef()

  const luaranOpacityState = useRef(1)
  const dalamanOpacityState = useRef(0)

  const probeRingColor = useMemo(() => {
    if (simulationMode === 'dry') return '#f59e0b'
    if (simulationMode === 'acidic') return '#ef4444'
    return '#10b981'
  }, [simulationMode])

  useFrame((state, delta) => {
    const p = scrollProgressRef?.current ?? 0
    const t = state.clock.elapsedTime
    const damp = 1 - Math.exp(-5.5 * delta)

    // Phase 1 Hero offset: stake sits slightly right (+0.7) on desktop so left editorial copy breathes
    const isDesktop = viewport.width > 5.0
    const heroOffsetFactor = 1 - THREE.MathUtils.smoothstep(p, 0.08, 0.24)
    const targetHeroX = isDesktop ? 0.7 * heroOffsetFactor : 0

    // Phase 2 (0.20 - 0.52): Engineering Teardown (luaran -> 0.14 X-ray glass, dalaman -> 1.0)
    const teardownIn = THREE.MathUtils.smoothstep(p, 0.19, 0.29)
    const teardownOut = 1 - THREE.MathUtils.smoothstep(p, 0.45, 0.54)
    const teardownFactor = teardownIn * teardownOut

    // Phase 3 (0.52 - 0.78): Field Deployment & Wet Loam Soil / Paddy Water Insertion
    const soilFactor = THREE.MathUtils.smoothstep(p, 0.51, 0.63)
    const depthRingIn = THREE.MathUtils.smoothstep(p, 0.56, 0.64)
    const depthRingOut = 1 - THREE.MathUtils.smoothstep(p, 0.76, 0.84)
    const depthRingActive = depthRingIn * depthRingOut

    // Phase 4 (0.78 - 1.00): LoRa Telemetry Waves
    const signalFactor = THREE.MathUtils.smoothstep(p, 0.76, 0.85)

    // Subtle cursor parallax
    const parallaxScale = THREE.MathUtils.lerp(1, 0.25, soilFactor)
    const ptrX = state.pointer.x * 0.18 * parallaxScale
    const ptrY = state.pointer.y * 0.1 * parallaxScale

    // Animate water ripple UV drift via material ref
    if (waterMatRef.current?.bumpMap) {
      waterMatRef.current.bumpMap.offset.set((t * 0.018) % 1, (t * 0.012) % 1)
    }

    // Root stake choreography
    if (rootRef.current) {
      const floatY = Math.sin(t * 1.1) * 0.04 * (1 - soilFactor)
      const targetY = THREE.MathUtils.lerp(0.08 + floatY, -0.52, soilFactor)
      const targetRotY = p * Math.PI * 2.15 + t * 0.14 + ptrX * 0.55
      const targetRotX = THREE.MathUtils.lerp(0.05, 0, soilFactor) - ptrY * 0.3
      const targetRotZ = THREE.MathUtils.lerp(-0.04, 0, soilFactor)

      rootRef.current.position.x = THREE.MathUtils.lerp(
        rootRef.current.position.x,
        targetHeroX,
        damp
      )
      rootRef.current.position.y = THREE.MathUtils.lerp(
        rootRef.current.position.y,
        targetY,
        damp
      )
      rootRef.current.rotation.x = THREE.MathUtils.lerp(
        rootRef.current.rotation.x,
        targetRotX,
        damp
      )
      rootRef.current.rotation.y = THREE.MathUtils.lerp(
        rootRef.current.rotation.y,
        targetRotY,
        damp
      )
      rootRef.current.rotation.z = THREE.MathUtils.lerp(
        rootRef.current.rotation.z,
        targetRotZ,
        damp
      )
    }

    // Smooth opacity transition: luaran.glb (1.0 -> 0.14 translucent X-ray -> 1.0 solid)
    const targetLuaranOp = THREE.MathUtils.lerp(1, 0.14, teardownFactor)
    luaranOpacityState.current = THREE.MathUtils.lerp(
      luaranOpacityState.current,
      targetLuaranOp,
      damp
    )
    applyOpacity(luaran.materials, luaranOpacityState.current)
    if (luaranHolderRef.current) {
      luaranHolderRef.current.visible = luaranOpacityState.current > 0.01
    }

    // Smooth scale + fade transition: dalaman.glb
    const targetDalamanOp = teardownFactor
    dalamanOpacityState.current = THREE.MathUtils.lerp(
      dalamanOpacityState.current,
      targetDalamanOp,
      damp
    )
    applyOpacity(dalaman.materials, dalamanOpacityState.current)
    if (dalamanHolderRef.current) {
      dalamanHolderRef.current.visible = dalamanOpacityState.current > 0.015
      const targetScale = THREE.MathUtils.lerp(
        0.94,
        1.0,
        dalamanOpacityState.current
      )
      dalamanHolderRef.current.scale.setScalar(targetScale)
    }

    // Phase 3: Organic wet loam terrain & reflective paddy water rise smoothly
    if (terrainGroupRef.current) {
      terrainGroupRef.current.visible = soilFactor > 0.005
      const terrainTargetY = THREE.MathUtils.lerp(-2.8, -0.78, soilFactor)
      terrainGroupRef.current.position.y = THREE.MathUtils.lerp(
        terrainGroupRef.current.position.y,
        terrainTargetY,
        damp
      )
    }

    // Phase 3: Subtle subsurface depth scan rings below waterline
    const depthRings = [
      { ref: depthRing1Ref, offset: 0.0 },
      { ref: depthRing2Ref, offset: 0.33 },
      { ref: depthRing3Ref, offset: 0.66 },
    ]
    depthRings.forEach(({ ref, offset }) => {
      if (!ref.current) return
      ref.current.visible = depthRingActive > 0.02
      if (ref.current.visible) {
        const cycle = (t * 0.6 + offset) % 1
        const s = 0.22 + cycle * 2.15
        ref.current.scale.set(s, s, 1)
        ref.current.material.opacity = (1 - cycle) * 0.55 * depthRingActive
      }
    })

    // Phase 4: Thin refined concentric LoRa telemetry waves from top antenna
    const signalRings = [
      { ref: signalRing1Ref, offset: 0.0 },
      { ref: signalRing2Ref, offset: 0.33 },
      { ref: signalRing3Ref, offset: 0.66 },
    ]
    signalRings.forEach(({ ref, offset }) => {
      if (!ref.current) return
      ref.current.visible = signalFactor > 0.02
      if (ref.current.visible) {
        const cycle = (t * 0.52 + offset) % 1
        const s = 0.18 + cycle * 3.9
        ref.current.scale.set(s, s, 1)
        ref.current.material.opacity = (1 - cycle) * 0.65 * signalFactor
      }
    })
  })

  return (
    <group>
      {/* ===================== CUSTOM GLB HARDWARE MODELS ===================== */}
      <group ref={rootRef} position={[0, 0.08, 0]}>
        {/* Outer Product Shell: /luaran.glb */}
        <group ref={luaranHolderRef}>
          <primitive object={luaran.group} />
        </group>

        {/* Internal Exploded Hardware: /dalaman.glb */}
        <group ref={dalamanHolderRef} visible={false}>
          <primitive object={dalaman.group} />
        </group>

        {/* Phase 3: Subsurface Depth Scan Rings below waterline */}
        <group position={[0, -0.74, 0]}>
          <mesh
            ref={depthRing1Ref}
            position={[0, 0.12, 0]}
            rotation={[Math.PI / 2, 0, 0]}
            visible={false}
          >
            <ringGeometry args={[0.24, 0.258, 72]} />
            <meshBasicMaterial
              color={probeRingColor}
              transparent
              opacity={0.5}
              side={THREE.DoubleSide}
              toneMapped={false}
            />
          </mesh>
          <mesh
            ref={depthRing2Ref}
            position={[0, -0.06, 0]}
            rotation={[Math.PI / 2, 0, 0]}
            visible={false}
          >
            <ringGeometry args={[0.24, 0.258, 72]} />
            <meshBasicMaterial
              color={probeRingColor}
              transparent
              opacity={0.5}
              side={THREE.DoubleSide}
              toneMapped={false}
            />
          </mesh>
          <mesh
            ref={depthRing3Ref}
            position={[0, -0.24, 0]}
            rotation={[Math.PI / 2, 0, 0]}
            visible={false}
          >
            <ringGeometry args={[0.24, 0.258, 72]} />
            <meshBasicMaterial
              color={probeRingColor}
              transparent
              opacity={0.5}
              side={THREE.DoubleSide}
              toneMapped={false}
            />
          </mesh>
        </group>

        {/* Phase 4: Thin Refined Concentric LoRa Telemetry Waves */}
        <group position={[0, TARGET_HEIGHT * 0.48, 0]}>
          <mesh
            ref={signalRing1Ref}
            rotation={[Math.PI / 2, 0, 0]}
            visible={false}
          >
            <ringGeometry args={[0.38, 0.394, 80]} />
            <meshBasicMaterial
              color="#10b981"
              transparent
              opacity={0.6}
              side={THREE.DoubleSide}
              toneMapped={false}
            />
          </mesh>
          <mesh
            ref={signalRing2Ref}
            rotation={[Math.PI / 2, 0, 0]}
            visible={false}
          >
            <ringGeometry args={[0.38, 0.394, 80]} />
            <meshBasicMaterial
              color="#e4e4e7"
              transparent
              opacity={0.45}
              side={THREE.DoubleSide}
            />
          </mesh>
          <mesh
            ref={signalRing3Ref}
            rotation={[Math.PI / 2, 0, 0]}
            visible={false}
          >
            <ringGeometry args={[0.38, 0.394, 80]} />
            <meshBasicMaterial
              color="#10b981"
              transparent
              opacity={0.6}
              side={THREE.DoubleSide}
              toneMapped={false}
            />
          </mesh>
        </group>
      </group>

      {/* ============ PHASE 3: ORGANIC WET LOAM TERRAIN + REFLECTIVE PADDY WATER ============ */}
      <group ref={terrainGroupRef} position={[0, -2.8, 0]} visible={false}>
        {/* Displaced Organic Wet Loam Soil Terrain Slab */}
        <mesh geometry={soilGeometry} receiveShadow>
          <meshStandardMaterial
            map={loamTextures.map}
            bumpMap={loamTextures.bumpMap}
            bumpScale={0.08}
            color="#14100d"
            roughness={0.88}
            metalness={0.06}
          />
        </mesh>

        {/* Thin Dark Reflective Paddy Water Surface with Subtle Ripples */}
        <mesh position={[0, 0.015, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
          <planeGeometry args={[18, 18, 32, 32]} />
          <meshPhysicalMaterial
            ref={waterMatRef}
            color="#06120f"
            roughness={0.08}
            metalness={0.12}
            transmission={0.62}
            thickness={0.18}
            ior={1.333}
            reflectivity={0.92}
            bumpMap={waterRippleMap}
            bumpScale={0.014}
            transparent
            opacity={0.82}
          />
        </mesh>
      </group>
    </group>
  )
}

useGLTF.preload('/luaran.glb')
useGLTF.preload('/dalaman.glb')
