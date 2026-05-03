import { motion } from 'motion/react';
import { ArrowRight, ChevronDown } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative min-h-[90vh] flex items-center pt-20">
      <div className="max-w-7xl mx-auto px-10 w-full">
        <div className="grid grid-cols-12 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="col-span-12 lg:col-span-8"
          >
            <div className="mb-8 flex items-center gap-3">
              <span className="w-10 h-[1px] bg-brand"></span>
              <span className="text-[10px] uppercase tracking-[0.4em] text-brand font-bold">CS Student & Software Engineer</span>
            </div>
            
            <h1 className="text-[clamp(3.5rem,10vw,8rem)] font-light leading-[0.9] tracking-tighter mb-10">
              PRATIK <br/>
              <span className="italic font-serif font-light text-white/90">JANA.</span>
            </h1>

            <p className="max-w-md text-lg text-white/50 leading-relaxed mb-12">
              Software Engineer and CS Student. Building robust, scalable systems 
              with a focus on backend architecture and algorithmic efficiency.
            </p>

            <div className="flex flex-wrap gap-6">
              <motion.a
                href="#projects"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="px-10 py-5 bg-white text-black font-bold uppercase text-[10px] tracking-[0.2em] rounded-full hover:bg-brand hover:text-white transition-all shadow-xl shadow-white/5"
              >
                View Works
              </motion.a>
              <motion.a
                href="#contact"
                whileHover={{ backgroundColor: "rgba(255,255,255,0.05)" }}
                className="px-10 py-5 border border-white/20 text-white font-bold uppercase text-[10px] tracking-[0.2em] rounded-full transition-all"
              >
                Get in Touch
              </motion.a>
            </div>
          </motion.div>

          <div className="hidden lg:flex col-span-4 justify-center relative">
            {/* The Glass Card Graphic */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, duration: 1 }}
              className="w-full aspect-[3/4] glass rounded-[40px] p-10 flex flex-col justify-between shadow-2xl relative z-10"
            >
              <div className="flex justify-between items-start">
                <div className="w-14 h-14 bg-gradient-to-br from-brand to-orange-400 rounded-2xl flex items-center justify-center shadow-lg shadow-brand/20">
                  <ArrowRight className="text-white -rotate-45" size={28} />
                </div>
                <span className="text-[8px] uppercase tracking-[0.3em] text-white/30 px-3 py-1.5 border border-white/10 rounded-full">EST. 2019</span>
              </div>
              
              <div>
                <h3 className="text-4xl font-light mb-4 tracking-tighter">Pratik <br/>Jana</h3>
                <p className="text-white/40 text-xs leading-relaxed mb-8">
                  Pure technical execution meets artistic direction in every product I launch.
                </p>
                <div className="h-[1px] w-full bg-white/5 mb-6" />
                <div className="flex justify-between items-center text-[9px] uppercase tracking-widest font-bold">
                  <span className="text-white/20">Status</span>
                  <span className="text-green-500 flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                    Available
                  </span>
                </div>
              </div>
            </motion.div>
            
            {/* Floating accents */}
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-brand/20 rounded-full blur-[80px] z-0 animate-pulse" />
            <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-blue-500/10 rounded-full blur-[80px] z-0 animate-pulse delay-1000" />
          </div>
        </div>
      </div>
    </section>
  );
}
