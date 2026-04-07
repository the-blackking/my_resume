import { motion, useScroll, useSpring } from "motion/react";
import { resumeData } from "../data/resume";

export const Navbar = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <nav className="fixed top-0 z-50 w-full border-b border-slate-800 bg-slate-950/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center gap-2"
        >
          <div className="h-8 w-8 rounded bg-cyan-500 flex items-center justify-center text-slate-950 font-bold">
            A
          </div>
          <span className="text-xl font-bold tracking-tighter text-white">
            ARVIND<span className="text-cyan-500">.DEV</span>
          </span>
        </motion.div>

        <div className="hidden items-center gap-8 md:flex">
          {["Skills", "Experience", "Projects"].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="text-sm font-medium text-slate-400 transition-colors hover:text-cyan-400"
            >
              {item}
            </a>
          ))}
          <a
            href={`mailto:${resumeData.email}`}
            className="rounded-full border border-cyan-500/50 px-4 py-1.5 text-sm font-medium text-cyan-400 transition-all hover:bg-cyan-500/10"
          >
            Hire Me
          </a>
        </div>
      </div>
      
      {/* Scroll Progress Bar */}
      <motion.div
        className="h-0.5 w-full bg-cyan-500 origin-left"
        style={{ scaleX }}
      />
    </nav>
  );
};
