import React from 'react';
import { NoiseOverlay } from './NoiseOverlay';
import { Navbar } from './Navbar';

/**
 * Root Layout Shell for GAMEHUB.
 * Renders the shared navigation and filmic grain overlay.
 */
export function Layout({ children }) {
  return (
    <div className="relative min-h-screen bg-hub-950 text-hub-100 flex flex-col selection:bg-electric-cyan selection:text-hub-950">
      <NoiseOverlay />
      <Navbar />

      <main className="relative z-10 flex-1">
        {children}
      </main>
    </div>
  );
}
