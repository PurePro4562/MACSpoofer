
import React, { useState } from 'react';

const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      q: "0x01: WHAT_IS_MAC_SPOOFING?",
      a: "A network interface controller's Media Access Control (MAC) address is its hardcoded identifier. Spoofing replaces this ID with a randomized or specific string at the driver level, ensuring network infrastructure sees a completely new device."
    },
    {
      q: "0x02: IS_THIS_PERMANENT?",
      a: "SpoofX supports TEMPORARY (session-based) and PERSISTENT (registry-modified) spoofing. Persistent spoofing ensures that your custom IDs are re-applied automatically by the OS on every boot sequence."
    },
    {
      q: "0x03: DOES_IT_Bypass_Anti_Cheat?",
      a: "Our STEALTH_DRIVER module operates at Ring-0 to hide original hardware IDs. While designed for privacy, it is often effective at masking identifiers used by most analysis and tracking software."
    },
    {
      q: "0x04: HARDWARE_COMPATIBILITY?",
      a: "SpoofX is compatible with all modern Intel/AMD platforms, supporting NVMe SSDs, SATA drives, and 802.11 Wi-Fi / Gigabit Ethernet NICs."
    },
    {
      q: "0x05: IS_THE_EXE_SAFE?",
      a: "Our binaries are scanned against 60+ antivirus engines. Due to the nature of kernel-level drivers, some heuristic engines may trigger 'False Positives'. This is normal for hardware manipulation tools."
    }
  ];

  return (
    <div className="max-w-4xl mx-auto px-6">
      <h2 className="text-4xl font-black text-center text-white mb-16 uppercase tracking-tight italic">DECRYPT_INFO</h2>
      <div className="space-y-4">
        {faqs.map((faq, i) => (
          <div key={i} className={`border rounded-lg overflow-hidden bg-black/40 transition-all ${openIndex === i ? 'border-[#39ff14]/40 shadow-[0_0_20px_rgba(57,255,20,0.05)]' : 'border-white/5'}`}>
            <button 
              onClick={() => setOpenIndex(openIndex === i ? null : i)}
              className="w-full flex items-center justify-between p-8 text-left"
            >
              <span className={`font-bold mono uppercase tracking-wider text-sm ${openIndex === i ? 'text-[#39ff14]' : 'text-gray-300'}`}>{faq.q}</span>
              <svg 
                className={`w-5 h-5 transition-transform duration-300 ${openIndex === i ? 'rotate-180 text-[#39ff14]' : 'text-gray-600'}`} 
                fill="none" stroke="currentColor" viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>
            <div className={`transition-all duration-300 ease-in-out ${openIndex === i ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'} overflow-hidden`}>
              <div className="p-8 pt-0 text-gray-500 font-medium text-sm leading-relaxed border-t border-white/5">
                {faq.a}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FAQ;
