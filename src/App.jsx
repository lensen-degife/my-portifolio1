import { useState } from 'react';
import { useDynamicFavicon } from './hooks/useDynamicFavicon';
import SmoothScroll from './components/SmoothScroll';
import Navbar from './components/Navbar';
import CvModal from './components/CvModal';
import ScrollProgress from './components/ScrollProgress';
import BackToTop from './components/BackToTop';
import Footer from './components/Footer';
import Hero from './sections/Hero';
import About from './sections/About';
import Skills from './sections/Skills';
import Projects from './sections/Projects';
import GitHub from './sections/GitHub';
import Timeline from './sections/Timeline';
import Achievements from './sections/Achievements';
import Contact from './sections/Contact';

function AppContent() {
  useDynamicFavicon();
  const [isCvOpen, setIsCvOpen] = useState(false);

  return (
    <div className="relative min-h-screen bg-[#f8f8f3] text-black selection:bg-[#2f5bb8] selection:text-white font-sans">
      <ScrollProgress />
      <Navbar onOpenCv={() => setIsCvOpen(true)} />
      <main className="relative w-full max-w-full">
        <Hero onOpenCv={() => setIsCvOpen(true)} />
        <Projects />
        <About />
        <Skills />
        <Timeline />
        <GitHub />
        <Achievements />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
      <CvModal isOpen={isCvOpen} onClose={() => setIsCvOpen(false)} />
    </div>
  );
}

export default function App() {
  return (
    <SmoothScroll>
      <AppContent />
    </SmoothScroll>
  );
}
