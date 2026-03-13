import { motion, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";

function Counter({
  from,
  to,
  duration,
  suffix = "",
  label,
}: {
  from: number;
  to: number;
  duration: number;
  suffix?: string;
  label: string;
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  const [count, setCount] = useState(from);

  useEffect(() => {
    if (isInView) {
      let start = from;
      const end = to;
      if (start === end) return;
      const incrementTime = (duration / end) * 1000;

      const timer = setInterval(() => {
        start += 1;
        setCount(start);
        if (start === end) clearInterval(timer);
      }, incrementTime);

      return () => clearInterval(timer);
    }
  }, [isInView, from, to, duration]);

  return (
    <div ref={ref} className="flex flex-col items-center justify-center p-4">
      <div className="mb-2 bg-gradient-to-r from-primary to-accent bg-clip-text text-4xl font-bold text-transparent text-glow md:text-5xl">
        {count}
        {suffix}
      </div>
      <div className="text-center text-sm font-medium uppercase tracking-wider text-gray-300 md:text-base">
        {label}
      </div>
    </div>
  );
}

export default function Stats() {
  return (
    <section className="relative z-20 -mt-12 mb-12 py-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="glass-card relative overflow-hidden rounded-3xl border-primary/20 p-8 shadow-[0_0_40px_rgba(0,212,255,0.1)]"
        >
          <div className="pointer-events-none absolute left-1/2 top-1/2 h-full w-[120%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/5 blur-[60px]" />

          <div className="relative z-10 grid grid-cols-2 gap-8 divide-x divide-white/5 md:grid-cols-4">
            <Counter from={0} to={4} duration={1.1} label="Qualifications" />
            <Counter from={0} to={2} duration={0.9} label="Lab Roles" />
            <Counter from={0} to={20} duration={1.4} suffix="+" label="Instrument Exposure" />
            <Counter from={0} to={3} duration={1.0} label="Core Analysis Domains" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
