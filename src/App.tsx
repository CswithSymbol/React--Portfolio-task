/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Contact from './components/Contact';
import Footer from './components/Footer';
import { motion, useScroll, useSpring } from 'motion/react';

export default function App() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <div className="relative min-h-screen bg-[#050505] text-[#F5F5F5] selection:bg-brand selection:text-white overflow-hidden">
      {/* Immersive Background Effects */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[600px] h-[600px] bg-[#3a1510] rounded-full blur-[140px] opacity-30"></div>
        <div className="absolute bottom-[10%] right-[-5%] w-[700px] h-[700px] bg-[#1a2b4a] rounded-full blur-[160px] opacity-20"></div>
      </div>

      {/* Scroll Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-[2px] bg-brand z-[60] origin-left"
        style={{ scaleX }}
      />

      <Navbar />
      
      <main className="relative z-10">
        <Hero />
        
        <section id="about" className="py-32 px-6">
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="space-y-12"
            >
              <div className="flex items-center gap-4">
                <span className="w-12 h-[1px] bg-brand"></span>
                <h2 className="text-[10px] font-bold uppercase tracking-[0.4em] text-brand">The Philosophy</h2>
              </div>
              <p className="text-4xl md:text-5xl font-light leading-[1.1] tracking-tight">
                I am <span className="italic font-serif opacity-90 text-white">Pratik Jana</span>. 
                A software engineer focused on building <span className="text-brand">performant</span> 
                systems and scalable architectures through mathematical precision.
              </p>
              <div className="pt-12 grid grid-cols-2 lg:grid-cols-4 gap-12 border-t border-white/5">
                {[
                  { val: '20+', label: 'Repositories' },
                  { val: '2026', label: 'Graduating' },
                  { val: '500+', label: 'DSA Problems' },
                  { val: 'Full', label: 'Stack Mastery' }
                ].map((stat, i) => (
                  <div key={i}>
                    <p className="text-5xl font-light mb-2 tracking-tighter">{stat.val}</p>
                    <p className="text-[9px] uppercase tracking-[0.2em] text-white/40 font-bold">{stat.label}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        <Projects />
        <Skills />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}

