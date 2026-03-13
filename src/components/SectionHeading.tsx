import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  className?: string;
}

export default function SectionHeading({ title, subtitle, className }: SectionHeadingProps) {
  return (
    <div className={cn("mb-12 md:mb-16", className)}>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.5 }}
      >
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">
          {title}<span className="text-primary">.</span>
        </h2>
        {subtitle && (
          <p className="text-primary/80 font-medium tracking-wide uppercase text-sm md:text-base">
            {subtitle}
          </p>
        )}
        <div className="h-1 w-20 bg-gradient-to-r from-primary to-accent rounded-full mt-6" />
      </motion.div>
    </div>
  );
}
