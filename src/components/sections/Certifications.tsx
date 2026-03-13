import { motion } from "framer-motion";
import SectionHeading from "@/components/SectionHeading";
import { GraduationCap, BookOpen, School, CheckCircle2 } from "lucide-react";

export default function Certifications() {
  const certifications = [
    {
      title: "M.Sc. Chemistry",
      issuer: "Vinoba Bhave University, Hazaribagh",
      year: "2019",
      note: "77% | First Division",
      icon: GraduationCap,
      color: "text-primary",
      borderColor: "group-hover:border-primary/50",
      glowColor: "group-hover:shadow-[0_0_20px_rgba(0,212,255,0.2)]",
    },
    {
      title: "B.Sc. Chemistry",
      issuer: "Chatra College, Chatra",
      year: "2017",
      note: "64% | First Division",
      icon: BookOpen,
      color: "text-accent",
      borderColor: "group-hover:border-accent/50",
      glowColor: "group-hover:shadow-[0_0_20px_rgba(0,255,136,0.2)]",
    },
    {
      title: "Intermediate of Science",
      issuer: "Sri B.K. Singh H/S, Islampur, Gaya",
      year: "2014",
      note: "61.40% | First Division",
      icon: School,
      color: "text-blue-500",
      borderColor: "group-hover:border-blue-500/50",
      glowColor: "group-hover:shadow-[0_0_20px_rgba(59,130,246,0.2)]",
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
  };

  return (
    <section id="certifications" className="relative py-24">
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading title="Academic Credentials" subtitle="Qualification snapshot" className="text-center md:text-left" />

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3"
        >
          {certifications.map((cert) => {
            const Icon = cert.icon;
            return (
              <motion.div
                key={cert.title}
                variants={itemVariants}
                className={`glass-card group relative overflow-hidden rounded-2xl p-8 transition-all duration-300 hover:-translate-y-2 ${cert.borderColor} ${cert.glowColor}`}
              >
                <div className={`pointer-events-none absolute right-0 top-0 h-32 w-32 rounded-bl-full bg-current opacity-[0.03] ${cert.color}`} />

                <div className="mb-6 flex items-start justify-between">
                  <div className={`glass-panel rounded-xl p-4 ${cert.color}`}>
                    <Icon className="h-8 w-8" />
                  </div>
                  <div className="rounded-full border border-white/10 bg-surface/80 px-3 py-1 text-xs font-bold text-gray-300 backdrop-blur-sm">
                    {cert.year}
                  </div>
                </div>

                <h3 className="mb-2 text-xl font-bold leading-tight text-white">
                  {cert.title}
                </h3>
                <p className="mb-3 text-sm text-gray-400">{cert.issuer}</p>

                <div className="mb-6 inline-flex rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-primary">
                  {cert.note}
                </div>

                <div className="mt-auto flex items-center gap-2">
                  <div className="flex w-fit items-center gap-1.5 rounded-full border border-green-500/20 bg-green-500/10 px-3 py-1.5">
                    <CheckCircle2 className="h-3.5 w-3.5 text-green-400" />
                    <span className="text-xs font-semibold uppercase tracking-wider text-green-400">
                      Verified
                    </span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
