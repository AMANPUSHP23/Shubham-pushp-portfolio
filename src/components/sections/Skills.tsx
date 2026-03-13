import { motion } from "framer-motion";
import SectionHeading from "@/components/SectionHeading";
import { FlaskConical, Monitor, Users } from "lucide-react";

export default function Skills() {
  const skillCategories = [
    {
      title: "Analytical Domains",
      icon: FlaskConical,
      isProgress: true,
      skills: [
        { name: "Water & Wastewater Analysis", value: 92 },
        { name: "Coal Analysis", value: 88 },
        { name: "Ambient Air Analysis", value: 84 },
        { name: "Soil & Sediment Analysis", value: 82 },
        { name: "Sample Preparation", value: 90 },
      ],
    },
    {
      title: "Instrument Exposure",
      icon: Monitor,
      isProgress: false,
      skills: [
        { name: "TGA-701", value: 0 },
        { name: "Bomb Calorimeter", value: 0 },
        { name: "UV-Visible Spectrophotometer", value: 0 },
        { name: "Atomic Absorption Spectrophotometer", value: 0 },
        { name: "Flame Photometer", value: 0 },
        { name: "BOD Incubator", value: 0 },
        { name: "COD Digester", value: 0 },
        { name: "Gas Chromatography", value: 0 },
        { name: "Digital pH Meter", value: 0 },
        { name: "Muffle Furnace", value: 0 },
      ],
    },
    {
      title: "Professional Strengths",
      icon: Users,
      isProgress: false,
      skills: [
        { name: "Confident", value: 0 },
        { name: "Dedicated", value: 0 },
        { name: "Optimistic", value: 0 },
        { name: "Punctual", value: 0 },
        { name: "Hard Working", value: 0 },
        { name: "Good Learner", value: 0 },
        { name: "Good Listener", value: 0 },
      ],
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  return (
    <section id="skills" className="relative py-24">
      <div className="pointer-events-none absolute right-0 top-1/4 h-[500px] w-[500px] rounded-full bg-accent/5 blur-[100px]" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading title="Technical Competencies" subtitle="Skills & laboratory strengths" />

        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {skillCategories.map((category, idx) => {
            const Icon = category.icon;
            return (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.2 }}
                className="glass-card flex h-full flex-col rounded-2xl p-8"
              >
                <h3 className="mb-8 flex items-center gap-3 font-display text-xl font-bold text-white">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-primary/20 bg-primary/10">
                    <Icon className="h-5 w-5 text-primary" />
                  </div>
                  {category.title}
                </h3>

                <motion.div
                  variants={containerVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  className={
                    category.isProgress
                      ? "space-y-5"
                      : "mt-auto flex flex-wrap gap-3"
                  }
                >
                  {category.skills.map((skill, sIdx) =>
                    category.isProgress ? (
                      <motion.div
                        key={skill.name}
                        variants={itemVariants}
                        className="w-full"
                      >
                        <div className="mb-1 flex justify-between">
                          <span className="text-sm font-medium text-gray-300">
                            {skill.name}
                          </span>
                          <span className="text-sm font-medium text-primary">
                            {skill.value}%
                          </span>
                        </div>
                        <div className="h-2 w-full overflow-hidden rounded-full border border-white/5 bg-surface/80">
                          <motion.div
                            initial={{ width: 0 }}
                            whileInView={{ width: `${skill.value}%` }}
                            viewport={{ once: true }}
                            transition={{
                              duration: 1,
                              delay: 0.2 + sIdx * 0.1,
                              ease: "easeOut",
                            }}
                            className="relative h-2 rounded-full bg-gradient-to-r from-primary to-accent"
                          >
                            <div className="absolute inset-0 animate-pulse-glow bg-white/20" />
                          </motion.div>
                        </div>
                      </motion.div>
                    ) : (
                      <motion.div
                        key={skill.name}
                        variants={itemVariants}
                        className="cursor-default rounded-lg border border-primary/20 bg-surface/80 px-4 py-2 text-sm font-medium text-gray-300 shadow-[0_0_10px_rgba(0,212,255,0.05)] transition-all hover:border-primary/60 hover:text-white hover:shadow-[0_0_15px_rgba(0,212,255,0.2)]"
                      >
                        {skill.name}
                      </motion.div>
                    ),
                  )}
                </motion.div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
