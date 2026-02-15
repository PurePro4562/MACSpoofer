
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-[#0a0a0a] border-t border-white/5 py-16">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-10">
          <div className="flex items-center space-x-3">
            <div className="w-7 h-7 bg-[#39ff14] rounded flex items-center justify-center text-black font-black text-sm italic">
              S
            </div>
            <span className="font-black text-white uppercase tracking-tighter mono">SPOOFX</span>
          </div>
          
          <div className="flex space-x-12 text-[10px] mono text-gray-500 font-bold uppercase tracking-widest">
            <a href="#" className="hover:text-[#39ff14] transition-colors">PRIVACY_PROTOCOL</a>
            <a href="#" className="hover:text-[#39ff14] transition-colors">TERMS_OF_ACCESS</a>
            <a href="#" className="hover:text-[#39ff14] transition-colors">ENCRYPTED_COMMS</a>
          </div>
          
          <div className="text-[10px] mono text-gray-600 uppercase tracking-widest font-bold">
            [v4.2] © {new Date().getFullYear()} SPOOFX_SYSTEMS_INTL
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
