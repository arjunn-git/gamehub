import React, { useRef } from 'react';
import { UniverseScene } from '../scenes/UniverseScene';
import { SEOHead } from '../components/seo/SEOHead';
import {
  HeroSection,
  WorldTransitionSection,
  FeaturedGamesSection,
  EcosystemSection,
  FooterSection,
} from '../sections';

/**
 * GAMEHUB Homepage.
 * Orchestrates the 3D dual-world backdrop and scroll-driven AAA sections.
 */
export function HomePage() {
  const scrollProgressRef = useRef(0);

  return (
    <div className="relative w-full">
      <SEOHead
        title="Next-Gen Gaming Platform"
        description="Discover, play instant browser games, download authorized PC titles, and explore the future of cloud gaming on GAMEHUB."
        path="/"
        keywords="GAMEHUB, browser games, PC downloads, cloud gaming, HTML5 games"
        structuredData={[
          {
            '@context': 'https://schema.org',
            '@type': 'Organization',
            name: 'GAMEHUB',
            url: typeof window !== 'undefined' ? window.location.origin : 'https://gamehub.example.com',
          },
          {
            '@context': 'https://schema.org',
            '@type': 'WebSite',
            name: 'GAMEHUB',
            url: typeof window !== 'undefined' ? window.location.origin : 'https://gamehub.example.com',
          },
        ]}
      />
      {/* Persistent Dual-World 3D Environment */}
      <UniverseScene scrollProgressRef={scrollProgressRef} />

      {/* Foreground Editorial & Scroll-Driven Sections */}
      <div className="relative z-10">
        <HeroSection />
        <WorldTransitionSection scrollProgressRef={scrollProgressRef} />
        <FeaturedGamesSection />
        <EcosystemSection />
        <FooterSection />
      </div>
    </div>
  );
}
