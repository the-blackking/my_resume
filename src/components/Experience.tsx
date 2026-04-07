import { motion } from "motion/react";
import { Briefcase, Cpu, HardDrive, Network } from "lucide-react";
import { resumeData } from "../data/resume";

export const Experience = () => {
  return (
    <section id="experience" className="bg-slate-900/30 py-24 px-6">
      <div className="mx-auto max-w-5xl">
        <div className="mb-16 text-center">
          <h2 className="mb-4 text-3xl font-bold text-white sm:text-4xl">Professional Journey</h2>
          <div className="mx-auto h-1 w-20 bg-cyan-500" />
          <p className="mt-4 text-slate-400">Specializing in Linux BSP, Kernel development, and Networking.</p>
        </div>

        <div className="relative space-y-16 before:absolute before:left-[17px] before:top-2 before:h-[calc(100%-20px)] before:w-0.5 before:bg-slate-800 sm:before:left-1/2 sm:before:-translate-x-1/2">
          {resumeData.experience.map((exp, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className={`relative flex flex-col sm:flex-row ${
                idx % 2 === 0 ? "sm:flex-row-reverse" : ""
              }`}
            >
              {/* Timeline Dot */}
              <div className="absolute left-0 top-2 z-10 flex h-9 w-9 items-center justify-center rounded-full border-4 border-slate-950 bg-cyan-500 text-slate-950 sm:left-1/2 sm:-translate-x-1/2">
                {idx === 0 ? <Cpu size={16} /> : <HardDrive size={16} />}
              </div>

              {/* Content */}
              <div className="ml-12 sm:ml-0 sm:w-1/2 sm:px-12">
                <div className={`group relative rounded-2xl border border-slate-800 bg-slate-900/80 p-8 shadow-xl transition-all hover:border-cyan-500/30 ${
                  idx % 2 === 0 ? "sm:text-right" : "sm:text-left"
                }`}>
                  {/* Connector line for desktop */}
                  <div className={`absolute top-6 hidden h-0.5 w-12 bg-slate-800 sm:block ${
                    idx % 2 === 0 ? "left-full" : "right-full"
                  }`} />
                  
                  <div className={`mb-4 flex flex-col ${idx % 2 === 0 ? "sm:items-end" : "sm:items-start"}`}>
                    <span className="mb-2 inline-block rounded-full bg-cyan-500/10 px-3 py-1 text-xs font-bold text-cyan-400">
                      {exp.period}
                    </span>
                    <h3 className="text-2xl font-bold text-white group-hover:text-cyan-400 transition-colors">{exp.role}</h3>
                    <h4 className="font-medium text-cyan-600 uppercase tracking-widest text-sm">{exp.company}</h4>
                  </div>

                  <ul className={`space-y-3 text-sm text-slate-400 leading-relaxed ${
                    idx % 2 === 0 ? "sm:flex sm:flex-col sm:items-end" : ""
                  }`}>
                    {exp.description.map((item, i) => (
                      <li key={i} className="flex items-start gap-3">
                        {idx % 2 !== 0 && <div className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-500/50" />}
                        <span>{item}</span>
                        {idx % 2 === 0 && <div className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-500/50 hidden sm:block" />}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

