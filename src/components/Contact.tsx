import { motion } from 'motion/react';
import { Mail, Send, MapPin, Phone } from 'lucide-react';
import { useState } from 'react';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  return (
    <section id="contact" className="py-32 px-10 border-t border-white/5">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24">
          <div>
            <div className="flex items-center gap-3 mb-8">
              <span className="w-8 h-[1px] bg-brand"></span>
              <span className="text-[10px] uppercase tracking-[0.4em] text-brand font-bold">Inquiry</span>
            </div>
            <h2 className="text-6xl font-light tracking-tighter mb-10 leading-[0.9]">Let's shape <br />your vision.</h2>
            <p className="text-lg text-white/40 mb-16 max-w-sm leading-relaxed">
              Open for creative collaborations and freelance opportunities. 
              Drop a line to start the process.
            </p>
            
            <div className="space-y-10">
              <div className="flex flex-col">
                <span className="text-[9px] uppercase tracking-[0.3em] text-white/30 mb-2">Electronic Mail</span>
                <p className="text-xl font-light tracking-tight">hello@lumina.studio</p>
              </div>
              <div className="flex flex-col">
                <span className="text-[9px] uppercase tracking-[0.3em] text-white/30 mb-2">Based In</span>
                <p className="text-xl font-light tracking-tight">Remote / NYC</p>
              </div>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass p-12 rounded-[3.5rem] shadow-2xl"
          >
            <form className="space-y-8" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-3">
                  <label className="text-[10px] uppercase tracking-[0.2em] font-bold text-white/30 ml-1">Identity</label>
                  <input 
                    type="text" 
                    placeholder="Full Name"
                    className="w-full p-5 bg-white/5 border border-white/5 rounded-3xl focus:border-brand focus:outline-none transition-all placeholder:text-white/10"
                  />
                </div>
                <div className="space-y-3">
                  <label className="text-[10px] uppercase tracking-[0.2em] font-bold text-white/30 ml-1">Email Address</label>
                  <input 
                    type="email" 
                    placeholder="name@email.com"
                    className="w-full p-5 bg-white/5 border border-white/5 rounded-3xl focus:border-brand focus:outline-none transition-all placeholder:text-white/10"
                  />
                </div>
              </div>
              <div className="space-y-3">
                <label className="text-[10px] uppercase tracking-[0.2em] font-bold text-white/30 ml-1">Message Detail</label>
                <textarea 
                  placeholder="The scope of your project..."
                  rows={4}
                  className="w-full p-5 bg-white/5 border border-white/5 rounded-3xl focus:border-brand focus:outline-none transition-all resize-none placeholder:text-white/10"
                />
              </div>
              <button 
                className="w-full py-5 bg-white text-black font-bold uppercase text-[10px] tracking-[0.3em] rounded-3xl hover:bg-brand hover:text-white transition-all flex items-center justify-center group shadow-xl shadow-white/5"
              >
                Dispatch Message
                <Send className="ml-3 w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
