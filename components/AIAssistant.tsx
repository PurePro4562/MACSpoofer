
import React, { useState, useRef, useEffect } from 'react';
import { geminiService } from '../services/geminiService';

const AIAssistant: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<{ role: 'user' | 'model', parts: { text: string }[] }[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const handleSend = async () => {
    if (!inputValue.trim()) return;

    const userMessage = inputValue;
    setInputValue('');
    setMessages(prev => [...prev, { role: 'user', parts: [{ text: userMessage }] }]);
    setIsTyping(true);

    const response = await geminiService.chat(userMessage, messages);
    
    setIsTyping(false);
    setMessages(prev => [...prev, { role: 'model', parts: [{ text: response }] }]);
  };

  return (
    <div className="fixed bottom-8 right-8 z-[100] flex flex-col items-end">
      {/* Chat Window */}
      {isOpen && (
        <div className="mb-6 w-80 md:w-96 h-[500px] bg-[#0a0a0a] rounded-lg shadow-[0_0_50px_rgba(0,0,0,0.8)] border border-[#39ff14]/30 overflow-hidden flex flex-col animate-scale-up">
          <div className="p-5 bg-[#121212] border-b border-[#39ff14]/20 flex justify-between items-center">
            <div className="flex items-center space-x-3">
              <div className="w-2.5 h-2.5 bg-[#39ff14] rounded-full animate-pulse shadow-[0_0_10px_#39ff14]"></div>
              <span className="font-black mono text-[10px] text-[#39ff14] tracking-widest uppercase">REBEL_ASSIST.v3</span>
            </div>
            <button onClick={() => setIsOpen(false)} className="text-gray-500 hover:text-white transition-colors">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
            </button>
          </div>
          
          <div ref={scrollRef} className="flex-grow p-6 overflow-y-auto bg-black/40 space-y-6">
            {messages.length === 0 && (
              <div className="text-center py-12 px-6">
                <p className="text-[#39ff14]/40 text-[10px] mono uppercase tracking-widest font-bold leading-relaxed">System ready. Rebel Edition support initialized. Ask about MAC spoofing or Volume Serials.</p>
              </div>
            )}
            
            {messages.map((msg, i) => (
              <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[85%] px-5 py-3 rounded-md text-xs mono ${
                  msg.role === 'user' 
                  ? 'bg-[#39ff14]/10 text-[#39ff14] border border-[#39ff14]/20' 
                  : 'bg-white/5 text-gray-300 border border-white/10'
                }`}>
                  <div className="mb-1 text-[8px] font-black opacity-40 uppercase tracking-widest">
                    {msg.role === 'user' ? 'GUEST_REBEL' : 'REBEL_NODE_v3'}
                  </div>
                  {msg.parts[0].text}
                </div>
              </div>
            ))}
            
            {isTyping && (
              <div className="flex justify-start">
                <div className="bg-white/5 text-[#39ff14] border border-white/5 px-4 py-3 rounded-md text-[10px] flex space-x-1 mono">
                  <span className="animate-pulse">PARSING_PROTOCOL...</span>
                </div>
              </div>
            )}
          </div>
          
          <div className="p-5 border-t border-white/5 bg-[#121212] flex items-center space-x-3">
            <input 
              type="text" 
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSend()}
              placeholder="ENTER_QUERY..."
              className="flex-grow bg-black/60 border border-white/5 rounded px-4 py-2.5 text-xs mono text-[#39ff14] focus:border-[#39ff14]/50 outline-none placeholder:text-gray-800"
            />
            <button 
              onClick={handleSend}
              className="p-2.5 bg-[#39ff14] text-black rounded hover:bg-[#32e012] transition-colors shadow-[0_0_15px_rgba(57,255,20,0.3)]"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 12h14M12 5l7 7-7 7" /></svg>
            </button>
          </div>
        </div>
      )}

      {/* Toggle Button */}
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-16 h-16 bg-[#39ff14] rounded-full flex items-center justify-center text-black shadow-[0_0_30px_rgba(57,255,20,0.4)] hover:scale-110 active:scale-95 transition-all"
      >
        {isOpen ? (
          <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M6 18L18 6M6 6l12 12" /></svg>
        ) : (
          <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 11c0 3.517-1.009 6.799-2.753 9.571m-3.44-2.04l.054-.09A10.003 10.003 0 0012 3m0 18a10.003 10.003 0 01-8.184-4.272m6.463-3.53l.398-.286A5.007 5.007 0 0112 7c2.761 0 5 2.239 5 5 0 1.25-.458 2.393-1.213 3.268M12 11a10.003 10.003 0 01-2.753 9.571m-3.44-2.04L10 12" /></svg>
        )}
      </button>
      
      <style>{`
        @keyframes scale-up {
          from { opacity: 0; transform: scale(0.95) translateY(10px); }
          to { opacity: 1; transform: scale(1) translateY(0); }
        }
        .animate-scale-up {
          animation: scale-up 0.2s cubic-bezier(0.16, 1, 0.3, 1);
        }
      `}</style>
    </div>
  );
};

export default AIAssistant;
