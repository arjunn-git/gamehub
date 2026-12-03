import React from 'react';

/**
 * High-performance, GPU-friendly film grain noise overlay.
 * Adds tactile analog cinematic depth without incurring canvas overhead.
 */
export function NoiseOverlay() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-50 h-full w-full select-none opacity-[0.038] mix-blend-overlay cinema-noise"
    />
  );
}
