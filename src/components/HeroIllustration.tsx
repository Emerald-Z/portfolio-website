export default function HeroIllustration() {
  return (
    <svg
      viewBox="0 0 320 380"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full max-w-xs"
      aria-hidden="true"
    >
      {/* Body */}
      <ellipse cx="160" cy="290" rx="72" ry="52" fill="#D6EAF5" stroke="#8FB6D8" strokeWidth="2" />

      {/* Left arm */}
      <path
        d="M100 270 Q72 255 60 230 Q55 215 68 212 Q80 210 88 228 Q95 248 108 262"
        stroke="#8FB6D8"
        strokeWidth="2.5"
        strokeLinecap="round"
        fill="none"
      />
      <circle cx="62" cy="210" r="8" fill="#C7E3F3" stroke="#8FB6D8" strokeWidth="2" />

      {/* Right arm */}
      <path
        d="M220 270 Q248 255 260 230 Q265 215 252 212 Q240 210 232 228 Q225 248 212 262"
        stroke="#8FB6D8"
        strokeWidth="2.5"
        strokeLinecap="round"
        fill="none"
      />
      <circle cx="258" cy="210" r="8" fill="#243A5E" stroke="#243A5E" strokeWidth="2" />

      {/* Neck */}
      <rect x="148" y="195" width="24" height="28" rx="12" fill="#C7E3F3" stroke="#8FB6D8" strokeWidth="1.5" />

      {/* Head */}
      <ellipse cx="160" cy="168" rx="56" ry="60" fill="#F5F9FD" stroke="#8FB6D8" strokeWidth="2" />

      {/* Hair */}
      <path
        d="M104 152 Q100 108 120 88 Q140 68 160 66 Q180 64 200 84 Q220 104 216 152"
        fill="#8FB6D8"
        stroke="#5F86A6"
        strokeWidth="1.5"
      />
      <path
        d="M118 130 Q115 110 124 100 Q134 90 148 92"
        stroke="#5F86A6"
        strokeWidth="1.5"
        strokeLinecap="round"
        fill="none"
      />

      {/* Eyes */}
      <path d="M140 168 Q145 163 150 168" stroke="#243A5E" strokeWidth="2.5" strokeLinecap="round" fill="none" />
      <path d="M170 168 Q175 163 180 168" stroke="#243A5E" strokeWidth="2.5" strokeLinecap="round" fill="none" />

      {/* Nose */}
      <path d="M158 178 Q160 183 162 178" stroke="#8FB6D8" strokeWidth="1.5" strokeLinecap="round" fill="none" />

      {/* Smile */}
      <path d="M148 190 Q160 199 172 190" stroke="#243A5E" strokeWidth="2" strokeLinecap="round" fill="none" />

      {/* Laptop */}
      <rect x="112" y="310" width="96" height="58" rx="6" fill="#F5F9FD" stroke="#8FB6D8" strokeWidth="2" />
      <rect x="116" y="314" width="88" height="44" rx="4" fill="#D6EAF5" />
      <line x1="124" y1="323" x2="196" y2="323" stroke="#8FB6D8" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="124" y1="330" x2="180" y2="330" stroke="#C7E3F3" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="124" y1="337" x2="188" y2="337" stroke="#C7E3F3" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="124" y1="344" x2="165" y2="344" stroke="#C7E3F3" strokeWidth="1.5" strokeLinecap="round" />
      <rect x="168" y="341" width="6" height="8" rx="1" fill="#243A5E" />
      <rect x="100" y="366" width="120" height="8" rx="4" fill="#C7E3F3" stroke="#8FB6D8" strokeWidth="1.5" />

      {/* Decorative dots */}
      <circle cx="52" cy="160" r="5" fill="#C7E3F3" />
      <circle cx="42" cy="175" r="3" fill="#8FB6D8" />
      <circle cx="268" cy="160" r="5" fill="#C7E3F3" />
      <circle cx="278" cy="175" r="3" fill="#8FB6D8" />
      <circle cx="160" cy="44" r="5" fill="#243A5E" opacity="0.25" />
      <circle cx="175" cy="38" r="3" fill="#243A5E" opacity="0.15" />
    </svg>
  )
}
