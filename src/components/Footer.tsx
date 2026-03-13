import { FlaskConical } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-background py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <FlaskConical className="w-5 h-5 text-primary" />
          <span className="font-display font-bold text-lg text-white">
            Shubham <span className="text-primary">Pushp</span>
          </span>
        </div>
        <p className="text-gray-500 text-sm">
          &copy; {new Date().getFullYear()} Shubham Pushp. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
