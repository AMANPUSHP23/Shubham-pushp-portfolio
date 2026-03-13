import { motion } from "framer-motion";
import SectionHeading from "@/components/SectionHeading";
import { GraduationCap, Calendar, MapPin } from "lucide-react";

export default function Education() {
  const educationData = [
    {
      degree: "Master of Science (M.Sc.) - Chemistry",
      institution: "Vinoba Bhave University",
      period: "2019",
      location: "Hazaribagh, Jharkhand",
      details:
        "Completed M.Sc. in Chemistry with 77% and First Division.",
      grade: "77% | First Division",
    },
    {
      degree: "Bachelor of Science (B.Sc.) - Chemistry",
      institution: "Chatra College",
      period: "2017",
      location: "Chatra, Jharkhand",
      details:
        "Completed B.Sc. in Chemistry with 64% and First Division.",
      grade: "64% | First Division",
    },
    {
      degree: "Intermediate of Science",
      institution: "Sri B.K. Singh H/S",
      period: "2014",
      location: "Islampur, Gaya, Bihar",
      details:
        "Completed Intermediate of Science with 61.40% and First Division.",
      grade: "61.40% | First Division",
    },
    {
      degree: "Matriculation",
      institution: "S.S. High School",
      period: "2011",
      location: "Chatra, Jharkhand",
      details: "Completed matriculation with 83% and First Division.",
      grade: "83% | First Division",
    },
  ];

  return (
    <section id="education" className="relative bg-surface/30 py-24">
      <div className="absolute left-0 right-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent" />

      <div className="relative z-10 mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Academic Journey"
          subtitle="Education & Academic Record"
          className="text-center"
        />

        <div className="relative mt-16">
          <div className="absolute bottom-0 left-[20px] top-0 w-px bg-gradient-to-b from-primary/50 via-primary/10 to-transparent md:left-1/2 md:-translate-x-1/2" />

          <div className="space-y-12 md:space-y-16">
            {educationData.map((edu, index) => (
              <motion.div
                key={edu.degree}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6 }}
                className={`relative flex flex-col items-start ${
                  index % 2 === 0 ? "md:flex-row-reverse" : "md:flex-row"
                }`}
              >
                <div className="absolute left-[20px] z-10 mt-1.5 h-4 w-4 -translate-x-1/2 rounded-full border-2 border-primary bg-surface shadow-[0_0_10px_rgba(0,212,255,0.5)] md:left-1/2 md:mt-0" />

                <div
                  className={`ml-10 w-[calc(100%-2.5rem)] md:ml-0 md:w-1/2 ${
                    index % 2 === 0
                      ? "md:pl-12"
                      : "text-left md:pr-12 md:text-right"
                  }`}
                >
                  <div className="glass-card group relative overflow-hidden rounded-2xl border border-primary/10 p-8">
                    <div
                      className={`mb-4 flex items-center gap-3 ${
                        index % 2 === 0
                          ? "justify-start"
                          : "justify-start md:justify-end"
                      }`}
                    >
                      <div className="rounded-lg bg-primary/10 p-2 text-primary">
                        <GraduationCap className="h-5 w-5" />
                      </div>
                      <h3 className="text-xl font-bold text-white">
                        {edu.degree}
                      </h3>
                    </div>

                    <h4 className="mb-3 text-lg font-medium text-primary">
                      {edu.institution}
                    </h4>

                    <div
                      className={`mb-4 flex flex-col gap-2 text-sm text-gray-400 ${
                        index % 2 === 0
                          ? "items-start"
                          : "items-start md:items-end"
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <Calendar className="h-4 w-4" />
                        <span>{edu.period}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <MapPin className="h-4 w-4" />
                        <span>{edu.location}</span>
                      </div>
                    </div>

                    <p className="mb-4 leading-relaxed text-gray-300">
                      {edu.details}
                    </p>

                    <div className="inline-block rounded-md border border-accent/20 bg-accent/10 px-3 py-1 text-sm font-medium text-accent">
                      {edu.grade}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
