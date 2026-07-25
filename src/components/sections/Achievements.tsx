import { motion } from "framer-motion";
import SectionHeading from "@/components/SectionHeading";
import { Trophy, Award, Target, Star, CheckCircle, FileText } from "lucide-react";

export default function Achievements() {
  const achievements = [
    {
      icon: Award,
      title: "M.Sc. Chemistry | 77%",
      desc: "Completed Master of Science in Chemistry from Vinoba Bhave University with First Division in 2019.",
      year: "2019",
    },
    {
      icon: Target,
      title: "Technical Executive (Lab)",
      desc: "Handled environmental sample analysis for water, wastewater, air, soil, sediment, and residue contaminants.",
      year: "Role",
    },
    {
      icon: Trophy,
      title: "Project Associate - I",
      desc: "Worked on coal sampling, proximate analysis, GCV determination, and laboratory support at CSIR-CIMFR Ranchi.",
      year: "Role",
    },
    {
      icon: Star,
      title: "Matriculation | 83%",
      desc: "Secured 83% with First Division from S.S. High School, Chatra in 2011.",
      year: "2011",
    },
    {
      icon: CheckCircle,
      title: "NABL Training",
      desc: "Completed NABL training on Measurement Uncertainty in Conformity Assessment (ISO/IEC/17025).",
      year: "Cert",
    },
    {
      icon: FileText,
      title: "Proficiency Testing",
      desc: "Experienced in proficiency testing for water/wastewater analysis and NABL accreditation audits (ISO/IEC/17025).",
      year: "Exp",
    },
  ];

  return (
    <section id="achievements" className="relative py-24">
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading title="Highlights" subtitle="Academic & professional milestones" className="text-center md:text-left" />

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
          {achievements.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="glass-card group relative flex flex-col items-center overflow-hidden rounded-2xl p-6 text-center"
              >
                <div className="absolute inset-0 z-0 -translate-x-full bg-gradient-to-r from-transparent via-white/5 to-transparent group-hover:animate-[shimmer_1.5s_infinite]" />

                <div className="absolute right-4 top-4 rounded-md border border-primary/20 bg-primary/10 px-2 py-1 text-xs font-bold text-primary/60 transition-colors group-hover:text-primary">
                  {item.year}
                </div>

                <div className="relative mb-6 mt-4 h-24 w-24">
                  <div className="absolute inset-0 rounded-full border-2 border-primary/0 opacity-20 group-hover:border-primary/50 group-hover:animate-ping" />
                  <div className="absolute inset-2 rounded-full border border-accent/0 group-hover:border-accent/40 group-hover:animate-spin" style={{ animationDuration: "3s" }} />

                  <div className="absolute inset-0 z-10 flex items-center justify-center rounded-full border border-primary/20 bg-surface transition-all duration-500 group-hover:border-primary/50 group-hover:bg-primary/10 group-hover:shadow-[0_0_20px_rgba(0,212,255,0.4)]">
                    <Icon className="h-10 w-10 text-primary transition-all duration-300 group-hover:scale-110 group-hover:text-white" />
                  </div>
                </div>

                <h3 className="relative z-10 mb-3 text-lg font-bold text-white transition-colors group-hover:text-primary">
                  {item.title}
                </h3>
                <p className="relative z-10 text-sm leading-relaxed text-gray-400">
                  {item.desc}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
