import { motion } from 'motion/react';
import { Cpu, Layout, Code, Wand2 } from 'lucide-react';
import { Skill } from '../types';

const skills: Skill[] = [
  { name: 'C / C++', category: 'Backend' },
  { name: 'Java', category: 'Backend' },
  { name: 'Python', category: 'Backend' },
  { name: 'Rust', category: 'Backend' },
  { name: 'React / Next.js', category: 'Frontend' },
  { name: 'TypeScript', category: 'Frontend' },
  { name: 'Tailwind CSS', category: 'Frontend' },
  { name: 'Framer Motion', category: 'Frontend' },
  { name: 'Data Structures', category: 'Design' },
  { name: 'Algorithms', category: 'Design' },
  { name: 'System Design', category: 'Design' },
  { name: 'Operating Systems', category: 'Design' },
  { name: 'Computer Networks', category: 'Design' },
  { name: 'DBMS', category: 'Design' },
  { name: 'Docker / K8s', category: 'Others' },
  { name: 'Git / GitHub', category: 'Others' },
  { name: 'SQL / NoSQL', category: 'Others' },
  { name: 'Linux / Bash', category: 'Others' },
];

const SkillIcon = ({ category }: { category: Skill['category'] }) => {
  switch (category) {
    case 'Frontend': return <Layout size={24} />;
    case 'Backend': return <Code size={24} />;
    case 'Design': return <Cpu size={24} />;
    case 'Others': return <Wand2 size={24} />;
  }
};

export default function Skills() {
  const categories: Skill['category'][] = ['Backend', 'Design', 'Frontend', 'Others'];

  return (
    <section id="skills" className="py-32 px-10 border-t border-white/5">
      <div className="max-w-7xl mx-auto text-center mb-20">
        <div className="inline-flex items-center gap-3 mb-6">
          <span className="w-8 h-[1px] bg-brand"></span>
          <span className="text-[10px] uppercase tracking-[0.4em] text-brand font-bold">Capabilities</span>
          <span className="w-8 h-[1px] bg-brand"></span>
        </div>
        <h2 className="text-5xl font-light tracking-tighter mb-4">Core Competencies</h2>
      </div>
      
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        {categories.map((cat, idx) => (
          <motion.div
            key={cat}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.1 }}
            className="group"
          >
            <div className="glass p-10 rounded-[2.5rem] h-full transition-transform duration-500 group-hover:-translate-y-2">
              <div className="w-14 h-14 bg-white/5 rounded-2xl flex items-center justify-center mb-10 group-hover:bg-brand/20 group-hover:text-brand transition-colors">
                <SkillIcon category={cat} />
              </div>
              <h3 className="text-[10px] uppercase tracking-[0.3em] font-bold text-white/40 mb-8">{cat === 'Design' ? 'Fundamentals' : cat}</h3>
              <ul className="space-y-5">
                {skills.filter(s => s.category === cat).map(skill => (
                  <li key={skill.name} className="flex items-center text-white/60 group-hover:text-white transition-all">
                    <div className="w-1 h-1 rounded-full bg-brand mr-4 opacity-40 group-hover:opacity-100" />
                    <span className="text-sm font-light tracking-wide">{skill.name}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
