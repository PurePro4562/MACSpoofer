
import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import Download from './components/Download';
import FAQ from './components/FAQ';
import Footer from './components/Footer';
import AIAssistant from './components/AIAssistant';

const App: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-[#0a0a0a] text-gray-300 selection:bg-[#39ff14] selection:text-black">
      <Navbar scrolled={scrolled} />
      
      <main className="flex-grow">
        <section id="home">
          <Hero />
        </section>
        
        <section id="features" className="py-24 bg-[#0a0a0a]">
          <Features />
        </section>
        
        <section id="download" className="py-24 bg-[#0f0f0f]">
          <Download />
        </section>

        <section id="docs" className="py-24 bg-[#0a0a0a] border-y border-white/5">
          <div className="max-w-6xl mx-auto px-6">
            <div className="grid md:grid-cols-2 gap-12">
              <div className="bg-[#111] p-10 rounded-lg border border-white/5">
                <h3 className="text-[#39ff14] mono text-xs font-bold mb-4 tracking-[0.3em] uppercase">SYSTEM_DOCS</h3>
                <h2 className="text-2xl font-black text-white mb-6 uppercase italic">INSTALLATION_GUIDE</h2>
                <ul className="space-y-4 mono text-xs text-gray-500">
                  <li className="flex items-start">
                    <span className="text-[#39ff14] mr-2">01.</span>
                    <span>Download HWIDSpoofer.exe from the secure portal above.</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-[#39ff14] mr-2">02.</span>
                    <span>Run the binary with Administrator privileges (Elevated Access).</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-[#39ff14] mr-2">03.</span>
                    <span>Select target adapters and spoofing parameters.</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-[#39ff14] mr-2">04.</span>
                    <span>Restart network services or system if prompted.</span>
                  </li>
                </ul>
              </div>
              <div className="bg-[#111] p-10 rounded-lg border border-white/5">
                <h3 className="text-[#39ff14] mono text-xs font-bold mb-4 tracking-[0.3em] uppercase">LEGAL_PROTOCOL</h3>
                <h2 className="text-2xl font-black text-white mb-6 uppercase italic">USER_AGREEMENT</h2>
                <p className="mono text-[10px] text-gray-600 leading-relaxed uppercase tracking-tight">
                  SPOOFX IS PROVIDED "AS IS" FOR SECURITY RESEARCH AND PRIVACY PURPOSES ONLY. 
                  WE DO NOT ASSUME RESPONSIBILITY FOR MISUSE OR VIOLATION OF THIRD-PARTY TERMS. 
                  BY EXECUTING THIS SOFTWARE, YOU ACKNOWLEDGE THE KERNEL-LEVEL MODIFICATIONS 
                  REQUIRED FOR HARDWARE MASKING.
                </p>
                <div className="mt-8 pt-8 border-t border-white/5">
                  <div className="text-[10px] mono text-[#39ff14] font-bold">SHA-256 CHECKMATE: 48f...92a</div>
                </div>
              </div>
            </div>
          </div>
        </section>
        
        <section id="faq" className="py-24 bg-[#0a0a0a]">
          <FAQ />
        </section>
      </main>

      <Footer />
      
      <AIAssistant />
    </div>
  );
};

export default App;
