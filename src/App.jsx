import React, { useState } from 'react';

import LandingHero from './components/LandingHero';
import FooterSection from './components/FooterSection';

 import Player from './components/Player';
import TrendingArtists from './components/TrendingArtists';

export default function App() {
  const [currentSong, setCurrentSong] = useState({
    title: "Sense",
    artist: "Mark Band",
    cover: "linear-gradient(135deg, #ec4899 0%, #8b5cf6 100%)",
  });

  return (
    <div className="min-h-screen bg-[#07090e] text-white">
     
      <LandingHero />

      
      <TrendingArtists />

      <Player /> 
      <FooterSection />
    </div>
  );
}