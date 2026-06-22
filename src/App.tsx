import React from 'react';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { LayananSection } from './components/LayananSection';
import { GaleriSection } from './components/GaleriSection';
import { DokterSection } from './components/DokterSection';
import { TestimoniSection } from './components/TestimoniSection';
import { KontakSection } from './components/KontakSection';
import { Footer } from './components/Footer';

function App() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <HeroSection />
        <LayananSection />
        <GaleriSection />
        <DokterSection />
        <TestimoniSection />
        <KontakSection />
      </main>
      <Footer />
    </div>
  );
}

export default App;
