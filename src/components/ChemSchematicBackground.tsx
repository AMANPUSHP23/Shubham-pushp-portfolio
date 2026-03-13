export default function ChemSchematicBackground() {
  return (
    <div className="pointer-events-none absolute inset-0 z-[1] overflow-hidden">
      <svg
        viewBox="0 0 1600 900"
        className="h-full w-full opacity-[0.16]"
        aria-hidden="true"
      >
        <defs>
          <pattern
            id="chem-grid"
            width="64"
            height="64"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 64 0 L 0 0 0 64"
              fill="none"
              stroke="rgba(255,255,255,0.06)"
              strokeWidth="1"
            />
          </pattern>
          <linearGradient id="chem-line" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="rgba(0,212,255,0.04)" />
            <stop offset="50%" stopColor="rgba(0,212,255,0.18)" />
            <stop offset="100%" stopColor="rgba(0,255,136,0.06)" />
          </linearGradient>
          <radialGradient id="chem-node" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="rgba(255,255,255,0.9)" />
            <stop offset="35%" stopColor="rgba(0,212,255,0.55)" />
            <stop offset="100%" stopColor="rgba(0,212,255,0)" />
          </radialGradient>
        </defs>

        <rect width="1600" height="900" fill="url(#chem-grid)" />

        <g transform="translate(960 170)">
          <path
            d="M0 130 L110 65 L220 130 L220 260 L110 325 L0 260 Z"
            fill="none"
            stroke="url(#chem-line)"
            strokeWidth="2"
          />
          <path
            d="M110 65 L110 -25 M220 130 L320 85 M220 260 L310 315 M0 260 L-100 315 M0 130 L-90 85"
            fill="none"
            stroke="url(#chem-line)"
            strokeWidth="1.5"
          />
          <circle cx="0" cy="130" r="18" fill="url(#chem-node)" />
          <circle cx="110" cy="65" r="18" fill="url(#chem-node)" />
          <circle cx="220" cy="130" r="18" fill="url(#chem-node)" />
          <circle cx="220" cy="260" r="18" fill="url(#chem-node)" />
          <circle cx="110" cy="325" r="18" fill="url(#chem-node)" />
          <circle cx="0" cy="260" r="18" fill="url(#chem-node)" />
          <circle cx="110" cy="-25" r="12" fill="url(#chem-node)" />
          <circle cx="320" cy="85" r="12" fill="url(#chem-node)" />
          <circle cx="310" cy="315" r="12" fill="url(#chem-node)" />
          <circle cx="-100" cy="315" r="12" fill="url(#chem-node)" />
          <circle cx="-90" cy="85" r="12" fill="url(#chem-node)" />
        </g>

        <g opacity="0.5">
          <path
            d="M180 710 C320 620, 460 620, 610 710"
            fill="none"
            stroke="rgba(255,255,255,0.06)"
            strokeWidth="1.2"
          />
          <path
            d="M1040 690 C1170 610, 1310 610, 1460 690"
            fill="none"
            stroke="rgba(255,255,255,0.05)"
            strokeWidth="1.2"
          />
        </g>
      </svg>
    </div>
  );
}
