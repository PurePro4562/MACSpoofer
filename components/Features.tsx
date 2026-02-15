
import React from 'react';

const Features: React.FC = () => {
  const features = [
    {
      title: "TEMP_MAC_SPOOF",
      description: "Quick-swap network identifier. Lasts until the next reboot. Perfect for session-based privacy and testing.",
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      )
    },
    {
      title: "REGISTRY_PERMA",
      description: "Permanent MAC spoofing that persists across system reboots by modifying deep OS registry parameters.",
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
      )
    },
    {
      title: "VOLUME_SERIAL_MASK",
      description: "Instantly change the visible serial IDs of your storage drives. Blocks hardware fingerprinting by partition ID.",
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4" />
        </svg>
      )
    },
    {
      title: "PERMA_HWID_ENGINE",
      description: "Our Option 4: A comprehensive sequence that masks MAC, Disk Volume, and Registry identities in one automated process.",
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      )
    },
    {
      title: "IDENTITY_RESTORE",
      description: "Safely revert your MAC address to its original factory state using the Restore module (Option 5).",
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
        </svg>
      )
    },
    {
      title: "STEALTH_EXECUTION",
      description: "Operates outside standard application memory to remain undetected by invasive system scanners and monitors.",
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
        </svg>
      )
    }
  ];

  return (
    <div className="max-w-6xl mx-auto px-6">
      <div className="text-center mb-20">
        <h2 className="text-4xl md:text-5xl font-black text-white mb-6 uppercase tracking-tight">V3.0_CAPABILITIES</h2>
        <div className="w-24 h-1 bg-[#39ff14] mx-auto mb-6"></div>
        <p className="text-sm text-gray-500 max-w-xl mx-auto mono uppercase tracking-widest font-bold">
          MAIN_MENU_OPERATIONS: DECODED. MODULES_READY.
        </p>
      </div>
      
      <div className="grid md:grid-cols-3 gap-8">
        {features.map((feature, idx) => (
          <div key={idx} className="bg-[#0c0c0c] p-10 rounded-lg neon-border transition-all duration-300 group hover:bg-[#121212]">
            <div className="text-[#39ff14] mb-8 group-hover:neon-glow transition-all">
              {feature.icon}
            </div>
            <h3 className="text-lg font-bold text-white mb-4 mono uppercase tracking-wider">{feature.title}</h3>
            <p className="text-gray-500 text-sm leading-relaxed font-medium">
              {feature.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Features;
