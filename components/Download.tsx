
import React from 'react';

const Download: React.FC = () => {
  const windowsDownloadUrl = "https://raw.githubusercontent.com/PurePro4562/asdf/refs/heads/main/HWIDSpoofer.exe";

  const downloads = [
    {
      os: "WINDOWS",
      version: "v4.2.0_STABLE",
      arch: "X64_ARM64",
      size: "1.8_MB",
      color: "border-[#39ff14]",
      textColor: "text-[#39ff14]",
      url: windowsDownloadUrl
    },
    {
      os: "MACOS",
      version: "v4.1.8_STABLE",
      arch: "INTEL_SILICON",
      size: "8.1_MB",
      color: "border-white/10",
      textColor: "text-white",
      url: "#"
    },
    {
      os: "LINUX",
      version: "v4.1.5_DEB",
      arch: "X86_X64",
      size: "15.2_MB",
      color: "border-white/10",
      textColor: "text-white",
      url: "#"
    }
  ];

  return (
    <div className="max-w-6xl mx-auto px-6">
      <div className="bg-[#0c0c0c] rounded-2xl p-12 md:p-20 border border-[#39ff14]/20 relative overflow-hidden shadow-[0_0_100px_rgba(57,255,20,0.05)]">
        <div className="flex flex-col lg:flex-row items-center gap-16 relative z-10">
          <div className="lg:w-1/2">
            <h2 className="text-5xl font-black text-white mb-8 leading-none uppercase italic tracking-tighter">ACQUIRE_TARGET</h2>
            <p className="text-lg text-gray-400 mb-10 mono uppercase tracking-tight leading-relaxed">
              CHOOSE YOUR PLATFORM. SPOOFX OPERATES AT RING-0 (KERNEL LEVEL) TO ENSURE 100% ANONYMITY. 
              NO TELEMETRY. NO DATA EXTRUSION. PURE PRIVACY.
            </p>
            
            <div className="flex items-center space-x-4 p-6 bg-black/50 border border-[#39ff14]/10 rounded-lg mono">
              <div className="w-3 h-3 bg-[#39ff14] rounded-full animate-ping"></div>
              <p className="text-[10px] text-[#39ff14] font-bold tracking-widest uppercase">ENCRYPTION_CHANNEL: ESTABLISHED (AES-256)</p>
            </div>
          </div>
          
          <div className="lg:w-1/2 w-full grid gap-6">
            {downloads.map((dl, i) => (
              <a 
                key={i} 
                href={dl.url}
                className={`group flex items-center justify-between p-8 rounded-lg border bg-black/40 hover:bg-[#1a1a1a] transition-all cursor-pointer ${dl.os === 'WINDOWS' ? 'border-[#39ff14]/40 shadow-[0_0_20px_rgba(57,255,20,0.1)]' : 'border-white/5 opacity-60 grayscale hover:grayscale-0 hover:opacity-100'}`}
              >
                <div className="flex items-center space-x-6">
                  <div className={`w-12 h-12 flex items-center justify-center ${dl.textColor}`}>
                    {dl.os === 'WINDOWS' && <svg className="w-8 h-8" viewBox="0 0 24 24" fill="currentColor"><path d="M0 3.449L9.75 2.1V11.7H0V3.449zm0 9.15h9.75v9.6L0 20.851V12.599zm10.5-10.59l13.5-1.91v11.601H10.5V1.91zm13.5 11.49l-.001 11.599-13.499-1.91V12.601L24 13.4z"/></svg>}
                    {dl.os === 'MACOS' && <svg className="w-8 h-8" viewBox="0 0 24 24" fill="currentColor"><path d="M17.05 20.28c-.96.95-2.26 1.72-3.71 1.72-1.47 0-2.2-.82-3.84-.82s-2.5.82-3.84.82c-1.44 0-2.73-.77-3.71-1.72-1.99-1.92-3.11-5.32-3.11-8.15 0-4.3 2.62-6.57 5.17-6.57 1.41 0 2.27.81 3.51.81 1.25 0 1.94-.81 3.51-.81 2.37 0 4.81 2.01 5.17 5.75-.07.03-3.05 1.16-3.05 4.5 0 3.39 2.84 4.54 2.9 4.47zM12.03 5.43c0-2.34 1.92-4.24 4.28-4.24.03.52-.16 1.05-.56 1.57-1.02 1.34-2.59 2.18-4.28 2.67.56-1.57.56-1.57.56-1.57z"/></svg>}
                    {dl.os === 'LINUX' && <svg className="w-8 h-8" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.477 2 2 6.477 2 12c0 5.523 4.477 10 10 10s10-4.477 10-10c0-5.523-4.477-10-10-10zM7 13a1 1 0 110-2 1 1 0 010 2zm5 5c-3.314 0-6-1.343-6-3s2.686-3 6-3 6 1.343 6 3-2.686 3-6 3zm5-5a1 1 0 110-2 1 1 0 010 2z"/></svg>}
                  </div>
                  <div>
                    <p className="font-black text-white text-xl mono">{dl.os}</p>
                    <p className="text-[10px] text-gray-500 mono mt-1">{dl.version} | {dl.arch} | {dl.size}</p>
                  </div>
                </div>
                <div className={`px-6 py-3 rounded-sm text-[10px] font-black uppercase tracking-widest transition-all mono ${dl.os === 'WINDOWS' ? 'bg-[#39ff14] text-black shadow-[0_0_15px_rgba(57,255,20,0.4)]' : 'bg-white/5 text-gray-400 group-hover:bg-[#39ff14] group-hover:text-black group-hover:shadow-[0_0_15px_rgba(57,255,20,0.4)]'}`}>
                  DOWNLOAD
                </div>
              </a>
            ))}
          </div>
        </div>
        
        {/* Glowing Decoration */}
        <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-[#39ff14]/5 rounded-full blur-[120px] z-0"></div>
        <div className="absolute top-10 right-10 w-2 h-20 bg-[#39ff14]/20 blur-xl"></div>
      </div>
    </div>
  );
};

export default Download;
