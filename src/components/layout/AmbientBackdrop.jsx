import React from 'react';

/**
 * Unreal Engine & Apple-inspired ambient lighting backdrop.
 * Combines deep dark void, subtle chromatic energy fields, fine telemetry mesh, and a cinematic vignette.
 */
export function AmbientBackdrop() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden select-none bg-hub-950">
      {/* Primary electric cyan energy reservoir (Top Left) */}
      <div 
        className="absolute -top-[25%] -left-[10%] w-[65vw] h-[65vw] max-w-[850px] max-h-[850px] rounded-full opacity-[0.08] blur-[140px] pointer-events-none"
        style={{
          background: 'radial-gradient(circle, #00f0ff 0%, rgba(0, 240, 255, 0.2) 50%, transparent 75%)',
        }}
      />

      {/* Secondary electric violet energy reservoir (Right Mid) */}
      <div 
        className="absolute top-[35%] -right-[15%] w-[60vw] h-[60vw] max-w-[800px] max-h-[800px] rounded-full opacity-[0.06] blur-[150px] pointer-events-none"
        style={{
          background: 'radial-gradient(circle, #8b5cf6 0%, rgba(139, 92, 246, 0.2) 50%, transparent 75%)',
        }}
      />

      {/* Deep floor void glow */}
      <div 
        className="absolute -bottom-[20%] left-[20%] w-[70vw] h-[50vw] max-w-[900px] max-h-[600px] rounded-full opacity-[0.05] blur-[160px] pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse, #0070f3 0%, rgba(0, 112, 243, 0.15) 50%, transparent 75%)',
        }}
      />

      {/* Subtle telemetry alignment grid (precision architectural feel) */}
      <div 
        className="absolute inset-0 opacity-[0.03] bg-[linear-gradient(to_right,rgba(255,255,255,0.1)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.1)_1px,transparent_1px)] bg-[size:6rem_6rem]" 
      />

      {/* Cinematic optical vignette */}
      <div 
        className="absolute inset-0 bg-radial-gradient-vignette opacity-90" 
      />
    </div>
  );
}
