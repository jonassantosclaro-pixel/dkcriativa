import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageCircle, X, Instagram, Phone, ArrowRight } from 'lucide-react';
import { ai, assistantSystemInstruction } from '../lib/gemini';

export default function Assistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<{ role: 'user' | 'assistant'; content: string }[]>([
    { role: 'assistant', content: 'Bem-vinda ao Ateliê DK Criativa. Como posso auxiliar na criação do seu projeto exclusivo hoje? 🧵' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || !ai) return;

    const userMessage = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: userMessage }]);
    setIsLoading(true);

    try {
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: [...messages, { role: 'user', content: userMessage }].map(m => ({
          role: m.role === 'user' ? 'user' : 'model',
          parts: [{ text: m.content }]
        })),
        config: {
          systemInstruction: assistantSystemInstruction
        }
      });

      const text = response.text || 'Houve um pequeno contratempo. Por favor, tente falar diretamente conosco no WhatsApp!';
      setMessages(prev => [...prev, { role: 'assistant', content: text }]);
    } catch (error) {
      console.error(error);
      setMessages(prev => [...prev, { 
        role: 'assistant', 
        content: 'Houve um pequeno contratempo. Por favor, tente falar diretamente conosco no WhatsApp! 🧵' 
      }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      {/* Floating Boutique Button */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(true)}
        className="fixed bottom-8 right-8 z-50 w-20 h-20 bg-brand-ink text-white rounded-full shadow-[0_20px_60px_rgba(0,0,0,0.4)] flex items-center justify-center border-2 border-white/20"
      >
        <div className="relative w-full h-full p-1">
          <img 
            src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=120&h=120" 
            alt="Concierge"
            className="w-full h-full object-cover rounded-full grayscale-[40%]"
            referrerPolicy="no-referrer"
          />
          <div className="absolute bottom-1 right-1 w-5 h-5 bg-green-500 border-4 border-brand-ink rounded-full" />
        </div>
      </motion.button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 30 }}
            className="fixed bottom-32 right-8 z-50 w-full max-w-[420px] bg-white/70 backdrop-blur-[40px] rounded-[50px] shadow-[0_60px_120px_rgba(0,0,0,0.15)] border border-white/50 overflow-hidden flex flex-col h-[700px]"
          >
            {/* Editorial Concierge Header */}
            <div className="p-12 pb-8 text-center border-b border-brand-ink/5 relative bg-gradient-to-b from-white/40 to-transparent">
              <div className="w-28 h-28 bg-white/50 rounded-full mx-auto mb-6 border-[1px] border-white shadow-xl p-1 flex items-center justify-center overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=140&h=140" 
                  alt="Concierge"
                  className="w-full h-full object-cover rounded-full grayscale-[20%]"
                  referrerPolicy="no-referrer"
                />
              </div>
              <h2 className="text-3xl font-serif text-brand-ink mb-1">DK Concierge</h2>
              <p className="text-[9px] font-bold uppercase tracking-[0.6em] text-brand-rose">Atendimento Exclusivo</p>
              <button 
                onClick={() => setIsOpen(false)} 
                className="absolute top-8 right-8 p-3 text-brand-ink/20 hover:text-brand-rose transition-all hover:rotate-90"
              >
                <X size={24} />
              </button>
            </div>

            {/* Messaging Scape */}
            <div className="flex-1 overflow-y-auto p-10 space-y-8 bg-transparent custom-scrollbar scroll-smooth">
              {messages.map((m, i) => (
                <motion.div 
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  key={i} 
                  className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div className={`max-w-[88%] p-6 rounded-[32px] text-sm leading-relaxed shadow-sm ${
                    m.role === 'user' 
                      ? 'bg-brand-ink text-brand-linen rounded-tr-none shadow-brand-ink/10' 
                      : 'bg-white/90 text-brand-ink rounded-tl-none border border-brand-ink/5 font-serif italic text-lg'
                  }`}>
                    {m.content}
                  </div>
                </motion.div>
              ))}
              {isLoading && (
                <div className="flex justify-start">
                  <div className="bg-white/40 p-4 rounded-3xl italic text-brand-ink/20 text-[9px] uppercase tracking-[0.4em] animate-pulse">
                    Traduzindo sua ideia...
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Premium Concierge Inputs */}
            <div className="p-10 pt-0 flex flex-col gap-5">
              <div className="flex gap-4 p-2 bg-white/40 rounded-[30px] border border-brand-ink/5 backdrop-blur-md">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                  placeholder="Inicie sua conversa..."
                  className="flex-1 bg-transparent px-6 py-4 text-sm focus:outline-none font-serif italic text-lg text-brand-ink"
                />
                <button 
                  onClick={handleSend}
                  disabled={!input.trim() || isLoading}
                  className="w-14 h-14 bg-brand-ink text-brand-linen rounded-full flex items-center justify-center hover:bg-brand-rose transition-all active:scale-90 disabled:opacity-30"
                >
                  <ArrowRight size={22} />
                </button>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <a 
                  href="https://wa.me/5524999068572" 
                  target="_blank" 
                  rel="noreferrer"
                  className="group py-5 bg-[#25D366] text-white rounded-[24px] font-bold flex items-center justify-center gap-3 hover:opacity-90 transition-all text-[10px] uppercase tracking-[0.2em] shadow-lg shadow-green-500/20"
                >
                  <Phone size={18} /> WhatsApp
                </a>
                <a 
                  href="https://www.instagram.com/atelie_dkcriativa" 
                  target="_blank" 
                  rel="noreferrer"
                  className="py-5 bg-gradient-to-r from-brand-rose to-brand-gold text-white rounded-[24px] font-bold flex items-center justify-center gap-3 hover:opacity-90 transition-all text-[10px] uppercase tracking-[0.2em] shadow-lg shadow-brand-rose/20"
                >
                  <Instagram size={18} /> Instagram
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 5px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: rgba(26, 26, 26, 0.05);
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: rgba(26, 26, 26, 0.15);
        }
      `}</style>
    </>
  );
}
