import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";

const BOOT_LOGS = [
  "[    0.000000] Booting Linux on physical CPU 0x0",
  "[    0.000000] Linux version 5.15.0-qcom-standard (gcc version 11.2.1)",
  "[    0.000000] Machine model: Qualcomm Technologies, Inc. IPQ8074",
  "[    0.000000] earlycon: qcom_geni0 at MMIO 0x00880000 (options '')",
  "[    0.000000] printk: bootconsole [qcom_geni0] enabled",
  "[    0.124562] CPU: All CPU operations halted for security check",
  "[    0.124562] CPU: Security check passed. Resuming...",
  "[    0.452134] psci: probing for conduit method from DT.",
  "[    0.452134] psci: PSCIv1.1 detected in firmware.",
  "[    1.234567] i2c: bus 0: detected sensor at 0x48 (TMP102)",
  "[    1.234567] i2c: bus 1: detected sensor at 0x68 (MPU6050)",
  "[    2.109876] qnx-hypervisor: initializing guest OS (Android 13)",
  "[    2.567890] net: initializing networking stack (TCP/IP, IPsec)",
  "[    3.123456] openwrt: loading configuration from flash...",
  "[    4.567890] system: boot sequence complete. Welcome Arvind.",
];

export const Terminal = () => {
  const [logs, setLogs] = useState<string[]>([]);
  const [index, setIndex] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (index < BOOT_LOGS.length) {
      const timeout = setTimeout(() => {
        setLogs((prev) => [...prev, BOOT_LOGS[index]]);
        setIndex((prev) => prev + 1);
      }, Math.random() * 300 + 100);
      return () => clearTimeout(timeout);
    }
  }, [index]);

  useEffect(() => {
    if (containerRef.current) {
      containerRef.current.scrollTop = containerRef.current.scrollHeight;
    }
  }, [logs]);

  return (
    <div className="w-full max-w-2xl overflow-hidden rounded-lg border border-slate-800 bg-slate-950/90 shadow-2xl backdrop-blur-md">
      <div className="flex items-center justify-between border-b border-slate-800 bg-slate-900/50 px-4 py-2">
        <div className="flex gap-1.5">
          <div className="h-3 w-3 rounded-full bg-red-500/50" />
          <div className="h-3 w-3 rounded-full bg-yellow-500/50" />
          <div className="h-3 w-3 rounded-full bg-green-500/50" />
        </div>
        <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest">Kernel Console</span>
      </div>
      <div 
        ref={containerRef}
        className="h-48 overflow-y-auto p-4 font-mono text-xs leading-relaxed text-cyan-500/80 scrollbar-hide"
      >
        <AnimatePresence initial={false}>
          {logs.map((log, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.2 }}
              className="whitespace-pre-wrap"
            >
              <span className="text-slate-600 mr-2">$</span>
              {log}
            </motion.div>
          ))}
        </AnimatePresence>
        {index < BOOT_LOGS.length && (
          <motion.span
            animate={{ opacity: [0, 1, 0] }}
            transition={{ duration: 0.8, repeat: Infinity }}
            className="inline-block h-4 w-2 bg-cyan-500 ml-1 translate-y-1"
          />
        )}
      </div>
    </div>
  );
};
