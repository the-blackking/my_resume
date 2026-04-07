import { motion } from "motion/react";
import { resumeData } from "../data/resume";
import { Cpu, Network, Terminal, ShieldCheck, Settings } from "lucide-react";

const CategoryIcon = ({ category }: { category: string }) => {
  switch (category) {
    case "Microcontrollers": return <Cpu size={20} />;
    case "Networking": return <Network size={20} />;
    case "OS": return <Settings size={20} />;
    case "Protocols": return <ShieldCheck size={20} />;
    case "Languages": return <Terminal size={20} />;
    default: return <Settings size={20} />;
  }
};

export const Skills = () => {
  const categories = Array.from(new Set(resumeData.skills.map(s => s.category)));

  return (
    <section id="skills" className="py-24 px-6">
      <div className="mx-auto max-w-6xl">
        <div className="mb-16 text-center">
          <h2 className="mb-4 text-3xl font-bold text-white sm:text-4xl">Technical Arsenal</h2>
          <div className="mx-auto h-1 w-20 bg-cyan-500" />
          <p className="mt-4 text-slate-400">Core competencies in embedded systems and high-performance networking.</p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {categories.map((category, idx) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="group rounded-xl border border-slate-800 bg-slate-900/50 p-8 backdrop-blur-sm hover:border-cyan-500/30 transition-all"
            >
              <div className="mb-6 flex items-center gap-3 text-cyan-400">
                <CategoryIcon category={category} />
                <h3 className="text-xl font-bold uppercase tracking-widest">{category}</h3>
              </div>
              
              <div className="space-y-5">
                {resumeData.skills
                  .filter(s => s.category === category)
                  .map(skill => (
                    <div key={skill.name}>
                      <div className="mb-2 flex justify-between text-xs font-mono">
                        <span className="text-slate-300">{skill.name}</span>
                        <span className="text-cyan-500">{skill.level}%</span>
                      </div>
                      <div className="h-1 w-full overflow-hidden rounded-full bg-slate-800">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 1, delay: 0.5 }}
                          className="h-full bg-gradient-to-r from-cyan-600 to-cyan-400 group-hover:from-cyan-400 group-hover:to-cyan-200 transition-all"
                        />
                      </div>
                    </div>
                  ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

