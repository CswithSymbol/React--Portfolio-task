import { motion } from 'motion/react';
import { ExternalLink, Github } from 'lucide-react';
import { Project } from '../types';

const projects: Project[] = [
  {
    id: '1',
    title: 'Pathfinding Visualizer',
    description: 'Visualizing Dijkstra, A*, and BFS algorithms on an interactive grid.',
    image: 'https://picsum.photos/seed/path/800/600',
    tags: ['React', 'Algorithms', 'DS'],
    link: '#'
  },
  {
    id: '2',
    title: 'Distributed Chat',
    description: 'A multi-threaded server-client architecture using TCP sockets and RSA encryption.',
    image: 'https://picsum.photos/seed/network/800/600',
    tags: ['Java', 'Networking', 'Security'],
    link: '#'
  },
  {
    id: '3',
    title: 'OS Kernel Module',
    description: 'Custom kernel-level process scheduler for improved prioritization in Unix systems.',
    image: 'https://picsum.photos/seed/kernel/800/600',
    tags: ['C', 'Operating Systems', 'Linux'],
    link: '#'
  },
  {
    id: '4',
    title: 'NeurLens AI',
    description: 'Real-time image classification using CNNs and PyTorch for edge devices.',
    image: 'https://picsum.photos/seed/vision/800/600',
    tags: ['Python', 'ML', 'Computer Vision'],
    link: '#'
  }
];

export default function Projects() {
  return (
    <section id="projects" className="py-32 px-10">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-24 gap-12">
          <div className="max-w-xl">
            <div className="flex items-center gap-3 mb-6">
              <span className="w-8 h-[1px] bg-brand"></span>
              <span className="text-[10px] uppercase tracking-[0.4em] text-brand font-bold">Featured Works</span>
            </div>
            <h2 className="text-5xl md:text-6xl font-light tracking-tighter mb-8 italic font-serif">Selected Archive</h2>
            <p className="text-lg text-white/40 leading-relaxed">
              Synthesizing complex logic into intuitive, high-fidelity interfaces. 
              Built for performance, designed for impact.
            </p>
          </div>
          <a href="#" className="flex items-center gap-2 px-6 py-3 border border-white/10 rounded-full text-[10px] uppercase tracking-[0.2em] font-bold hover:bg-white hover:text-black transition-all">
            Explore All <ExternalLink size={14} />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-20">
          {projects.map((project, i) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i % 2 * 0.2 }}
              className="group"
            >
              <div className="relative aspect-[4/5] overflow-hidden rounded-[3rem] bg-white/5 border border-white/10 mb-8">
                <img 
                  src={project.image} 
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-[1.5s] ease-out group-hover:scale-105 group-hover:rotate-1"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-12">
                  <div className="flex gap-4">
                    <motion.div whileHover={{ scale: 1.1 }} className="p-4 glass rounded-full flex items-center justify-center">
                      <ExternalLink size={20} />
                    </motion.div>
                    <motion.div whileHover={{ scale: 1.1 }} className="p-4 glass rounded-full flex items-center justify-center">
                      <Github size={20} />
                    </motion.div>
                  </div>
                </div>
              </div>
              
              <div className="px-4">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-3xl font-light tracking-tighter">{project.title}</h3>
                  <span className="text-[9px] uppercase tracking-[0.3em] text-white/30 px-3 py-1 border border-white/5 rounded-full">Project {project.id}</span>
                </div>
                <p className="text-white/40 text-sm mb-8 leading-relaxed max-w-sm">{project.description}</p>
                <div className="flex flex-wrap gap-4">
                  {project.tags.map(tag => (
                    <span key={tag} className="text-[9px] uppercase tracking-[0.2em] font-bold text-white/40">
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
