
import React from 'react';

const Hero: React.FC = () => {
  const downloadUrl = "https://raw.githubusercontent.com/PurePro4562/asdf/refs/heads/main/HWIDSpoofer.exe";

  return (
    <div className="relative pt-40 pb-32 overflow-hidden bg-[#0a0a0a]">
      {/* Matrix-like background effect */}
      <div className="absolute inset-0 opacity-[0.05] pointer-events-none select-none overflow-hidden mono text-[10px] leading-none text-[#39ff14]">
        {Array.from({ length: 40 }).map((_, i) => (
          <div key={i} className="whitespace-nowrap flex space-x-4 animate-marquee" style={{ animationDelay: `${i * 0.15}s` }}>
            {Array.from({ length: 8 }).map((_, j) => (
              <span key={j}>{Math.random().toString(36).substring(2, 15).toUpperCase()}</span>
            ))}
          </div>
        ))}
      </div>

      <div className="max-w-6xl mx-auto px-6 text-center relative z-10">
        <div className="inline-block mb-8 px-4 py-1 rounded border border-[#39ff14]/30 bg-[#39ff14]/5 text-[#39ff14] text-[10px] font-bold uppercase tracking-[0.3em] mono animate-pulse">
          REBEL EDITION v3.0 // BUILD: STABLE_RELEASE
        </div>
        <h1 className="text-6xl md:text-8xl font-black text-white mb-8 leading-none tracking-tighter uppercase">
          REBEL <span className="text-[#39ff14] neon-glow">EDITION</span>
        </h1>
        <p className="max-w-2xl mx-auto text-lg text-gray-500 mb-14 font-medium mono leading-relaxed uppercase tracking-tighter">
          ADVANCED HWID SPOOFER V3.0. 
          PERMANENT REGISTRY MODS & DISK VOLUME MASKING.
        </p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center space-y-6 sm:space-y-0 sm:space-x-8">
          <a 
            href={downloadUrl} 
            className="w-full sm:w-auto px-12 py-5 bg-[#39ff14] text-black rounded-sm font-black text-sm uppercase tracking-widest hover:bg-white transition-all shadow-[0_0_40px_rgba(57,255,20,0.4)] mono"
          >
            LAUNCH_REBEL_v3.exe
          </a>
          <a href="#features" className="w-full sm:w-auto px-10 py-5 bg-transparent text-[#39ff14] border border-[#39ff14]/40 rounded-sm font-black text-sm uppercase tracking-widest hover:border-[#39ff14] hover:bg-[#39ff14]/5 transition-all mono">
            SYSTEM_SPECS
          </a>
        </div>
        
        {/* EXACT APP UI REPLICATION */}
        <div className="mt-24 relative mx-auto max-w-2xl border border-[#39ff14]/30 rounded-lg p-0.5 bg-[#0a0a0a] shadow-[0_0_60px_rgba(57,255,20,0.15)]">
            <div className="bg-[#000] rounded-md overflow-hidden border border-white/5">
                <div className="flex items-center justify-between px-4 py-2 border-b border-white/10 bg-[#111]">
                    <div className="flex space-x-1.5">
                        <div className="w-3 h-3 rounded-full bg-red-500/10 border border-red-500/40"></div>
                        <div className="w-3 h-3 rounded-full bg-yellow-500/10 border border-yellow-500/40"></div>
                        <div className="w-3 h-3 rounded-full bg-[#39ff14]/10 border border-[#39ff14]/40"></div>
                    </div>
                    <div className="text-[10px] mono text-gray-500 tracking-wider font-bold">HWID SPOOFER v3.0 - REBEL EDITION</div>
                    <div className="flex space-x-2 text-gray-700 font-mono text-xs">
                        <span>_</span>
                        <span>□</span>
                        <span>×</span>
                    </div>
                </div>
                <div className="p-8 text-left mono text-sm leading-6 select-none bg-black">
                    <div className="text-[#39ff14]">========================================</div>
                    <div className="text-[#39ff14] ml-2">ADVANCED HWID SPOOFER - MAIN MENU</div>
                    <div className="text-[#39ff14]">========================================</div>
                    <div className="mt-4 space-y-1">
                        <div className="text-[#39ff14]">1. Spoof MAC Address (temporary)</div>
                        <div className="text-[#39ff14]">2. Spoof MAC Address (permanent via registry)</div>
                        <div className="text-[#39ff14]">3. Spoof Disk Volume Serial</div>
                        <div className="text-[#39ff14]">4. PERMA SPOOFER (MAC + Volume + Registry)</div>
                        <div className="text-[#39ff14]">5. Restore Original Values (MAC only)</div>
                        <div className="text-[#39ff14]">0. Exit</div>
                    </div>
                    <div className="mt-4 text-[#39ff14] flex items-center">
                        Choice: <span className="ml-2 w-3 h-5 bg-[#39ff14]/80 animate-pulse"></span>
                    </div>
                </div>
            </div>
            
            {/* Edge Accents */}
            <div className="absolute -top-3 -right-3 text-[#39ff14] opacity-40 font-black mono text-xl">+</div>
            <div className="absolute -bottom-3 -left-3 text-[#39ff14] opacity-40 font-black mono text-xl">+</div>
        </div>
      </div>

      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          animation: marquee 30s linear infinite;
        }
      `}</style>
    </div>
  );
};

export default Hero;
