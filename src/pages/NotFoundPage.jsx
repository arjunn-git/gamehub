import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { SEOHead } from '../components/seo/SEOHead';

export function NotFoundPage() {
  return (
    <div className="min-h-screen bg-hub-950 text-hub-100 flex flex-col items-center justify-center px-5 text-center gap-6">
      <SEOHead
        title="404 — Page Not Found"
        description="The requested GAMEHUB page could not be found."
        path="/404"
      />
      <span className="font-display font-black text-7xl sm:text-8xl text-white tracking-tighter">404</span>
      <p className="text-base sm:text-lg text-hub-300 font-sans max-w-md">
        This sector does not exist. Return to the main universe or browse the game catalogue.
      </p>
      <div className="flex flex-wrap justify-center gap-3">
        <Link
          to="/"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-hub-950 font-sans text-xs font-bold uppercase tracking-wider hover:bg-electric-cyan transition-colors"
        >
          <ArrowLeft className="w-4 h-4" /> Return Home
        </Link>
        <Link
          to="/games"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-white/15 text-hub-200 font-sans text-xs font-semibold uppercase tracking-wider hover:text-white transition-colors"
        >
          Browse Games
        </Link>
      </div>
    </div>
  );
}
