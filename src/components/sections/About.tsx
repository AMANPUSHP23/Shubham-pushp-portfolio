import { motion } from "framer-motion";
import SectionHeading from "@/components/SectionHeading";
import { Microscope, Atom, TestTube2, Laptop } from "lucide-react";

export default function About() {
  const highlights = [
    {
      icon: Atom,
      title: "Analytical Chemistry",
      desc: "Experienced in water, wastewater, ambient air, soil, sediment, and coal analysis across multiple laboratory parameters.",
    },
    {
      icon: Microscope,
      title: "Laboratory Execution",
      desc: "Hands-on exposure to sample preparation, sub-sampling, laboratory analysis, and coordination with operational teams.",
    },
    {
      icon: TestTube2,
      title: "Instrument Handling",
      desc: "Worked with TGA, bomb calorimeter, UV-Vis, AAS, flame photometer, BOD incubator, COD digester, GC, and related instruments.",
    },
    {
      icon: Laptop,
      title: "Technical Skills",
      desc: "Proficient in Advanced Diploma in Computer Application (ADCA) with expert typing skills. Confident, dedicated, and a good learner.",
    },
  ];

  return (
    <section id="about" className="relative py-24">
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading title="Profile Summary" subtitle="Professional overview" />

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6 lg:col-span-7"
          >
            <p className="text-lg leading-relaxed text-gray-300">
              I am an M.Sc. Chemistry graduate from Vinoba Bhave University with
              3 years of practical laboratory experience in environmental
              analysis and coal testing. My work has involved handling routine
              and technical testing responsibilities in professional laboratory
              environments at CSIR-CIMFR and IEM, Ranchi.
            </p>
            <p className="text-lg leading-relaxed text-gray-300">
              At the Institute for Environmental Management (IEM), Ranchi, I
              gained experience in preparing and interpreting baseline
              environmental quality reports for water, soil, and air. I
              performed chemical analysis of various water types and conducted
              environmental monitoring for regulatory compliance with JSPCB.
            </p>
            <p className="text-lg leading-relaxed text-gray-300">
              At CSIR-CIMFR, Ranchi, I performed proximate and ultimate analysis
              of coal, including GCV determination using Bomb Calorimeter and
              TGA. I was involved in field coal sampling at major mining sites
              (NTPC Dulanga, Kaniha) and supported quality control activities,
              gaining hands-on experience in coal characterization.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-5">
            {highlights.map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className="glass-card group rounded-2xl p-6"
                >
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 transition-all duration-300 group-hover:scale-110 group-hover:bg-primary/20">
                    <Icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="mb-2 text-lg font-bold text-white">
                    {item.title}
                  </h3>
                  <p className="text-sm text-gray-400">{item.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
