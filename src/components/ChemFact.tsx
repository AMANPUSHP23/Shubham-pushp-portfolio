export default function ChemFact() {
  const facts = [
    "⚗️ The human body contains enough carbon to make 900 pencils",
    "🔬 There are more atoms in a glass of water than glasses of water in all the oceans",
    "⚛️ Helium is the only element that cannot be solidified by cooling alone",
    "🧪 Hot water freezes faster than cold water - this is called the Mpemba effect",
    "💧 Water expands by 9% when it freezes",
    "🌡️ Gallium melts in your hand at just 29.76°C",
  ];

  return (
    <div className="w-full bg-surface py-3 border-y border-white/5 overflow-hidden flex whitespace-nowrap z-20 relative">
      <div className="animate-[marquee_30s_linear_infinite] flex items-center shrink-0">
        {[...facts, ...facts].map((fact, idx) => (
          <span key={idx} className="mx-8 text-sm font-medium text-gray-300 flex items-center gap-2">
            {fact}
          </span>
        ))}
      </div>
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}} />
    </div>
  );
}
