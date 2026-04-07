import { motion } from "motion/react";
import { Cpu, Terminal as TerminalIcon, Zap, Layers, Mail, Linkedin, Github, Phone } from "lucide-react";
import { resumeData } from "../data/resume";
import { SoC } from "./SoC";
import { Terminal } from "./Terminal";

export const Hero = () => {
  return (
    <section className="relative flex min-h-screen flex-col items-center justify-center px-6 pt-32 pb-20 text-center">
      <div className="mx-auto max-w-7xl grid lg:grid-cols-2 gap-12 items-center">
        {/* Left Side: Info */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="text-left"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-4 py-1.5 mb-6">
            <div className="h-2 w-2 rounded-full bg-cyan-500 animate-pulse" />
            <span className="text-xs font-bold uppercase tracking-widest text-cyan-400">System Boot Successful</span>
          </div>
          
          <h1 className="mb-4 text-5xl font-bold tracking-tight text-white sm:text-7xl">
            {resumeData.name}
          </h1>
          <p className="mb-6 text-2xl font-medium text-cyan-400 sm:text-3xl">
            {resumeData.title}
          </p>
          <p className="mb-8 max-w-xl text-lg text-slate-400 leading-relaxed">
            {resumeData.summary}
          </p>

          <div className="flex flex-wrap gap-4 mb-12">
            <a
              href={`mailto:${resumeData.email}`}
              className="flex items-center gap-2 rounded-full bg-cyan-600 px-8 py-3 text-sm font-bold text-white transition-all hover:bg-cyan-500 hover:shadow-[0_0_30px_rgba(6,182,212,0.4)]"
            >
              <Mail size={18} />
              Contact Me
            </a>
            <div className="flex gap-3">
              <a
                href={resumeData.linkedin}
                target="_blank"
                rel="noreferrer"
                className="flex h-12 w-12 items-center justify-center rounded-full border border-slate-700 bg-slate-800 text-slate-300 transition-colors hover:border-cyan-500 hover:text-cyan-400"
              >
                <Linkedin size={22} />
              </a>
              <a
                href="#"
                className="flex h-12 w-12 items-center justify-center rounded-full border border-slate-700 bg-slate-800 text-slate-300 transition-colors hover:border-cyan-500 hover:text-cyan-400"
              >
                <Github size={22} />
              </a>
              <a
                href={`tel:${resumeData.phone}`}
                className="flex h-12 w-12 items-center justify-center rounded-full border border-slate-700 bg-slate-800 text-slate-300 transition-colors hover:border-cyan-500 hover:text-cyan-400"
              >
                <Phone size={22} />
              </a>
            </div>
          </div>

          <div className="hidden lg:block">
            <Terminal />
          </div>
        </motion.div>

        {/* Right Side: SoC Visualization */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="flex justify-center lg:justify-end"
        >
          <SoC />
        </motion.div>
      </div>

      {/* Stats/Quick Info */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1, duration: 1 }}
        className="mt-24 grid grid-cols-2 gap-8 sm:grid-cols-4 w-full max-w-4xl"
      >
        <div className="flex flex-col items-center p-6 rounded-2xl border border-slate-800 bg-slate-900/50 backdrop-blur-sm group hover:border-cyan-500/50 transition-colors">
          <Zap className="mb-3 text-cyan-400 group-hover:scale-110 transition-transform" size={28} />
          <span className="text-sm font-bold text-white">Kernel Dev</span>
          <span className="text-xs text-slate-500">Optimization</span>
        </div>
        <div className="flex flex-col items-center p-6 rounded-2xl border border-slate-800 bg-slate-900/50 backdrop-blur-sm group hover:border-purple-500/50 transition-colors">
          <TerminalIcon className="mb-3 text-purple-400 group-hover:scale-110 transition-transform" size={28} />
          <span className="text-sm font-bold text-white">BSP Bringup</span>
          <span className="text-xs text-slate-500">Board Support</span>
        </div>
        <div className="flex flex-col items-center p-6 rounded-2xl border border-slate-800 bg-slate-900/50 backdrop-blur-sm group hover:border-green-500/50 transition-colors">
          <Layers className="mb-3 text-green-400 group-hover:scale-110 transition-transform" size={28} />
          <span className="text-sm font-bold text-white">Hypervisors</span>
          <span className="text-xs text-slate-500">QNX / Redbend</span>
        </div>
        <div className="flex flex-col items-center p-6 rounded-2xl border border-slate-800 bg-slate-900/50 backdrop-blur-sm group hover:border-orange-500/50 transition-colors">
          <Cpu className="mb-3 text-orange-400 group-hover:scale-110 transition-transform" size={28} />
          <span className="text-sm font-bold text-white">OpenWrt</span>
          <span className="text-xs text-slate-500">Networking</span>
        </div>
      </motion.div>

      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-slate-500"
      >
        <div className="h-10 w-6 rounded-full border-2 border-slate-700 p-1">
          <motion.div
            animate={{ y: [0, 16, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="h-2 w-full rounded-full bg-cyan-500"
          />
        </div>
      </motion.div>
    </section>
  );
};

