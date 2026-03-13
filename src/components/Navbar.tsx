import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  FlaskConical,
  Menu,
  X,
  Sun,
  Moon,
  ArrowUpRight,
} from "lucide-react";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { name: "About", href: "#about" },
  { name: "Education", href: "#education" },
  { name: "Skills", href: "#skills" },
  { name: "Experience", href: "#projects" },
  { name: "Achievements", href: "#achievements" },
  { name: "References", href: "#testimonials" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isLightMode, setIsLightMode] = useState(false);
  const [activeSection, setActiveSection] = useState("#hero");

  useEffect(() => {
    document.documentElement.classList.toggle("light", isLightMode);
  }, [isLightMode]);

  useEffect(() => {
    const sectionIds = ["#hero", ...NAV_LINKS.map((link) => link.href)];

    const handleScroll = () => {
      const scrollY = window.scrollY;
      setIsScrolled(scrollY > 24);

      const documentHeight =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;
      const progress = documentHeight > 0 ? (scrollY / documentHeight) * 100 : 0;
      setScrollProgress(progress);

      let currentSection = "#hero";
      for (const id of sectionIds) {
        const section = document.querySelector(id);
        if (!section) continue;

        const top = section.getBoundingClientRect().top + window.scrollY;
        if (scrollY >= top - 140) {
          currentSection = id;
        }
      }

      setActiveSection(currentSection);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string,
  ) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);
    setActiveSection(href);

    const element = document.querySelector(href);
    if (!element) return;

    const top = element.getBoundingClientRect().top + window.scrollY - 88;
    window.scrollTo({ top, behavior: "smooth" });
  };

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="fixed inset-x-0 top-0 z-50"
    >
      <div className="absolute inset-x-0 top-0 h-px bg-white/8" />
      <div className="absolute left-0 top-0 h-[2px] w-full bg-white/5">
        <div
          className="h-full bg-gradient-to-r from-primary via-cyan-300 to-accent transition-[width] duration-150"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      <div className="mx-auto max-w-7xl px-4 pt-4 sm:px-6 lg:px-8">
        <div
          className={cn(
            "rounded-2xl border transition-all duration-300",
            isScrolled
              ? "border-white/10 bg-background/78 shadow-[0_18px_55px_rgba(0,0,0,0.28)] backdrop-blur-xl"
              : "border-white/6 bg-background/28 backdrop-blur-md",
          )}
        >
          <div className="flex items-center justify-between gap-4 px-4 py-3 sm:px-5 xl:py-2.5">
            <a
              href="#hero"
              onClick={(e) => scrollToSection(e, "#hero")}
              className="flex min-w-0 items-center gap-3"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-primary/25 bg-primary/10 text-primary shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] xl:h-10 xl:w-10">
                <FlaskConical className="h-5 w-5 xl:h-4.5 xl:w-4.5" />
              </div>
              <div className="min-w-0">
                <p className="truncate font-display text-lg font-semibold tracking-tight text-white xl:text-[1.05rem]">
                  Shubham Pushp
                </p>
                <p className="truncate text-[11px] uppercase tracking-[0.24em] text-gray-400">
                  Research Profile
                </p>
              </div>
            </a>

            <nav className="hidden items-center gap-1 rounded-full border border-white/8 bg-white/[0.03] px-2 py-1.5 xl:flex">
              {NAV_LINKS.map((link) => {
                const isActive = activeSection === link.href;

                return (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={(e) => scrollToSection(e, link.href)}
                    className={cn(
                      "rounded-full px-3 py-1.5 text-sm font-medium transition-all duration-200",
                      isActive
                        ? "bg-primary/14 text-white shadow-[inset_0_0_0_1px_rgba(0,212,255,0.22)]"
                        : "text-gray-300 hover:bg-white/[0.04] hover:text-white",
                    )}
                  >
                    {link.name}
                  </a>
                );
              })}
            </nav>

            <div className="hidden items-center gap-2.5 xl:flex">
              <a
                href="#contact"
                onClick={(e) => scrollToSection(e, "#contact")}
                className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-sm font-semibold text-white transition-all duration-200 hover:border-primary/50 hover:bg-primary/16"
              >
                Contact
                <ArrowUpRight className="h-4 w-4 text-primary" />
              </a>
              <button
                onClick={() => setIsLightMode((current) => !current)}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-gray-300 transition-colors hover:text-white"
                aria-label="Toggle theme"
              >
                {isLightMode ? (
                  <Sun className="h-4 w-4" />
                ) : (
                  <Moon className="h-4 w-4" />
                )}
              </button>
            </div>

            <div className="flex items-center gap-2 xl:hidden">
              <button
                onClick={() => setIsLightMode((current) => !current)}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-gray-300 transition-colors hover:text-white"
                aria-label="Toggle theme"
              >
                {isLightMode ? (
                  <Sun className="h-4 w-4" />
                ) : (
                  <Moon className="h-4 w-4" />
                )}
              </button>
              <button
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-gray-300 transition-colors hover:text-white"
                onClick={() => setIsMobileMenuOpen((current) => !current)}
                aria-label="Toggle navigation menu"
              >
                {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>
          </div>

          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="border-t border-white/8 xl:hidden"
            >
              <nav className="space-y-2 px-4 py-4">
                {NAV_LINKS.map((link) => {
                  const isActive = activeSection === link.href;

                  return (
                    <a
                      key={link.name}
                      href={link.href}
                      onClick={(e) => scrollToSection(e, link.href)}
                      className={cn(
                        "flex items-center justify-between rounded-xl px-4 py-3 text-sm font-medium transition-colors",
                        isActive
                          ? "bg-primary/10 text-white"
                          : "text-gray-300 hover:bg-white/[0.04] hover:text-white",
                      )}
                    >
                      <span>{link.name}</span>
                      <ArrowUpRight className="h-4 w-4 text-primary/80" />
                    </a>
                  );
                })}
              </nav>
            </motion.div>
          )}
        </div>
      </div>
    </motion.header>
  );
}
