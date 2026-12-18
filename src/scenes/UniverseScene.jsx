import React, { useEffect, useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { SceneCanvas } from './SceneCanvas';
import { useReducedMotion } from '../hooks/useReducedMotion';

const SKY_VERTEX_SHADER = /* glsl */ `
  varying vec3 vWorldPosition;
  void main() {
    vec4 worldPosition = modelMatrix * vec4(position, 1.0);
    vWorldPosition = worldPosition.xyz;
    gl_Position = projectionMatrix * viewMatrix * worldPosition;
  }
`;

const SKY_FRAGMENT_SHADER = /* glsl */ `
  uniform float uTime;
  uniform float uWorldMix;
  varying vec3 vWorldPosition;

  // Lightweight 3D hash & value noise for procedural atmospheric nebula
  float hash(vec3 p) {
    p = fract(p * 0.3183099 + 0.1);
    p *= 17.0;
    return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
  }

  float noise(vec3 x) {
    vec3 i = floor(x);
    vec3 f = fract(x);
    f = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(mix(hash(i + vec3(0,0,0)), hash(i + vec3(1,0,0)), f.x),
          mix(hash(i + vec3(0,1,0)), hash(i + vec3(1,1,0)), f.x), f.y),
      mix(mix(hash(i + vec3(0,0,1)), hash(i + vec3(1,0,1)), f.x),
          mix(hash(i + vec3(0,1,1)), hash(i + vec3(1,1,1)), f.x), f.y),
      f.z
    );
  }

  float fbm(vec3 p) {
    float v = 0.0;
    float a = 0.5;
    for (int i = 0; i < 4; i++) {
      v += a * noise(p);
      p = p * 2.05 + vec3(0.0, uTime * 0.015, 0.0);
      a *= 0.5;
    }
    return v;
  }

  void main() {
    vec3 dir = normalize(vWorldPosition);
    float horizon = smoothstep(-0.15, 0.45, dir.y);
    float glowBand = exp(-abs(dir.y - 0.06) * 7.5);

    float nebula = fbm(dir * 2.8 + vec3(uTime * 0.01, 0.0, uWorldMix * 1.5));
    float nebulaMask = smoothstep(0.38, 0.82, nebula) * smoothstep(-0.1, 0.65, dir.y);

    // World 1: Orbital Obsidian Frontier (Deep Black + Cyan / Steel Blue)
    vec3 w1Void = vec3(0.012, 0.014, 0.024);
    vec3 w1Horizon = vec3(0.0, 0.48, 0.72);
    vec3 w1Nebula = vec3(0.0, 0.85, 1.0);
    vec3 world1 = mix(w1Void, w1Horizon * 0.35, 1.0 - horizon);
    world1 += w1Horizon * glowBand * 0.48;
    world1 += w1Nebula * nebulaMask * 0.22;

    // World 2: Mythic Solaris Rift (Deep Obsidian + Electric Violet / Ember)
    vec3 w2Void = vec3(0.02, 0.01, 0.032);
    vec3 w2Horizon = vec3(0.55, 0.24, 0.96);
    vec3 w2Ember = vec3(0.95, 0.32, 0.45);
    vec3 world2 = mix(w2Void, w2Horizon * 0.38, 1.0 - horizon);
    world2 += mix(w2Horizon, w2Ember, 0.35) * glowBand * 0.55;
    world2 += w2Horizon * nebulaMask * 0.3;

    vec3 finalColor = mix(world1, world2, uWorldMix);
    gl_FragColor = vec4(finalColor, 1.0);
  }
`;

/**
 * Procedural displaced obsidian mountain terrain.
 */
function ObsidianTerrain({ worldMixRef, isMobile }) {
  const materialRef = useRef();

  const geometry = useMemo(() => {
    const segments = isMobile ? 48 : 88;
    const geo = new THREE.PlaneGeometry(140, 140, segments, segments);
    geo.rotateX(-Math.PI / 2);
    const pos = geo.attributes.position;

    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const z = pos.getZ(i);

      // Keep a central canyon/corridor lower so the camera glides through dramatic ridges
      const canyonFactor = Math.min(1, Math.abs(x) / 14);
      const ridge1 = Math.sin(x * 0.14) * Math.cos(z * 0.12) * 3.8;
      const ridge2 = Math.sin(x * 0.32 + z * 0.25) * 1.4;
      const micro = Math.cos(x * 0.8) * Math.sin(z * 0.75) * 0.35;

      const height = (ridge1 + ridge2 + micro) * (0.35 + canyonFactor * 1.15) - 3.6;
      pos.setY(i, height);
    }

    geo.computeVertexNormals();
    return geo;
  }, [isMobile]);

  useFrame(() => {
    if (materialRef.current) {
      const m = worldMixRef.current;
      materialRef.current.emissive.setRGB(
        THREE.MathUtils.lerp(0.0, 0.18, m),
        THREE.MathUtils.lerp(0.08, 0.04, m),
        THREE.MathUtils.lerp(0.14, 0.28, m)
      );
    }
  });

  return (
    <mesh geometry={geometry} position={[0, 0, -14]} receiveShadow>
      <meshStandardMaterial
        ref={materialRef}
        color="#05060a"
        emissive="#001424"
        emissiveIntensity={0.45}
        roughness={0.38}
        metalness={0.82}
        flatShading
      />
    </mesh>
  );
}

/**
 * World 1 Monument: Orbital Citadel Ring & Floating Obsidian Monoliths.
 */
function OrbitalWorld({ isReducedMotion }) {
  const ringRef = useRef();
  const monolithGroupRef = useRef();

  const monoliths = useMemo(
    () => [
      { pos: [-5.5, 0.8, 1.5], scale: [0.9, 5.2, 0.9], rot: [0.05, 0.3, -0.08] },
      { pos: [6.2, 1.2, -1.2], scale: [1.1, 6.4, 1.0], rot: [-0.04, -0.4, 0.06] },
      { pos: [-8.5, 2.0, -5.0], scale: [1.4, 7.5, 1.2], rot: [0.08, 0.2, 0.04] },
      { pos: [8.8, 1.5, -6.5], scale: [1.2, 6.8, 1.1], rot: [-0.06, 0.5, -0.05] },
      { pos: [0, 3.2, -9.5], scale: [1.6, 8.2, 1.6], rot: [0, Math.PI / 4, 0] },
    ],
    []
  );

  useFrame((state, delta) => {
    if (isReducedMotion) return;
    if (ringRef.current) {
      ringRef.current.rotation.z += delta * 0.08;
    }
    if (monolithGroupRef.current) {
      monolithGroupRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.18;
    }
  });

  return (
    <group position={[0, 0, 0]}>
      {/* Colossal Orbital Ring */}
      <group position={[0, 2.6, -12]} rotation={[0.25, 0, 0]}>
        <mesh ref={ringRef}>
          <torusGeometry args={[6.8, 0.08, 24, 128]} />
          <meshStandardMaterial
            color="#0b101b"
            emissive="#00f0ff"
            emissiveIntensity={1.35}
            roughness={0.2}
            metalness={0.9}
          />
        </mesh>
        <mesh rotation={[0, 0, Math.PI / 6]}>
          <torusGeometry args={[7.35, 0.03, 16, 128]} />
          <meshStandardMaterial
            color="#0b101b"
            emissive="#38bdf8"
            emissiveIntensity={0.6}
            roughness={0.3}
            metalness={0.85}
          />
        </mesh>
      </group>

      {/* Monoliths */}
      <group ref={monolithGroupRef}>
        {monoliths.map((item, idx) => (
          <mesh key={idx} position={item.pos} scale={item.scale} rotation={item.rot}>
            <boxGeometry args={[1, 1, 1]} />
            <meshStandardMaterial
              color="#070910"
              emissive="#00a8cc"
              emissiveIntensity={0.18}
              roughness={0.22}
              metalness={0.92}
            />
          </mesh>
        ))}
      </group>
    </group>
  );
}

/**
 * World 2 Monument: Mythic Solaris Rift — Crystalline Sanctuary Beyond the Portal.
 */
function MythicWorld({ isReducedMotion }) {
  const coreRef = useRef();
  const haloRef = useRef();

  const spires = useMemo(
    () => [
      { pos: [-5.0, 0.4, -26], scale: [1.1, 6.2, 1.1], rot: [0.1, 0.2, -0.12] },
      { pos: [5.4, 0.8, -28], scale: [1.3, 7.0, 1.3], rot: [-0.08, 0.5, 0.14] },
      { pos: [-7.5, 1.5, -34], scale: [1.6, 8.8, 1.6], rot: [0.12, -0.3, -0.08] },
      { pos: [7.8, 1.6, -35], scale: [1.5, 8.4, 1.5], rot: [-0.1, 0.4, 0.09] },
      { pos: [-2.8, -0.8, -31], scale: [0.8, 3.8, 0.8], rot: [0.04, 0.1, -0.05] },
      { pos: [3.1, -0.6, -32], scale: [0.9, 4.1, 0.9], rot: [-0.05, 0.2, 0.06] },
    ],
    []
  );

  useFrame((state, delta) => {
    if (isReducedMotion) return;
    if (coreRef.current) {
      coreRef.current.rotation.y += delta * 0.22;
      coreRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.4) * 0.12;
    }
    if (haloRef.current) {
      haloRef.current.rotation.z -= delta * 0.14;
    }
  });

  return (
    <group position={[0, 0, 0]}>
      {/* Central Floating Solaris Core */}
      <group position={[0, 2.2, -33]}>
        <mesh ref={coreRef}>
          <octahedronGeometry args={[2.1, 0]} />
          <meshStandardMaterial
            color="#150824"
            emissive="#8b5cf6"
            emissiveIntensity={1.6}
            roughness={0.15}
            metalness={0.9}
          />
        </mesh>

        <mesh ref={haloRef} rotation={[Math.PI / 2.4, 0.2, 0]}>
          <torusGeometry args={[3.9, 0.05, 16, 100]} />
          <meshStandardMaterial
            color="#1e0b2e"
            emissive="#f43f5e"
            emissiveIntensity={1.4}
            roughness={0.2}
            metalness={0.85}
          />
        </mesh>
      </group>

      {/* Crystalline Spires */}
      {spires.map((spire, idx) => (
        <mesh key={idx} position={spire.pos} scale={spire.scale} rotation={spire.rot}>
          <octahedronGeometry args={[1, 0]} />
          <meshStandardMaterial
            color="#0b0514"
            emissive="#8b5cf6"
            emissiveIntensity={0.28}
            roughness={0.18}
            metalness={0.88}
          />
        </mesh>
      ))}
    </group>
  );
}

/**
 * Atmospheric Drifting Particles spanning both worlds.
 */
function AtmosphericDust({ isReducedMotion, isMobile }) {
  const pointsRef = useRef();

  const positions = useMemo(() => {
    const count = isMobile ? 160 : 380;
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      // Deterministic pseudo-random distribution so render stays pure
      const s1 = Math.sin(i * 12.9898) * 43758.5453;
      const s2 = Math.sin(i * 78.233) * 43758.5453;
      const s3 = Math.sin(i * 39.346) * 43758.5453;
      arr[i * 3] = ((s1 - Math.floor(s1)) - 0.5) * 44;
      arr[i * 3 + 1] = (s2 - Math.floor(s2)) * 14 - 2;
      arr[i * 3 + 2] = (s3 - Math.floor(s3)) * -55 + 12;
    }
    return arr;
  }, [isMobile]);

  useFrame((state) => {
    if (isReducedMotion || !pointsRef.current) return;
    pointsRef.current.rotation.y = state.clock.elapsedTime * 0.012;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={positions.length / 3}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.075}
        color="#a5f3fc"
        transparent
        opacity={0.55}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
}

/**
 * Core 3D Rig: Updates sky shader uniforms, fog colors, directional lights,
 * and smooth camera dolly based on scrollProgressRef.current (0 -> 1).
 */
function UniverseRig({ scrollProgressRef, isReducedMotion, isMobile }) {
  const { camera, scene } = useThree();
  const skyMaterialRef = useRef();
  const keyLightRef = useRef();
  const rimLightRef = useRef();
  const worldMixRef = useRef(0);
  const pointerTarget = useRef(new THREE.Vector2(0, 0));

  const skyUniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uWorldMix: { value: 0 },
    }),
    []
  );

  const fogColor1 = useMemo(() => new THREE.Color('#040812'), []);
  const fogColor2 = useMemo(() => new THREE.Color('#0c0518'), []);
  const keyColor1 = useMemo(() => new THREE.Color('#00f0ff'), []);
  const keyColor2 = useMemo(() => new THREE.Color('#a855f7'), []);
  const rimColor1 = useMemo(() => new THREE.Color('#38bdf8'), []);
  const rimColor2 = useMemo(() => new THREE.Color('#f43f5e'), []);

  useFrame((state, delta) => {
    const t = Math.min(1, Math.max(0, scrollProgressRef?.current ?? 0));
    worldMixRef.current = THREE.MathUtils.lerp(worldMixRef.current, t, 1 - Math.exp(-delta * 4.5));
    const mixVal = worldMixRef.current;

    if (skyMaterialRef.current) {
      skyMaterialRef.current.uniforms.uTime.value = isReducedMotion ? 0 : state.clock.elapsedTime;
      skyMaterialRef.current.uniforms.uWorldMix.value = mixVal;
    }

    if (scene.fog) {
      scene.fog.color.copy(fogColor1).lerp(fogColor2, mixVal);
    }

    if (keyLightRef.current) {
      keyLightRef.current.color.copy(keyColor1).lerp(keyColor2, mixVal);
    }
    if (rimLightRef.current) {
      rimLightRef.current.color.copy(rimColor1).lerp(rimColor2, mixVal);
    }

    // Subtle mouse parallax on desktop only (prevents touch jitter on mobile)
    const mx = isReducedMotion || isMobile ? 0 : state.pointer.x * 0.65;
    const my = isReducedMotion || isMobile ? 0 : state.pointer.y * 0.35;
    const smoothing = 1 - Math.exp(-delta * 3);
    pointerTarget.current.x = THREE.MathUtils.lerp(pointerTarget.current.x, mx, smoothing);
    pointerTarget.current.y = THREE.MathUtils.lerp(pointerTarget.current.y, my, smoothing);

    // Camera flies from World 1 through the Orbital Ring into World 2
    const startZ = isMobile ? 12.5 : 10;
    const targetZ = THREE.MathUtils.lerp(startZ, -21, mixVal);
    const targetY = THREE.MathUtils.lerp(1.6, 2.3, Math.sin(mixVal * Math.PI)) + pointerTarget.current.y;
    const targetX = pointerTarget.current.x;

    camera.position.set(targetX, targetY, targetZ);
    camera.lookAt(pointerTarget.current.x * 0.35, 1.7, targetZ - 14);
  });

  return (
    <>
      <fogExp2 attach="fog" args={['#040812', 0.032]} />

      {/* Custom Atmospheric Sky Dome */}
      <mesh scale={[95, 95, 95]}>
        <sphereGeometry args={[1, 32, 32]} />
        <shaderMaterial
          ref={skyMaterialRef}
          vertexShader={SKY_VERTEX_SHADER}
          fragmentShader={SKY_FRAGMENT_SHADER}
          uniforms={skyUniforms}
          side={THREE.BackSide}
          depthWrite={false}
        />
      </mesh>

      {/* Cinematic Lighting */}
      <ambientLight intensity={0.28} />
      <directionalLight ref={keyLightRef} position={[12, 16, 10]} intensity={2.2} color="#00f0ff" />
      <directionalLight ref={rimLightRef} position={[-14, 10, -20]} intensity={1.8} color="#38bdf8" />
      <pointLight position={[0, 3, -12]} intensity={4} distance={24} color="#00f0ff" />
      <pointLight position={[0, 3, -33]} intensity={5} distance={28} color="#8b5cf6" />

      <ObsidianTerrain worldMixRef={worldMixRef} isMobile={isMobile} />
      <OrbitalWorld isReducedMotion={isReducedMotion} />
      <MythicWorld isReducedMotion={isReducedMotion} />
      <AtmosphericDust isReducedMotion={isReducedMotion} isMobile={isMobile} />
    </>
  );
}

function MobileFrameBudget() {
  const invalidate = useThree((state) => state.invalidate);

  useEffect(() => {
    const interval = setInterval(() => {
      if (document.visibilityState === 'visible') invalidate();
    }, 1000 / 28);
    return () => clearInterval(interval);
  }, [invalidate]);

  return null;
}

/**
 * Full-bleed Fixed 3D Environment Layer.
 * Driven smoothly by scrollProgressRef without causing React re-renders.
 */
export function UniverseScene({ scrollProgressRef }) {
  const isReducedMotion = useReducedMotion();
  const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;

  return (
    <div aria-hidden="true" className="fixed inset-0 z-0 pointer-events-none">
      <SceneCanvas
        camera={{ position: [0, 1.6, isMobile ? 12.5 : 10], fov: isMobile ? 58 : 50 }}
        frameloop={isReducedMotion || isMobile ? 'demand' : 'always'}
        pixelRatio={isMobile ? 0.85 : undefined}
      >
        {isMobile && !isReducedMotion && <MobileFrameBudget />}
        <UniverseRig
          scrollProgressRef={scrollProgressRef}
          isReducedMotion={isReducedMotion}
          isMobile={isMobile}
        />
      </SceneCanvas>
      {/* Subtle bottom & edge optical vignette for crisp editorial contrast */}
      <div className="absolute inset-0 bg-gradient-to-b from-hub-950/35 via-transparent to-hub-950/85" />
    </div>
  );
}
