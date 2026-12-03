import React from 'react';
import { useSmoothScroll } from '../../hooks/useSmoothScroll';
import { NoiseOverlay } from './NoiseOverlay';
import { Navbar } from './Navbar';

/**
 * Root Layout Shell for GAMEHUB.
 * Manages smooth-scrolling, filmic grain overlay, and minimal AAA navigation.
 */
export function Layout({ children }) {
  useSmoothScroll();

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
