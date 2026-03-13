import { motion } from "framer-motion";

export default function LoadingScreen() {
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const letterVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 },
  };

  const title = "SHUBHAM PUSHP".split("");

  return (
    <motion.div
      exit={{ opacity: 0, scale: 1.05 }}
      transition={{ duration: 0.5, ease: "easeInOut" }}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-background text-primary"
    >
      <div className="relative w-32 h-32 mb-8">
        {/* Nucleus */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-primary shadow-[0_0_15px_rgba(0,212,255,1)]" />
        
        {/* Orbit 1 */}
        <div className="absolute inset-0 rounded-full border border-primary/30 animate-[spin_3s_linear_infinite]" style={{ transform: "rotateX(75deg)" }}>
          <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-primary shadow-[0_0_10px_rgba(0,212,255,0.8)]" />
        </div>
        
        {/* Orbit 2 */}
        <div className="absolute inset-0 rounded-full border border-primary/30 animate-[spin_4s_linear_infinite]" style={{ transform: "rotateX(75deg) rotateY(60deg)" }}>
          <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-primary shadow-[0_0_10px_rgba(0,212,255,0.8)]" />
        </div>
        
        {/* Orbit 3 */}
        <div className="absolute inset-0 rounded-full border border-primary/30 animate-[spin_5s_linear_infinite]" style={{ transform: "rotateX(75deg) rotateY(120deg)" }}>
          <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-primary shadow-[0_0_10px_rgba(0,212,255,0.8)]" />
        </div>
      </div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="show"
        className="flex mb-2 font-display text-2xl tracking-[0.2em] font-bold text-white text-glow"
      >
        {title.map((char, index) => (
          <motion.span key={index} variants={letterVariants}>
            {char === " " ? "\u00A0" : char}
          </motion.span>
        ))}
      </motion.div>
      
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.8 }}
        className="text-sm tracking-[0.3em] text-primary/70 uppercase"
      >
        Research Profile
      </motion.div>
    </motion.div>
  );
}
