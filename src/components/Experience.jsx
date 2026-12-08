import { Suspense, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { ContactShadows, Environment, Lightformer } from '@react-three/drei'
import { EffectComposer, Bloom, Vignette } from '@react-three/postprocessing'
import * as THREE from 'three'
import CropPulseStake3D from './CropPulseStake3D'

function CameraRig({ scrollProgressRef }) {
  const lookTarget = useRef(new THREE.Vector3(0.18, 0.06, 0))

  useFrame((state, delta) => {
    const p = scrollProgressRef?.current ?? 0
    const damp = 1 - Math.exp(-4.0 * delta)

    // Cinematic 4-Phase Camera Choreography
    let camX = 1.05
    let camY = 0.42
    let camZ = 4.25
    let lookX = 0.18
    let lookY = 0.06

    if (p >= 0.2 && p < 0.52) {
      // Phase 2 (Teardown): push in closer with slight upward tilt to inspect internal hardware
      camX = 0.28
      camY = 0.12
      camZ = 3.1
      lookX = 0.0
      lookY = 0.28
    } else if (p >= 0.52 && p < 0.78) {
      // Phase 3 (Field Deployment): drop low to ground/water level as stake plunges into wet loam
      camX = -0.78
      camY = -0.2
      camZ = 3.6
      lookX = 0.0
      lookY = -0.45
    } else if (p >= 0.78) {
      // Phase 4 (Network & Telemetry): pull back slightly for concentric antenna waves
      camX = 1.18
      camY = 1.12
      camZ = 4.65
      lookX = 0.0
      lookY = 0.28
    }

    // Subtle pointer parallax
    const px = state.pointer.x * 0.16
    const py = state.pointer.y * 0.09

    state.camera.position.x = THREE.MathUtils.lerp(
      state.camera.position.x,
      camX + px,
      damp
    )
    state.camera.position.y = THREE.MathUtils.lerp(
      state.camera.position.y,
      camY + py,
      damp
    )
    state.camera.position.z = THREE.MathUtils.lerp(
      state.camera.position.z,
      camZ,
      damp
    )

    lookTarget.current.x = THREE.MathUtils.lerp(lookTarget.current.x, lookX, damp)
    lookTarget.current.y = THREE.MathUtils.lerp(lookTarget.current.y, lookY, damp)
    lookTarget.current.z = 0
    state.camera.lookAt(lookTarget.current)
  })

  return null
}

/**
 * Dramatic Studio Hardware Stage:
 * Deep obsidian-emerald fog (#050706), low ambient (0.12) for rich shadows,
 * warm golden key light, crisp solar-glass Lightformer, sharp emerald rim light,
 * and restrained Bloom + Vignette post-processing.
 */
export default function Experience({ scrollProgressRef, simulationMode }) {
  return (
    <Canvas
      shadows
      dpr={[1, 2]}
      camera={{ position: [1.05, 0.42, 4.25], fov: 35, near: 0.1, far: 40 }}
      gl={{
        antialias: true,
        toneMapping: THREE.ACESFilmicToneMapping,
        toneMappingExposure: 1.06,
        powerPreference: 'high-performance',
      }}
      className="h-full w-full"
    >
      <color attach="background" args={['#050706']} />
      <fog attach="fog" args={['#050706', 5, 14]} />

      {/* Low ambient light for deep, dramatic hardware shadows */}
      <ambientLight intensity={0.12} color="#e4e4e7" />

      {/* Warm Golden Directional Key Light */}
      <directionalLight
        position={[4.2, 6.0, 4.4]}
        intensity={2.8}
        color="#fff1d6"
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-camera-near={0.5}
        shadow-camera-far={20}
        shadow-bias={-0.0003}
      />

      {/* Sharp Emerald Rim Light behind the stake to carve out its silhouette */}
      <spotLight
        position={[-3.2, 2.8, -4.2]}
        angle={0.46}
        penumbra={0.65}
        intensity={4.5}
        distance={16}
        color="#10b981"
      />

      {/* Secondary soft emerald kicker for lower probe/water edge */}
      <pointLight position={[2.2, -0.4, -3.0]} intensity={1.1} color="#10b981" />

      {/* Studio Reflection Environment */}
      <Environment resolution={256}>
        <group>
          {/* Crisp cool-white top-front reflection strip angled to catch solar panel glass */}
          <Lightformer
            form="rect"
            intensity={3.6}
            color="#f0f9ff"
            scale={[5.5, 2.2, 1]}
            position={[0.4, 5.2, 3.8]}
            target={[0, 0.5, 0]}
          />
          {/* Warm key bounce panel */}
          <Lightformer
            form="rect"
            intensity={2.0}
            color="#fff1d6"
            scale={[5, 3, 1]}
            position={[5.5, 2.2, 2.2]}
            target={[0, 0, 0]}
          />
          {/* Subtle emerald edge rim panel */}
          <Lightformer
            form="rect"
            intensity={2.6}
            color="#10b981"
            scale={[6, 1.5, 1]}
            position={[-5.2, 2.0, -3.2]}
            target={[0, 0, 0]}
          />
        </group>
      </Environment>

      <CameraRig scrollProgressRef={scrollProgressRef} />

      <Suspense fallback={null}>
        <CropPulseStake3D
          scrollProgressRef={scrollProgressRef}
          simulationMode={simulationMode}
        />
      </Suspense>

      <ContactShadows
        position={[0, -1.65, 0]}
        opacity={0.55}
        scale={7.5}
        blur={2.2}
        far={4.0}
        color="#000000"
      />

      {/* Restrained Cinematic Post-Processing */}
      <EffectComposer multisampling={4}>
        <Bloom
          mipmapBlur
          luminanceThreshold={1.1}
          luminanceSmoothing={0.25}
          intensity={0.35}
        />
        <Vignette eskil={false} offset={0.22} darkness={0.65} />
      </EffectComposer>
    </Canvas>
  )
}
