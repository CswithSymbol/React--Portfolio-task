import { Github, Linkedin, Twitter, ArrowUp } from 'lucide-react';
import { motion } from 'motion/react';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="py-24 px-10 border-t border-white/5 relative z-10">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center gap-16">
          <div>
            <div className="text-2xl font-bold tracking-tighter mb-6">
              PRATIK<span className="text-brand">.</span>JANA
            </div>
            <p className="text-white/30 text-sm max-w-[280px] leading-relaxed">
              Architecture for the digital web. Crafted with precision and artistic direction.
            </p>
          </div>
          
          <div className="flex items-center gap-6">
            <a href="#" className="p-4 glass rounded-full hover:border-brand transition-colors text-white/40 hover:text-white">
              <Github size={18} />
            </a>
            <a href="#" className="p-4 glass rounded-full hover:border-brand transition-colors text-white/40 hover:text-white">
              <Linkedin size={18} />
            </a>
            <button 
              onClick={scrollToTop}
              className="p-5 bg-white text-black rounded-full hover:bg-brand hover:text-white transition-all shadow-xl shadow-brand/10 group"
            >
              <ArrowUp size={20} className="group-hover:-translate-y-1 transition-transform" />
            </button>
          </div>
        </div>
        
        <div className="mt-24 pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-4">
            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            <p className="text-[10px] uppercase tracking-[0.2em] font-bold text-white/20">
              System Active • {new Date().getFullYear()} Archive
            </p>
          </div>
          <div className="flex items-center gap-8 text-[10px] uppercase tracking-[0.2em] font-bold text-white/20">
            <a href="#" className="hover:text-white transition-colors">Digital Identity</a>
            <a href="#" className="hover:text-white transition-colors">Usage Rules</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
