'use client';

import SmoothScroll from '@/components/SmoothScroll';
import Navigation from '@/components/Navigation';
import HeroSection from '@/components/HeroSection';
import PhilosophySection from '@/components/PhilosophySection';
import ArtGridSection from '@/components/ArtGridSection';
import ProcessSection from '@/components/ProcessSection';
import FeaturedArtSection from '@/components/FeaturedArtSection';
import CommunitySection from '@/components/CommunitySection';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <SmoothScroll>
      <main className="min-h-screen">
        <Navigation />
        
        <section id="home">
          <HeroSection />
        </section>
        
        <section id="philosophy">
          <PhilosophySection />
        </section>
        
        <section id="series">
          <ArtGridSection />
        </section>
        
        <section id="process">
          <ProcessSection />
        </section>
        
        <section id="featured">
          <FeaturedArtSection />
        </section>
        
        <section id="community">
          <CommunitySection />
        </section>
        
        <Footer />
      </main>
    </SmoothScroll>
  );
}
