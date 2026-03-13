import { motion } from "framer-motion";
import { Quote, Star, Microscope, FlaskConical, BookOpen } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";

const testimonials = [
  {
    name: "Dr. Swapnil Keshavrao Warkhade",
    role: "Scientist, CSIR-CIMFR Ranchi, Jharkhand",
    quote:
      "Email: swapnilk.warkhade@gmail.com | Contact: 9371549545, 8329932240",
    accent: "primary",
    icon: Microscope,
  },
  {
    name: "Deepak Kumar Rajak",
    role: "Chemist, Jindal Steel & Power Limited, Raipur, Chhattisgarh",
    quote: "Email: rajakdeepak918@gmail.com | Contact: 707712200",
    accent: "accent",
    icon: FlaskConical,
  },
  {
    name: "Satish Kumar Jha",
    role: "Assistant Officer, Quality Department, Grasim Industries Ltd. Chemical Division (Aditya Birla)",
    quote: "Email: satishjha205@gmail.com | Contact: 6370374108",
    accent: "blue",
    icon: BookOpen,
  },
];

const accentClasses = {
  primary: {
    border: "group-hover:border-primary/40",
    icon: "bg-primary/10 text-primary",
    quote: "text-primary/80",
    glow: "group-hover:shadow-[0_20px_60px_rgba(0,212,255,0.12)]",
  },
  accent: {
    border: "group-hover:border-accent/40",
    icon: "bg-accent/10 text-accent",
    quote: "text-accent/80",
    glow: "group-hover:shadow-[0_20px_60px_rgba(0,255,136,0.10)]",
  },
  blue: {
    border: "group-hover:border-blue-400/40",
    icon: "bg-blue-400/10 text-blue-400",
    quote: "text-blue-300/80",
    glow: "group-hover:shadow-[0_20px_60px_rgba(96,165,250,0.10)]",
  },
} as const;

export default function Testimonials() {
  return (
    <section id="testimonials" className="relative py-24">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="References"
          subtitle="Professional contacts"
          className="text-center"
        />

        <div className="mx-auto mb-14 max-w-3xl text-center">
          <p className="text-base leading-relaxed text-gray-400 md:text-lg">
            Contact references listed in the curriculum vitae for academic and
            professional verification.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:gap-8 lg:grid-cols-3">
          {testimonials.map((item, index) => {
            const Icon = item.icon;
            const accent = accentClasses[item.accent];

            return (
              <motion.article
                key={item.name}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.55, delay: index * 0.12 }}
                className={`glass-card group relative overflow-hidden rounded-2xl border border-white/8 p-6 sm:p-8 transition-all duration-300 hover:-translate-y-1 ${accent.border} ${accent.glow}`}
              >
                <div className="absolute right-5 top-5 opacity-10 transition-opacity duration-300 group-hover:opacity-20">
                  <Quote className="h-14 w-14 text-white" />
                </div>

                <div className="mb-6 flex items-center justify-between gap-4">
                  <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${accent.icon}`}>
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="flex items-center gap-1">
                    {[0, 1, 2, 3, 4].map((star) => (
                      <Star key={star} className="h-3.5 w-3.5 fill-current text-primary/80" />
                    ))}
                  </div>
                </div>

                <blockquote className="mb-8 break-words text-sm leading-7 text-gray-200 sm:text-base">
                  {item.quote}
                </blockquote>

                <div className="border-t border-white/8 pt-5">
                  <p className="break-words font-semibold text-white">{item.name}</p>
                  <p className={`mt-1 break-words text-sm leading-6 ${accent.quote}`}>
                    {item.role}
                  </p>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
