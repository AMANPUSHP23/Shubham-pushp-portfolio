import { motion } from "framer-motion";
import { ArrowRight, Download, Beaker, ChevronDown } from "lucide-react";
import ChemSchematicBackground from "@/components/ChemSchematicBackground";
import MolecularBackground from "@/components/MolecularBackground";
import { useEffect, useState } from "react";

const TITLES = [
  "Technical Executive (Lab)",
  "Project Associate - I",
  "Analytical Chemistry Graduate",
  "Laboratory Professional",
];

export default function Hero() {
  const [titleIndex, setTitleIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentTitle = TITLES[titleIndex];

    const timeout = setTimeout(() => {
      if (!isDeleting) {
        setDisplayText(currentTitle.substring(0, displayText.length + 1));
        if (displayText === currentTitle) {
          setTimeout(() => setIsDeleting(true), 1500);
        }
      } else {
        setDisplayText(currentTitle.substring(0, displayText.length - 1));
        if (displayText === "") {
          setIsDeleting(false);
          setTitleIndex((prev) => (prev + 1) % TITLES.length);
        }
      }
    }, isDeleting ? 50 : 100);

    return () => clearTimeout(timeout);
  }, [displayText, isDeleting, titleIndex]);

  const scrollToProjects = () => {
    document.querySelector("#projects")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center overflow-hidden pt-40 pb-12 sm:pt-44 sm:pb-16 lg:pt-48 xl:pt-52"
    >
      <MolecularBackground />
      <ChemSchematicBackground />

      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/10 blur-[120px] sm:h-[680px] sm:w-[680px] lg:h-[800px] lg:w-[800px]" />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-8">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="flex flex-col items-start"
          >
            <div className="glass-panel mb-6 inline-flex max-w-full flex-wrap items-center gap-2 rounded-2xl border-primary/30 px-4 py-2 text-primary sm:mb-8 sm:rounded-full">
              <Beaker className="w-4 h-4" />
              <span className="text-xs font-medium tracking-wide sm:text-sm">
                M.Sc. Chemistry | Technical Laboratory Profile
              </span>
            </div>

            <div className="mb-6 flex min-h-[112px] flex-col justify-center sm:min-h-[132px] md:min-h-[160px] lg:min-h-[180px]">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.28em] text-primary/75 sm:mb-4 sm:text-sm sm:tracking-[0.35em]">
                Environmental & Analytical Chemistry
              </p>
              <h1 className="text-4xl font-bold leading-[0.95] text-white sm:text-5xl md:text-6xl lg:text-7xl">
                <span className="block text-gray-300">Shubham</span>
                <span className="mt-1 block border-l-4 border-primary pl-3 text-white sm:pl-4">
                  Pushp
                </span>
              </h1>
            </div>

            <div className="mb-5 flex min-h-10 items-center text-lg font-medium text-primary sm:mb-6 sm:text-xl md:text-2xl">
              <span className="break-words">{displayText}</span>
              <span className="ml-1 h-5 w-1 bg-primary animate-pulse sm:h-6"></span>
            </div>

            <p className="mb-8 max-w-2xl text-base leading-relaxed text-gray-400 sm:mb-10 sm:text-lg md:text-xl">
              Seeking a platform where I can face challenges and utilize my
              competence of innovation, skills and knowledge to achieve goals of
              the organization by virtue of working in corporate firm offering
              challenging environment for this intention.
            </p>

            <div className="mb-8 flex w-full flex-col items-stretch gap-3 sm:mb-10 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
              <button
                onClick={scrollToProjects}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-primary to-primary-dark px-6 py-4 font-semibold text-white shadow-[0_0_20px_rgba(0,212,255,0.3)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_0_30px_rgba(0,212,255,0.5)] sm:w-auto sm:px-8"
              >
                View Experience <ArrowRight className="w-5 h-5" />
              </button>

              <a
                href={`${import.meta.env.BASE_URL}documents/shubham-pushp-cv.pdf`}
                target="_blank"
                rel="noreferrer"
                className="flex w-full items-center justify-center gap-2 rounded-xl px-6 py-4 font-semibold text-white transition-all duration-300 glass-panel neon-border hover:bg-white/10 hover:-translate-y-1 sm:w-auto sm:px-8"
              >
                <Download className="w-5 h-5 text-primary" /> Download CV
              </a>
            </div>

            <div className="flex flex-wrap items-center gap-x-3 gap-y-3 text-sm font-medium text-gray-400 sm:gap-x-4">
              <div className="flex items-center gap-2 rounded-full border border-white/8 bg-white/[0.03] px-3 py-2">
                <span className="text-lg font-bold text-white">2</span> Lab Roles
              </div>
              <div className="hidden h-1 w-1 rounded-full bg-primary/50 sm:block" />
              <div className="flex items-center gap-2 rounded-full border border-white/8 bg-white/[0.03] px-3 py-2">
                <span className="text-lg font-bold text-white">4</span> Academic Qualifications
              </div>
              <div className="hidden h-1 w-1 rounded-full bg-primary/50 sm:block" />
              <div className="flex items-center gap-2 rounded-full border border-white/8 bg-white/[0.03] px-3 py-2">
                <span className="text-lg font-bold text-white">20+</span> Lab Instruments
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="relative mx-auto aspect-square w-full max-w-[280px] sm:max-w-sm lg:ml-auto lg:max-w-md"
          >
            <div className="absolute inset-0 rounded-full border border-primary/20 animate-[spin_10s_linear_infinite]" />
            <div className="absolute inset-4 rounded-full border border-accent/20 animate-[spin_15s_linear_infinite_reverse]" />
            <div className="absolute inset-8 rounded-full border border-primary/10 animate-[spin_20s_linear_infinite]" />

            <div className="absolute inset-12 overflow-hidden rounded-full border-2 border-primary/50 bg-surface/80 shadow-[0_0_40px_rgba(0,212,255,0.2)] backdrop-blur-xl">
              <img
                src={`${import.meta.env.BASE_URL}images/shubham__pushp.jpeg`}
                alt="Shubham Pushp"
                className="h-full w-full object-cover object-top transition-all duration-700"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-surface via-transparent to-transparent" />
            </div>

            <motion.div
              animate={{ y: [-10, 10, -10] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute top-1/4 -left-2 z-20 hidden items-center gap-2 rounded-lg border-accent/30 px-4 py-2 shadow-lg glass-panel sm:flex lg:-left-6"
            >
              <div className="h-2 w-2 rounded-full bg-accent animate-pulse" />
              <span className="text-sm font-medium text-white">
                Water Analysis
              </span>
            </motion.div>

            <motion.div
              animate={{ y: [10, -10, 10] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              className="absolute bottom-1/3 -right-2 z-20 hidden items-center gap-2 rounded-lg border-primary/30 px-4 py-2 shadow-lg glass-panel sm:flex lg:-right-6"
            >
              <div className="h-2 w-2 rounded-full bg-primary animate-pulse" />
              <span className="text-sm font-medium text-white">
                Coal Analysis
              </span>
            </motion.div>

            <motion.div
              animate={{ y: [-15, 5, -15] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 2 }}
              className="absolute -bottom-4 left-1/4 z-20 hidden items-center gap-2 rounded-lg border-cyan-300/30 px-4 py-2 shadow-lg glass-panel sm:flex"
            >
              <div className="h-2 w-2 rounded-full bg-cyan-300 animate-pulse" />
              <span className="text-sm font-medium text-white">
                Instrumentation
              </span>
            </motion.div>
          </motion.div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-4 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 sm:flex lg:bottom-8"
      >
        <span className="text-xs font-medium uppercase tracking-widest text-gray-500">
          Scroll Down
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
        >
          <ChevronDown className="w-5 h-5 text-primary" />
        </motion.div>
      </motion.div>
    </section>
  );
}
