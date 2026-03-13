import { useState } from "react";
import { motion } from "framer-motion";
import SectionHeading from "@/components/SectionHeading";
import { Mail, MapPin, Phone, Send } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function Contact() {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      setFormData({ name: "", email: "", message: "" });
      toast({
        title: "Message Saved",
        description: "Your message has been noted.",
      });
    }, 1500);
  };

  return (
    <section id="contact" className="relative border-t border-white/5 bg-surface/40 py-24">
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading title="Contact" />

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="mb-6 text-2xl font-bold text-white">
              Contact Information
            </h3>
            <div className="space-y-6">
              <div className="group flex items-center gap-4">
                <div className="glass-panel flex h-12 w-12 items-center justify-center rounded-xl transition-colors group-hover:border-primary/50">
                  <Mail className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="text-sm font-medium uppercase tracking-wider text-gray-500">
                    Email
                  </p>
                  <a
                    href="mailto:shubhampushp78@gmail.com"
                    className="break-all font-medium text-white transition-colors hover:text-primary"
                  >
                    shubhampushp78@gmail.com
                  </a>
                </div>
              </div>

              <div className="group flex items-center gap-4">
                <div className="glass-panel flex h-12 w-12 items-center justify-center rounded-xl transition-colors group-hover:border-accent/50">
                  <Phone className="h-5 w-5 text-accent" />
                </div>
                <div>
                  <p className="text-sm font-medium uppercase tracking-wider text-gray-500">
                    Contact Number
                  </p>
                  <a
                    href="tel:+919570074008"
                    className="font-medium text-white transition-colors hover:text-accent"
                  >
                    9570074008
                  </a>
                </div>
              </div>

              <div className="group flex items-center gap-4">
                <div className="glass-panel flex h-12 w-12 items-center justify-center rounded-xl transition-colors group-hover:border-blue-500/50">
                  <MapPin className="h-5 w-5 text-blue-500" />
                </div>
                <div>
                  <p className="text-sm font-medium uppercase tracking-wider text-gray-500">
                    Address
                  </p>
                  <p className="break-words font-medium text-white">
                    Dibha Mohalla, PO-Chatra, PS-Chatra, Dist-Chatra, Jharkhand
                    825401
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <form onSubmit={handleSubmit} className="glass-card space-y-6 rounded-2xl p-8">
              <div>
                <label htmlFor="name" className="mb-2 block text-sm font-medium text-gray-300">
                  Full Name
                </label>
                <input
                  type="text"
                  id="name"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full rounded-xl border border-white/10 bg-background px-4 py-3 text-white placeholder-gray-500 transition-all focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                  placeholder="Your full name"
                />
              </div>

              <div>
                <label htmlFor="email" className="mb-2 block text-sm font-medium text-gray-300">
                  Email Address
                </label>
                <input
                  type="email"
                  id="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full rounded-xl border border-white/10 bg-background px-4 py-3 text-white placeholder-gray-500 transition-all focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                  placeholder="your@email.com"
                />
              </div>

              <div>
                <label htmlFor="message" className="mb-2 block text-sm font-medium text-gray-300">
                  Message
                </label>
                <textarea
                  id="message"
                  required
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full resize-none rounded-xl border border-white/10 bg-background px-4 py-3 text-white placeholder-gray-500 transition-all focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                  placeholder="Write your message here..."
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-primary py-4 font-bold text-primary-foreground shadow-[0_0_20px_rgba(0,212,255,0.2)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_0_30px_rgba(0,212,255,0.4)] disabled:cursor-not-allowed disabled:opacity-70"
              >
                {isSubmitting ? (
                  "Sending..."
                ) : (
                  <>
                    Send Message <Send className="h-4 w-4" />
                  </>
                )}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
