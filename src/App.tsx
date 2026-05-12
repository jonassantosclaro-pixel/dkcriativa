import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Instagram, MessageCircle, Scissors, Palette, ShoppingBag, MapPin, Menu, X, ArrowRight } from 'lucide-react';
import Assistant from './components/Assistant';

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const services = [
    { title: 'Sublimação em Geral', icon: <Palette className="w-5 h-5" />, size: 'md', color: 'bg-rose-50 text-brand-rose' },
    { title: 'Garrafas Personalizadas', icon: <ShoppingBag className="w-5 h-5" />, size: 'lg', color: 'bg-brand-linen text-brand-gold' },
    { title: 'Canecas Criativas', icon: <Scissors className="w-5 h-5" />, size: 'md', color: 'bg-olive-50 text-brand-olive' },
    { title: 'Brindes Corporativos', icon: <MessageCircle className="w-5 h-5" />, size: 'md', color: 'bg-brand-linen text-brand-ink' },
    { title: 'Lembrancinhas de Luxo', icon: <Palette className="w-5 h-5" />, size: 'lg', color: 'bg-rose-50 text-brand-rose' },
    { title: 'Kits Escolares', icon: <Scissors className="w-5 h-5" />, size: 'md', color: 'bg-brand-linen text-brand-gold' },
    { title: 'Kit Maternidade', icon: <ShoppingBag className="w-5 h-5" />, size: 'md', color: 'bg-brand-linen text-brand-ink' },
    { title: 'Tecidos Premium', icon: <Palette className="w-5 h-5" />, size: 'md', color: 'bg-olive-50 text-brand-olive' },
  ];

  return (
    <div className="min-h-screen selection:bg-brand-rose selection:text-white bg-brand-linen">
      {/* Background Atmosphere */}
      <div className="fixed inset-0 pointer-events-none -z-10">
        <div className="absolute top-0 left-0 w-full h-full opacity-40 bg-[radial-gradient(#d4af37_1px,transparent_1px)] [background-size:40px_40px]" />
      </div>

      {/* Editorial Navigation */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled ? 'bg-brand-linen/90 backdrop-blur-md border-b border-brand-ink/5 py-4' : 'bg-transparent py-8'
      }`}>
        <div className="container mx-auto px-6 flex justify-between items-center">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex items-center gap-4"
          >
            <div className="w-12 h-12 bg-brand-ink text-white rounded-full flex items-center justify-center font-serif text-xl font-bold shadow-2xl">
              DK
            </div>
            <span className="font-serif text-2xl font-medium tracking-tight uppercase hidden md:block">
              Ateliê <span className="italic opacity-60">DK Criativa</span>
            </span>
          </motion.div>

          <div className="hidden md:flex items-center gap-12 text-[11px] font-semibold uppercase tracking-[0.2em] text-brand-ink/60">
            {['Início', 'Serviços', 'Processo', 'Contato'].map((item) => (
              <a 
                key={item} 
                href={`#${item.toLowerCase()}`}
                className="hover:text-brand-rose transition-colors relative group"
              >
                {item}
                <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-brand-rose transition-all group-hover:w-full" />
              </a>
            ))}
            <a 
              href="https://wa.me/5524999068572"
              target="_blank"
              rel="noreferrer"
              className="px-8 py-3 bg-brand-ink text-white rounded-full font-bold shadow-lg hover:bg-brand-rose transition-all scale-95 hover:scale-100"
            >
              Orçamento
            </a>
          </div>

          <button className="md:hidden text-brand-ink" onClick={() => setIsMenuOpen(true)}>
            <Menu size={28} />
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            className="fixed inset-0 z-[60] bg-brand-ink text-brand-linen p-8 flex flex-col pt-32"
          >
            <button className="absolute top-8 right-8" onClick={() => setIsMenuOpen(false)}>
              <X size={32} />
            </button>
            <nav className="flex flex-col gap-8 text-5xl font-serif italic">
              {['Início', 'Serviços', 'Processo', 'Contato'].map((item) => (
                <a key={item} href={`#${item.toLowerCase()}`} onClick={() => setIsMenuOpen(false)}>
                  {item}
                </a>
              ))}
            </nav>
            <div className="mt-auto space-y-4">
              <p className="text-[10px] font-bold uppercase tracking-[0.4em] opacity-40">Atendimento 24/7</p>
              <a href="https://wa.me/5524999068572" className="block text-2xl font-serif">24 99906-8572</a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <main>
        {/* Editorial Hero Section */}
        <section id="início" className="pt-40 pb-20 md:pt-60 md:pb-40 relative overflow-hidden">
          <div className="container mx-auto px-6 grid md:grid-cols-12 gap-12 items-center">
            <div className="md:col-span-7 z-10">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
              >
                <h4 className="text-[11px] font-bold uppercase tracking-[0.5em] text-brand-rose mb-6">Artesanato de Luxo</h4>
                <h1 className="text-7xl md:text-[112px] font-serif leading-[0.85] tracking-tighter mb-8 bg-gradient-to-r from-brand-ink to-brand-ink/60 bg-clip-text text-transparent">
                  Criar com <br /> <span className="italic underline decoration-brand-gold/30">alma</span> é o <br /> nosso segredo.
                </h1>
                <p className="text-xl md:text-2xl text-brand-ink/60 max-w-xl font-serif italic mb-12 leading-relaxed">
                  Transformamos suas memórias mais preciosas em peças tangíveis, feitas com a delicadeza de quem ama o que faz.
                </p>
                <div className="flex flex-wrap gap-8 items-center">
                  <a 
                    href="https://wa.me/5524999068572" 
                    className="px-10 py-5 bg-brand-rose text-white rounded-full font-bold shadow-2xl hover:shadow-brand-rose/40 hover:-translate-y-1 transition-all flex items-center gap-3 active:scale-95"
                  >
                    Solicitar Peça Exclusiva <ArrowRight size={20} />
                  </a>
                  <a href="#serviços" className="group flex items-center gap-4 text-[11px] font-bold uppercase tracking-[0.3em] text-brand-ink">
                    Ver Coleção
                    <div className="w-12 h-12 border border-brand-ink/20 rounded-full flex items-center justify-center group-hover:bg-brand-ink group-hover:text-white transition-all transform group-hover:rotate-45">
                      <ArrowRight size={16} />
                    </div>
                  </a>
                </div>
              </motion.div>
            </div>
            
            <div className="md:col-span-5 relative">
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1.2, delay: 0.2 }}
                className="relative aspect-[3/4] rounded-[60px] md:rounded-full overflow-hidden border-[1px] border-brand-ink/10 shadow-[0_40px_80px_rgba(0,0,0,0.1)] p-4 bg-white/40 backdrop-blur-sm"
              >
                <img 
                  src="https://images.unsplash.com/photo-1516733725897-1aa73b87c8e8?auto=format&fit=crop&q=80&w=800" 
                  alt="Ateliê Detalhe" 
                  className="w-full h-full object-cover rounded-[50px] md:rounded-full grayscale-[20%] hover:grayscale-0 transition-all duration-700"
                  referrerPolicy="no-referrer"
                />
              </motion.div>
              {/* Vertical floating tag */}
              <div className="absolute top-1/2 -right-4 md:-right-12 vertical-text hidden sm:block">
                 <span className="text-[9px] font-bold uppercase tracking-[0.5em] text-brand-ink opacity-30">Costura Afetiva • Sublimação • Design Premium</span>
              </div>
            </div>
          </div>
        </section>

        {/* Boutique Services Grid */}
        <section id="serviços" className="py-32 bg-white">
          <div className="container mx-auto px-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-24 gap-12">
              <div className="max-w-3xl">
                <h4 className="text-[11px] font-bold uppercase tracking-[0.4em] text-brand-rose mb-6">Nossa Curadoria</h4>
                <h2 className="text-6xl md:text-8xl font-serif leading-tight">Onde a <span className="italic">técnica</span> ganha <span className="italic decoration-brand-rose/20 underline">coração</span>.</h2>
              </div>
              <div className="md:max-w-[250px] border-l border-brand-ink/10 pl-8">
                <p className="text-[10px] font-bold uppercase leading-relaxed tracking-[0.2em] text-brand-ink/50">
                  Exploramos diversas técnicas para garantir que cada produto seja uma extensão da sua personalidade.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 auto-rows-[280px]">
               {services.map((service, idx) => (
                 <motion.div
                   key={idx}
                   whileHover={{ y: -8 }}
                   className={`p-10 ${service.size === 'lg' ? 'md:col-span-2' : ''} bg-brand-linen/30 border border-brand-ink/5 rounded-[48px] flex flex-col justify-between group transition-all hover:bg-brand-linen hover:shadow-2xl hover:shadow-brand-linen/50 backdrop-blur-sm`}
                 >
                   <div className={`w-14 h-14 ${service.color} rounded-[20px] flex items-center justify-center shadow-sm group-hover:rotate-12 transition-transform`}>
                     {service.icon}
                   </div>
                   <div>
                     <span className="text-[9px] font-bold uppercase tracking-widest opacity-40 mb-2 block">Categoria 0{idx+1}</span>
                     <h3 className="text-3xl font-serif mb-4 text-brand-ink">{service.title}</h3>
                     <a 
                      href="https://wa.me/5524999068572" 
                      target="_blank"
                      rel="noreferrer"
                      className="text-[10px] font-bold uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-all flex items-center gap-2 translate-y-2 group-hover:translate-y-0"
                     >
                       Solicitar via WhatsApp <ArrowRight size={12} />
                     </a>
                   </div>
                 </motion.div>
               ))}
            </div>
          </div>
        </section>

        {/* Process & Mission - Editorial Full Width */}
        <section id="processo" className="py-40 bg-brand-ink text-brand-linen relative overflow-hidden">
          <div className="absolute top-0 right-0 w-full h-full opacity-5 pointer-events-none">
             <div className="absolute top-20 right-20 w-96 h-96 border border-white rounded-full" />
             <div className="absolute -bottom-40 -left-40 w-[600px] h-[600px] border border-white rounded-full" />
          </div>
          
          <div className="container mx-auto px-6">
            <div className="grid md:grid-cols-2 gap-32 items-center">
              <div className="relative order-2 md:order-1">
                 <motion.div 
                   whileInView={{ rotate: 0, scale: 1 }}
                   initial={{ rotate: -5, scale: 0.9 }}
                   transition={{ duration: 0.8 }}
                   className="aspect-[4/5] rounded-[60px] overflow-hidden shadow-[0_40px_100px_rgba(0,0,0,0.5)]"
                 >
                   <img 
                     src="https://images.unsplash.com/photo-1528459801416-a7e9927967f8?auto=format&fit=crop&q=80&w=800" 
                     alt="Artesanato" 
                     className="w-full h-full object-cover grayscale-[30%] hover:grayscale-0 transition-all duration-700"
                     referrerPolicy="no-referrer"
                   />
                 </motion.div>
                 <div className="absolute -top-10 -right-10 w-40 h-40 bg-brand-rose/20 rounded-full blur-[60px]" />
              </div>
              
              <div className="order-1 md:order-2">
                <h4 className="text-[11px] font-bold uppercase tracking-[0.5em] text-brand-gold mb-8">Nossa Filosofia</h4>
                <h2 className="text-6xl md:text-8xl font-serif mb-12 text-white leading-[0.9]">
                  O luxo do <br /> <span className="italic text-brand-gold">feito à mão.</span>
                </h2>
                <div className="space-y-12">
                   {[
                     { t: 'Sublimação Premium', d: 'Utilizamos tintas e papéis de alta fidelidade para garantir cores vibrantes e duradouras em qualquer superfície.' },
                     { t: 'Curadoria de Tecidos', d: 'Selecionamos apenas as melhores fibras para garantir um toque suave e uma longevidade excepcional.' },
                     { t: 'Atendimento Consultivo', d: 'Não somos apenas uma loja, somos seus parceiros na criação do presente ou brinde perfeito.' }
                   ].map((item, i) => (
                     <motion.div 
                        key={i} 
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.1 }}
                        className="group flex gap-8 items-start hover:translate-x-2 transition-transform"
                     >
                        <span className="font-serif text-4xl italic text-brand-rose/40 group-hover:text-brand-rose transition-colors">0{i+1}</span>
                        <div>
                          <h4 className="text-2xl font-serif text-white mb-3">{item.t}</h4>
                          <p className="text-brand-linen/40 leading-loose font-light text-sm max-w-md">{item.d}</p>
                        </div>
                     </motion.div>
                   ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Global Connection Section */}
        <section id="contato" className="py-40 bg-white overflow-hidden">
          <div className="container mx-auto px-6">
            <div className="bg-brand-linen rounded-[80px] p-16 md:p-32 text-center relative overflow-hidden border border-brand-ink/5">
              <div className="absolute inset-0 opacity-10 pointer-events-none bg-[radial-gradient(circle_at_center,_var(--color-brand-ink)_1px,_transparent_1px)] [background-size:20px_20px]" />
              
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
              >
                <h2 className="text-6xl md:text-[100px] font-serif leading-[0.9] text-brand-ink mb-12">
                  Pronto para <br /> <span className="italic decoration-brand-rose/20 underline">transformar</span> <br /> sua ideia?
                </h2>
                <p className="text-lg md:text-xl text-brand-ink/50 max-w-2xl mx-auto mb-16 leading-relaxed">
                  Seja para um presente único ou uma coleção corporativa, estamos aqui para dar vida ao seu projeto com a maestria que ele merece.
                </p>
                
                <div className="flex flex-col md:flex-row justify-center gap-8 items-center">
                  <a 
                    href="https://wa.me/5524999068572" 
                    target="_blank"
                    rel="noreferrer"
                    className="group px-12 py-6 bg-brand-ink text-brand-linen rounded-full font-bold text-lg flex items-center justify-center gap-4 hover:scale-105 transition-all shadow-2xl"
                  >
                    <MessageCircle size={24} /> Conversar no WhatsApp
                  </a>
                  <a 
                    href="https://www.instagram.com/atelie_dkcriativa" 
                    target="_blank"
                    rel="noreferrer"
                    className="group flex items-center gap-4 text-[11px] font-bold uppercase tracking-[0.4em] text-brand-ink"
                  >
                    <Instagram size={20} /> @atelie_dkcriativa
                  </a>
                </div>
              </motion.div>
              
              <div className="mt-32 pt-16 border-t border-brand-ink/10 flex flex-wrap justify-center gap-12 md:gap-24 text-left">
                <div className="space-y-2">
                  <h4 className="text-[10px] font-bold uppercase tracking-widest text-brand-ink/40">Sede Criativa</h4>
                  <p className="font-serif text-xl">Angra dos Reis, RJ</p>
                </div>
                <div className="space-y-2">
                  <h4 className="text-[10px] font-bold uppercase tracking-widest text-brand-ink/40">Agenda Industrial</h4>
                  <p className="font-serif text-xl">Seg - Sex: 09h — 18h</p>
                </div>
                <div className="space-y-2">
                  <h4 className="text-[10px] font-bold uppercase tracking-widest text-brand-ink/40">E-mail Direto</h4>
                  <p className="font-serif text-xl">contato@dkcriativa.com.br</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="py-12 border-t border-brand-ink/5 bg-white">
        <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-4">
             <div className="w-8 h-8 bg-brand-ink text-white rounded-full flex items-center justify-center font-serif text-xs">DK</div>
             <span className="text-[10px] font-bold uppercase tracking-[0.3em]">Ateliê DK Criativa</span>
          </div>
          <p className="text-brand-ink/30 text-[10px] font-medium uppercase tracking-widest">
            © {new Date().getFullYear()} — Feito com alma em Angra dos Reis.
          </p>
          <div className="flex gap-6 text-[10px] font-bold uppercase tracking-widest opacity-30">
            <span className="hover:opacity-100 transition-opacity cursor-pointer">Privacidade</span>
            <span className="hover:opacity-100 transition-opacity cursor-pointer">Termos</span>
          </div>
        </div>
      </footer>

      {/* Boutique Assistant */}
      <Assistant />

      <style>{`
        .vertical-text {
          writing-mode: vertical-rl;
          transform: rotate(180deg);
        }
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        section {
          animation: fadeUp 1s ease-out forwards;
        }
      `}</style>
    </div>
  );
}
