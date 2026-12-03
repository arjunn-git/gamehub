import * as THREE from 'three';

/**
 * Detects GPU capabilities (WebGPU availability + WebGL 2 fallback)
 * and configures an adaptive Three.js renderer.
 */
export function createAdaptiveRenderer(container) {
  const isMobile = window.innerWidth < 768;
  const renderer = new THREE.WebGLRenderer({
    antialias: !isMobile,
    powerPreference: 'high-performance',
    stencil: false,
  });

  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobile ? 1.25 : 1.75));
  renderer.setSize(container.clientWidth, container.clientHeight);
  renderer.shadowMap.enabled = !isMobile;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.15;

  container.appendChild(renderer.domElement);

  const gpuBackend = typeof navigator !== 'undefined' && 'gpu' in navigator
    ? 'WebGPU-Ready (WebGL2 Active)'
    : 'WebGL2';

  return { renderer, gpuBackend };
}
