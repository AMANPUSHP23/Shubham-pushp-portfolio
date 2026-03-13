import { motion } from "framer-motion";
import { Mail, Phone, FileText } from "lucide-react";

export default function SocialSidebar() {
  const socials = [
    {
      name: "Email",
      icon: Mail,
      href: "mailto:shubhampushp78@gmail.com",
    },
    {
      name: "Call",
      icon: Phone,
      href: "tel:+919570074008",
    },
    {
      name: "CV",
      icon: FileText,
      href: `${import.meta.env.BASE_URL}documents/shubham-pushp-cv.pdf`,
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, x: -50 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 1, duration: 0.8, ease: "easeOut" }}
      className="fixed left-6 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-center gap-4 lg:flex"
    >
      <div className="h-24 w-px bg-gradient-to-b from-transparent to-primary/50" />

      {socials.map((social) => {
        const Icon = social.icon;
        return (
          <div key={social.name} className="group relative">
            <a
              href={social.href}
              target={social.name === "CV" ? "_blank" : undefined}
              rel={social.name === "CV" ? "noreferrer" : undefined}
              className="glass-panel flex h-10 w-10 items-center justify-center rounded-lg text-gray-400 transition-all duration-300 hover:border-primary/50 hover:text-primary hover:shadow-[0_0_15px_rgba(0,212,255,0.3)]"
              aria-label={social.name}
            >
              <Icon className="h-5 w-5" />
            </a>
            <div className="pointer-events-none absolute left-full top-1/2 ml-4 -translate-y-1/2 -translate-x-2 whitespace-nowrap rounded border border-white/10 bg-surface px-2 py-1 text-xs font-medium text-white opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100">
              {social.name}
            </div>
          </div>
        );
      })}

      <div className="h-24 w-px bg-gradient-to-t from-transparent to-primary/50" />
    </motion.div>
  );
}
