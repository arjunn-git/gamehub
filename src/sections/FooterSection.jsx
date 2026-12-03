import React from 'react';
import { Link } from 'react-router-dom';

/**
 * Minimal AAA Studio Footer.
 */
export function FooterSection() {
  return (
    <footer className="relative bg-hub-950 border-t border-white/10 py-12 sm:py-14 px-5 sm:px-10 lg:px-20">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
        <div>
          <span className="font-display font-extrabold text-lg tracking-[0.22em] text-white">
            GAME<span className="text-electric-cyan">HUB</span>
          </span>
          <p className="mt-2 text-xs text-hub-400 font-sans">
            Discover. Play. Experience.
          </p>
        </div>

        <nav
          aria-label="Footer"
          className="flex flex-wrap items-center gap-5 sm:gap-8 text-xs font-sans tracking-[0.14em] uppercase text-hub-300"
        >
          <Link
            to="/"
            className="hover:text-white transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-electric-cyan rounded-sm"
          >
            Discover
          </Link>
          <Link
            to="/games"
            className="hover:text-white transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-electric-cyan rounded-sm"
          >
            Games
          </Link>
          <Link
            to="/pc-downloads"
            className="hover:text-white transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-electric-cyan rounded-sm"
          >
            PC Downloads
          </Link>
          <Link
            to="/cloud-gaming"
            className="hover:text-white transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-electric-cyan rounded-sm"
          >
            Cloud Gaming
          </Link>
        </nav>

        <p className="text-xs text-hub-500 font-sans">
          © 2026 GAMEHUB. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
