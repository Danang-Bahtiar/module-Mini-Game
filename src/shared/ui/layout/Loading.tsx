import { motion } from 'framer-motion';

export default function Loading() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-black relative overflow-hidden">
      {/* Outer Rotating Ring */}
      <motion.div
        className="absolute w-80 h-80 rounded-full border-4 border-blue-500"
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 8, ease: 'linear' }}
        style={{ boxShadow: '0 0 30px rgba(59,130,246,0.6)' }}
      />

      {/* Middle Ring */}
      <motion.div
        className="absolute w-60 h-60 rounded-full border-2 border-purple-500"
        animate={{ rotate: -360 }}
        transition={{ repeat: Infinity, duration: 6, ease: 'linear' }}
        style={{ boxShadow: '0 0 20px rgba(168,85,247,0.6)' }}
      />

      {/* Inner Ring */}
      <motion.div
        className="absolute w-40 h-40 rounded-full border-2 border-cyan-400"
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 4, ease: 'linear' }}
        style={{ boxShadow: '0 0 15px rgba(34,211,238,0.7)' }}
      />

      {/* Core Pulse */}
      <motion.div
        className="w-10 h-10 bg-blue-500 rounded-full z-10"
        animate={{ scale: [1, 1.2, 1], opacity: [1, 0.7, 1] }}
        transition={{ repeat: Infinity, duration: 1.2 }}
      />

      {/* Horizontal Pulse Line */}
      <motion.div
        className="absolute w-1 h-96 bg-cyan-300 opacity-30"
        initial={{ x: -200 }}
        animate={{ x: 200 }}
        transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
      />

      {/* Text */}
      <motion.p
        className="absolute bottom-10 text-white text-lg font-semibold tracking-wider"
        initial={{ opacity: 0 }}
        animate={{ opacity: [0, 1, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
      >
        Now Loading...
      </motion.p>
    </div>
  );
}