import React, { Suspense, useMemo } from 'react';
import { Canvas } from '@react-three/fiber';

/**
 * Foundational 3D Canvas Shell with adaptive graphics scaling.
 * - Clamps DPR aggressively on mobile viewports to prevent GPU thermal throttling.
 * - High-performance power preference and clean alpha compositing.
 */
export function SceneCanvas({ children, className = '', camera = { position: [0, 0, 5], fov: 45 }, frameloop = 'always', onCreated, pixelRatio }) {
  const dpr = useMemo(() => {
    if (typeof window === 'undefined') return [1, 1.5];
    const isMobile = window.innerWidth < 768;
    const maxDpr = isMobile ? 1.25 : 1.75;
    return [1, Math.min(maxDpr, window.devicePixelRatio || 1)];
  }, []);

  return (
    <div className={`relative w-full h-full ${className}`}>
      <Canvas
        camera={camera}
        frameloop={frameloop}
        onCreated={onCreated}
        dpr={pixelRatio ?? dpr}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: 'high-performance',
          stencil: false,
          depth: true,
        }}
        className="pointer-events-none"
      >
        <Suspense fallback={null}>
          {children}
        </Suspense>
      </Canvas>
    </div>
  );
}
