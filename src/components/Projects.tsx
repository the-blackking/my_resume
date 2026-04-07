import { motion } from "motion/react";
import { ExternalLink, Github, Cpu, HardDrive } from "lucide-react";
import { resumeData } from "../data/resume";

export const Projects = () => {
  return (
    <section id="projects" className="py-24 px-6">
      <div className="mx-auto max-w-6xl">
        <div className="mb-16 text-center">
          <h2 className="mb-4 text-3xl font-bold text-white sm:text-4xl">Technical Projects</h2>
          <div className="mx-auto h-1 w-20 bg-cyan-500" />
          <p className="mt-4 text-slate-400">Firmware development, board bring-up, and networking solutions.</p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {resumeData.projects.map((project, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
              className="group relative flex flex-col overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/50 transition-all hover:border-cyan-500/50 hover:shadow-[0_0_30px_rgba(6,182,212,0.1)]"
            >
              {/* Project Header: Hardware Focus */}
              <div className="flex h-40 items-center justify-center bg-slate-800/30 p-8 relative overflow-hidden">
                <div className="absolute inset-0 opacity-10 group-hover:opacity-20 transition-opacity">
                  <div className="h-full w-full bg-[radial-gradient(circle_at_center,rgba(6,182,212,0.4)_0%,transparent_70%)]" />
                </div>
                
                <div className="relative z-10 flex flex-col items-center gap-2">
                  <Cpu size={48} className="text-cyan-500/50 group-hover:text-cyan-400 transition-colors" />
                  {project.hardware && (
                    <span className="text-[10px] font-mono font-bold text-slate-500 uppercase tracking-widest">
                      {project.hardware}
                    </span>
                  )}
                </div>
                
                {/* Overlay with links */}
                <div className="absolute inset-0 flex items-center justify-center gap-4 bg-slate-950/60 opacity-0 transition-opacity group-hover:opacity-100">
                  <a href="#" className="rounded-full bg-white p-2 text-slate-950 transition-transform hover:scale-110">
                    <Github size={20} />
                  </a>
                  <a href="#" className="rounded-full bg-cyan-500 p-2 text-white transition-transform hover:scale-110">
                    <ExternalLink size={20} />
                  </a>
                </div>
              </div>

              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-start justify-between mb-3">
                  <h3 className="text-xl font-bold text-white group-hover:text-cyan-400">
                    {project.title}
                  </h3>
                </div>
                <p className="mb-6 flex-1 text-sm text-slate-400 leading-relaxed">
                  {project.description}
                </p>
                
                <div className="flex flex-wrap gap-2 mt-auto">
                  {project.tech.map(t => (
                    <span key={t} className="rounded-md border border-slate-700 bg-slate-800/50 px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-cyan-500">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
              
              {/* Decorative "PCB" corner */}
              <div className="absolute top-0 right-0 h-12 w-12 overflow-hidden pointer-events-none">
                <div className="absolute top-[-20px] right-[-20px] h-10 w-40 bg-cyan-500/10 rotate-45" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

