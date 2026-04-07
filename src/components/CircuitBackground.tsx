import { motion } from "motion/react";

export const CircuitBackground = () => {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden bg-slate-950">
      <svg
        className="absolute h-full w-full opacity-[0.15]"
        viewBox="0 0 1000 1000"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern
            id="grid"
            width="100"
            height="100"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 100 0 L 0 0 0 100"
              fill="none"
              stroke="rgba(71, 85, 105, 0.2)"
              strokeWidth="1"
            />
            <circle cx="0" cy="0" r="1.5" fill="rgba(71, 85, 105, 0.4)" />
          </pattern>
          
          <linearGradient id="trace-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="transparent" />
            <stop offset="50%" stopColor="rgba(34, 211, 238, 0.8)" />
            <stop offset="100%" stopColor="transparent" />
          </linearGradient>
        </defs>
        
        <rect width="100%" height="100%" fill="url(#grid)" />
        
        {/* Complex PCB Traces */}
        {[...Array(8)].map((_, i) => (
          <g key={i} opacity={0.4}>
            <motion.path
              d={`M ${100 + i * 120} 0 L ${100 + i * 120} ${200 + i * 50} L ${300 + i * 120} ${400 + i * 50} L ${300 + i * 120} 1000`}
              stroke="rgba(71, 85, 105, 0.3)"
              strokeWidth="1"
              fill="none"
            />
            <motion.path
              d={`M ${100 + i * 120} 0 L ${100 + i * 120} ${200 + i * 50} L ${300 + i * 120} ${400 + i * 50} L ${300 + i * 120} 1000`}
              stroke="url(#trace-gradient)"
              strokeWidth="2"
              fill="none"
              initial={{ pathLength: 0, pathOffset: 0 }}
              animate={{ pathOffset: [0, 1] }}
              transition={{ 
                duration: 5 + i, 
                repeat: Infinity, 
                ease: "linear",
                delay: i * 0.5
              }}
              style={{ pathLength: 0.1 }}
            />
          </g>
        ))}

        {/* Horizontal Traces */}
        {[...Array(6)].map((_, i) => (
          <g key={`h-${i}`} opacity={0.3}>
            <motion.path
              d={`M 0 ${150 + i * 150} L ${400 + i * 50} ${150 + i * 150} L ${500 + i * 50} ${250 + i * 150} L 1000 ${250 + i * 150}`}
              stroke="rgba(71, 85, 105, 0.3)"
              strokeWidth="1"
              fill="none"
            />
          </g>
        ))}

        {/* Pulsing Components / Nodes */}
        {[...Array(15)].map((_, i) => (
          <motion.g key={`node-${i}`}>
            <circle
              cx={Math.random() * 1000}
              cy={Math.random() * 1000}
              r="2"
              fill="rgba(34, 211, 238, 0.6)"
            />
            <motion.circle
              cx={Math.random() * 1000}
              cy={Math.random() * 1000}
              r="6"
              stroke="rgba(34, 211, 238, 0.2)"
              strokeWidth="1"
              fill="none"
              animate={{ scale: [1, 2, 1], opacity: [0.2, 0.5, 0.2] }}
              transition={{ duration: 3, repeat: Infinity, delay: i * 0.2 }}
            />
          </motion.g>
        ))}
      </svg>
      
      {/* Radial Gradient for depth */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(15,23,42,0)_0%,rgba(15,23,42,1)_100%)]" />
    </div>
  );
};

