
import React from 'react';

interface NavbarProps {
  scrolled: boolean;
}

const Navbar: React.FC<NavbarProps> = ({ scrolled }) => {
  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-[#0a0a0a]/80 backdrop-blur-md border-b border-white/5' : 'bg-transparent'}`}>
      <div className="max-w-6xl mx-auto px-6 h-20 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <div className="w-9 h-9 bg-[#39ff14] rounded-lg flex items-center justify-center text-black font-black text-xl italic shadow-[0_0_15px_rgba(57,255,20,0.5)]">
            S
          </div>
          <span className="text-xl font-bold tracking-tighter text-white mono">SPOOFX</span>
        </div>
        
        <div className="hidden md:flex items-center space-x-10">
          <a href="#features" className="text-sm font-medium text-gray-400 hover:text-[#39ff14] transition-colors mono tracking-widest">FEATURES</a>
          <a href="#download" className="text-sm font-medium text-gray-400 hover:text-[#39ff14] transition-colors mono tracking-widest">DOWNLOAD</a>
          <a href="#faq" className="text-sm font-medium text-gray-400 hover:text-[#39ff14] transition-colors mono tracking-widest">SUPPORT</a>
        </div>
        
        <div className="flex items-center">
          <a href="#download" className="bg-transparent border border-[#39ff14] text-[#39ff14] hover:bg-[#39ff14] hover:text-black px-6 py-2 rounded-md text-xs font-bold transition-all transform mono tracking-widest">
            INITIALIZE
          </a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
