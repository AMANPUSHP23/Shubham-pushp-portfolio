import { motion } from "framer-motion";
import {
  Search,
  Activity,
  Pipette,
  ExternalLink,
  Star,
} from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

const MoleculePattern = () => (
  <svg
    width="100"
    height="100"
    viewBox="0 0 100 100"
    className="pointer-events-none absolute bottom-4 right-4 stroke-current text-primary opacity-10 transition-all duration-500 group-hover:scale-110 group-hover:opacity-30"
  >
    <circle cx="20" cy="80" r="8" fill="currentColor" />
    <circle cx="50" cy="50" r="10" fill="currentColor" />
    <circle cx="80" cy="20" r="8" fill="currentColor" />
    <circle cx="80" cy="80" r="6" fill="currentColor" />
    <line x1="26" y1="74" x2="43" y2="57" strokeWidth="2" />
    <line x1="57" y1="43" x2="74" y2="26" strokeWidth="2" />
    <line x1="56" y1="56" x2="75" y2="75" strokeWidth="2" />
  </svg>
);

const projects = [
  {
    title: "Environmental Water & Wastewater Analysis",
    icon: Search,
    description:
      "Worked on surface water, groundwater, drinking water, and wastewater analysis across a broad set of chemical quality parameters.",
    tags: ["Surface Water", "Ground Water", "Drinking Water", "Wastewater"],
    color: "from-primary/20 to-transparent",
    featured: true,
    focus: "Baseline environmental quality reporting and chemical analysis of water, soil, and air.",
    methodology: [
      "Prepared and interpreted baseline environmental quality reports for various environmental matrices.",
      "Performed chemical analysis of drinking, surface, ground, and wastewater for parameters like BOD, COD, DO, TKN, nutrients, heavy metals, and more, following APHA, BIS, and ISO standards.",
      "Conducted ambient air quality monitoring for SO₂, NOx, PM2.5, PM10, Ozone, and other pollutants.",
      "Carried out physio-chemical analysis of soil and sediment, including texture, nutrients, and trace metals.",
      "Prepared statutory environmental monitoring reports for the Jharkhand State Pollution Control Board (JSPCB).",
    ],
    outcome:
      "Developed expertise in environmental data analysis, interpretation, regulatory compliance, and technical report writing.",
  },
  {
    title: "Coal Sampling & Proximate Analysis",
    icon: Activity,
    description:
      "Supported coal sampling, sub-sampling, sample preparation, and proximate analysis during laboratory and field-side assignments.",
    tags: ["Coal Sampling", "TGA", "Bomb Calorimeter", "GCV"],
    color: "from-accent/20 to-transparent",
    featured: false,
    focus: "Coal characterization, laboratory testing, and field sampling at CSIR-CIMFR Ranchi.",
    methodology: [
      "Performed proximate analysis of coal (Moisture, Volatile Matter, Ash, Fixed Carbon).",
      "Determined Gross Calorific Value (GCV) using a Bomb Calorimeter and Thermogravimetric Analyzer (TGA).",
      "Participated in field coal sampling operations at major mining sites like NTPC Dulanga (Odisha), NTPC Kaniha (Odisha), and Piparwar & Amarapali (Jharkhand).",
      "Conducted coal sampling, sub-sampling, and laboratory sample preparation according to standard procedures.",
    ],
    outcome:
      "Gained practical experience in coal characterization, fuel quality assessment, and operation of sophisticated analytical instruments.",
  },
  {
    title: "Air, Soil, Sediment & Contaminant Testing",
    icon: Pipette,
    description:
      "Contributed to environmental testing for atmospheric pollution, soil, sediment, and residue contaminants across multiple metals and field parameters.",
    tags: ["Ambient Air", "Soil", "Sediment", "Contaminants"],
    color: "from-blue-500/20 to-transparent",
    featured: false,
    focus: "Environmental pollutant analysis in laboratory settings.",
    methodology: [
      "Worked on sulphur dioxide, nitrogen dioxide, PM2.5, PM10, ozone, lead, ammonia, arsenic, and nickel in ambient air analysis.",
      "Performed soil and sediment testing for total nitrogen, available phosphorus, available potassium, organic matter, EC, pH, calcium, and calcium plus magnesium.",
      "Handled residue and contaminant analysis involving copper, chromium, lead, nickel, mercury, arsenic, manganese, aluminium, cadmium, lithium, vanadium, selenium, and cobalt.",
    ],
    outcome:
      "Gained broad environmental chemistry exposure across air, soil, sediment, and trace contaminant analysis.",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="relative bg-surface/30 py-24">
      <div className="absolute bottom-0 right-0 top-0 w-px bg-gradient-to-b from-transparent via-accent/20 to-transparent" />
      <div className="absolute bottom-0 left-0 top-0 w-px bg-gradient-to-b from-transparent via-primary/20 to-transparent" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading title="Experience Highlights" subtitle="Laboratory work exposure" />

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, idx) => {
            const Icon = project.icon;

            return (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.15 }}
                className="group relative h-full"
              >
                <div className="absolute -inset-0.5 z-0 rounded-2xl bg-gradient-to-r from-primary via-accent to-primary opacity-0 blur transition duration-500 group-hover:animate-pulse-glow group-hover:opacity-40" />

                <div className="glass-card relative z-10 flex h-full flex-col overflow-hidden rounded-2xl border border-white/5 bg-surface/80 p-6 sm:p-8 transition-colors group-hover:border-primary/50">
                  <div
                    className={`absolute right-0 top-0 h-32 w-32 rounded-bl-full bg-gradient-to-bl ${project.color} opacity-50 transition-opacity group-hover:opacity-80`}
                  />

                  <MoleculePattern />

                  {project.featured && (
                    <div className="glass-panel absolute right-4 top-4 flex max-w-[calc(100%-2rem)] items-center gap-1.5 rounded-full border border-primary/40 px-3 py-1 shadow-[0_0_10px_rgba(0,212,255,0.2)]">
                      <Star className="h-3 w-3 fill-primary text-primary" />
                      <span className="text-[10px] font-bold uppercase tracking-wider text-primary">
                        Featured
                      </span>
                    </div>
                  )}

                  <div className="glass-panel relative z-10 mb-6 flex h-14 w-14 items-center justify-center rounded-xl border border-primary/20 bg-background/50 transition-transform duration-300 group-hover:scale-110 group-hover:shadow-[0_0_15px_rgba(0,212,255,0.3)]">
                    <Icon className="h-7 w-7 text-primary" />
                  </div>

                  <h3 className="relative z-10 mb-4 text-xl font-bold text-white">
                    {project.title}
                  </h3>

                  <p className="relative z-10 mb-8 flex-grow leading-relaxed text-gray-400 transition-colors group-hover:text-gray-300">
                    {project.description}
                  </p>

                  <div className="relative z-10 mt-auto">
                    <div className="mb-6 flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-md border border-white/10 bg-white/5 px-2.5 py-1 text-xs font-medium text-primary-dark transition-colors group-hover:border-primary/30 group-hover:text-primary"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <Dialog>
                      <DialogTrigger asChild>
                        <button className="flex w-full items-center justify-between rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm font-semibold text-white transition-colors hover:border-primary/30 hover:text-primary sm:w-auto sm:justify-start sm:rounded-none sm:border-0 sm:bg-transparent sm:p-0 group-hover:text-primary">
                          View Details <ExternalLink className="h-4 w-4" />
                        </button>
                      </DialogTrigger>
                      <DialogContent className="border-white/10 bg-surface text-white sm:max-w-2xl">
                        <DialogHeader>
                          <DialogTitle className="pr-8 text-left text-xl text-white sm:text-2xl">
                            <span className="flex items-start gap-3">
                              <span className="mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                                <Icon className="h-5 w-5" />
                              </span>
                              <span>{project.title}</span>
                            </span>
                          </DialogTitle>
                          <DialogDescription className="text-left text-sm leading-relaxed text-gray-300 sm:text-base">
                            {project.description}
                          </DialogDescription>
                        </DialogHeader>

                        <div className="grid gap-6 md:grid-cols-[1.1fr_0.9fr]">
                          <div className="rounded-2xl border border-white/8 bg-background/30 p-4 sm:p-5">
                            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.28em] text-primary/75">
                              Work Focus
                            </p>
                            <p className="text-sm leading-7 text-gray-200">
                              {project.focus}
                            </p>
                          </div>

                          <div className="rounded-2xl border border-white/8 bg-background/30 p-4 sm:p-5">
                            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.28em] text-primary/75">
                              Areas Covered
                            </p>
                            <div className="flex flex-wrap gap-2">
                              {project.tags.map((tag) => (
                                <span
                                  key={tag}
                                  className="rounded-full border border-primary/20 bg-primary/8 px-3 py-1 text-xs font-medium text-primary"
                                >
                                  {tag}
                                </span>
                              ))}
                            </div>
                          </div>
                        </div>

                        <div className="rounded-2xl border border-white/8 bg-background/20 p-4 sm:p-6">
                          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.28em] text-primary/75">
                            Detailed Responsibilities
                          </p>
                          <div className="space-y-3">
                            {project.methodology.map((step, stepIndex) => (
                              <div key={step} className="flex gap-3 text-sm leading-7 text-gray-200">
                                <span className="mt-1 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-primary/20 bg-primary/10 text-xs font-semibold text-primary">
                                  {stepIndex + 1}
                                </span>
                                <p>{step}</p>
                              </div>
                            ))}
                          </div>
                        </div>

                        <div className="rounded-2xl border border-accent/15 bg-accent/5 p-4 sm:p-6">
                          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.28em] text-accent/80">
                            Professional Outcome
                          </p>
                          <p className="text-sm leading-7 text-gray-200">
                            {project.outcome}
                          </p>
                        </div>
                      </DialogContent>
                    </Dialog>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
