import { motion } from "motion/react";

export const SoC = () => {
  return (
    <div className="relative h-64 w-64 md:h-80 md:w-80 flex items-center justify-center">
      {/* Outer Glow */}
      <div className="absolute inset-0 rounded-3xl bg-cyan-500/10 blur-3xl animate-pulse" />
      
      {/* Chip Body */}
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1, ease: "easeOut" }}
        className="relative z-10 h-48 w-48 md:h-64 md:w-64 rounded-2xl border-2 border-slate-700 bg-slate-900 p-4 shadow-2xl"
      >
        {/* Internal Components */}
        <div className="grid h-full grid-cols-2 grid-rows-2 gap-2">
          {/* CPU Cores */}
          <div className="relative rounded-lg border border-cyan-500/30 bg-cyan-500/5 p-2 overflow-hidden group">
            <div className="absolute inset-0 flex items-center justify-center opacity-20 group-hover:opacity-40 transition-opacity">
              <div className="grid grid-cols-2 gap-1">
                {[...Array(4)].map((_, i) => (
                  <motion.div
                    key={i}
                    animate={{ opacity: [0.2, 1, 0.2] }}
                    transition={{ duration: 1, repeat: Infinity, delay: i * 0.2 }}
                    className="h-2 w-2 rounded-sm bg-cyan-400"
                  />
                ))}
              </div>
            </div>
            <span className="absolute bottom-1 right-1 text-[8px] font-mono text-cyan-500/50 uppercase tracking-tighter">Quad-Core ARM</span>
          </div>

          {/* GPU / NPU */}
          <div className="relative rounded-lg border border-purple-500/30 bg-purple-500/5 p-2 overflow-hidden group">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
              className="absolute inset-0 flex items-center justify-center opacity-20 group-hover:opacity-40 transition-opacity"
            >
              <div className="h-8 w-8 rounded-full border-2 border-dashed border-purple-400" />
            </motion.div>
            <span className="absolute bottom-1 right-1 text-[8px] font-mono text-purple-500/50 uppercase tracking-tighter">Adreno GPU</span>
          </div>

          {/* Memory Controller */}
          <div className="relative rounded-lg border border-green-500/30 bg-green-500/5 p-2 overflow-hidden group">
            <div className="absolute inset-0 flex items-center justify-center opacity-20 group-hover:opacity-40 transition-opacity">
              <div className="flex gap-1">
                {[...Array(3)].map((_, i) => (
                  <motion.div
                    key={i}
                    animate={{ height: ["20%", "80%", "20%"] }}
                    transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.3 }}
                    className="h-full w-1 rounded-full bg-green-400"
                  />
                ))}
              </div>
            </div>
            <span className="absolute bottom-1 right-1 text-[8px] font-mono text-green-500/50 uppercase tracking-tighter">LPDDR5 Ctrl</span>
          </div>

          {/* I/O / Networking */}
          <div className="relative rounded-lg border border-orange-500/30 bg-orange-500/5 p-2 overflow-hidden group">
            <div className="absolute inset-0 flex items-center justify-center opacity-20 group-hover:opacity-40 transition-opacity">
              <div className="flex flex-col gap-1">
                {[...Array(3)].map((_, i) => (
                  <motion.div
                    key={i}
                    animate={{ x: [-10, 10, -10] }}
                    transition={{ duration: 2, repeat: Infinity, delay: i * 0.4 }}
                    className="h-1 w-6 rounded-full bg-orange-400"
                  />
                ))}
              </div>
            </div>
            <span className="absolute bottom-1 right-1 text-[8px] font-mono text-orange-500/50 uppercase tracking-tighter">Network PPE</span>
          </div>
        </div>

        {/* Center Label */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="rounded-md border border-slate-700 bg-slate-950 px-3 py-1 shadow-lg">
            <span className="text-[10px] font-bold text-white tracking-widest uppercase">IPQ8074</span>
          </div>
        </div>
      </motion.div>

      {/* Pins / Traces around the chip */}
      {[...Array(16)].map((_, i) => {
        const angle = (i / 16) * Math.PI * 2;
        const x = Math.cos(angle) * 120;
        const y = Math.sin(angle) * 120;
        return (
          <motion.div
            key={i}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 + i * 0.05 }}
            className="absolute h-1 w-4 bg-slate-800"
            style={{ 
              left: `calc(50% + ${x}px)`, 
              top: `calc(50% + ${y}px)`,
              transform: `rotate(${angle}rad) translate(-50%, -50%)`
            }}
          />
        );
      })}
    </div>
  );
};
