export default function HeroStudent({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 500 500" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      {/* Background decorative elements */}
      <circle cx="250" cy="250" r="200" fill="#ede9fe" opacity="0.5" />
      <circle cx="380" cy="120" r="30" fill="#fce7f3" />
      <circle cx="100" cy="380" r="20" fill="#e0f2fe" />
      <circle cx="420" cy="350" r="15" fill="#fef3c7" />

      {/* Desk */}
      <rect x="120" y="320" rx="8" width="260" height="12" fill="#c4b5fd" />
      <rect x="130" y="332" rx="0" width="10" height="60" fill="#a78bfa" />
      <rect x="360" y="332" rx="0" width="10" height="60" fill="#a78bfa" />

      {/* Laptop on desk */}
      <rect x="180" y="280" rx="4" width="120" height="40" fill="#312e81" />
      <rect x="185" y="285" rx="2" width="110" height="30" fill="#818cf8" />
      <rect x="170" y="316" rx="2" width="140" height="6" fill="#4c1d95" />
      {/* Screen content lines */}
      <rect x="195" y="292" width="40" height="3" rx="1" fill="#c4b5fd" />
      <rect x="195" y="299" width="60" height="3" rx="1" fill="#c4b5fd" />
      <rect x="195" y="306" width="30" height="3" rx="1" fill="#c4b5fd" />

      {/* Book on desk */}
      <rect x="310" y="298" rx="3" width="50" height="22" fill="#f59e0b" transform="rotate(-5 335 309)" />
      <rect x="312" y="300" rx="2" width="46" height="18" fill="#fef3c7" transform="rotate(-5 335 309)" />

      {/* Person - woman in hijab studying */}
      {/* Hijab */}
      <ellipse cx="250" cy="210" rx="55" ry="60" fill="#7c3aed" />
      <ellipse cx="250" cy="195" rx="45" ry="45" fill="#7c3aed" />
      {/* Hijab drape */}
      <path d="M200 220 Q200 280 220 310 L210 310 Q190 270 195 220Z" fill="#6d28d9" />
      <path d="M300 220 Q300 280 280 310 L290 310 Q310 270 305 220Z" fill="#6d28d9" />

      {/* Face */}
      <ellipse cx="250" cy="215" rx="32" ry="35" fill="#D4A574" />

      {/* Eyes */}
      <ellipse cx="238" cy="210" rx="4" ry="5" fill="#1e1b4b" />
      <ellipse cx="262" cy="210" rx="4" ry="5" fill="#1e1b4b" />
      <circle cx="236" cy="208" r="1.5" fill="white" />
      <circle cx="260" cy="208" r="1.5" fill="white" />

      {/* Eyebrows */}
      <path d="M232 202 Q238 198 244 202" stroke="#4a3728" strokeWidth="2" fill="none" strokeLinecap="round" />
      <path d="M256 202 Q262 198 268 202" stroke="#4a3728" strokeWidth="2" fill="none" strokeLinecap="round" />

      {/* Smile */}
      <path d="M242 225 Q250 232 258 225" stroke="#4a3728" strokeWidth="2" fill="none" strokeLinecap="round" />

      {/* Body - modest long sleeve top */}
      <path d="M220 270 Q250 260 280 270 L290 320 L210 320Z" fill="#8b5cf6" />
      {/* Sleeves */}
      <path d="M220 275 L185 300 L190 310 L225 290Z" fill="#8b5cf6" />
      <path d="M280 275 L315 300 L310 310 L275 290Z" fill="#8b5cf6" />

      {/* Hands */}
      <ellipse cx="195" cy="305" rx="10" ry="8" fill="#D4A574" />
      <ellipse cx="305" cy="305" rx="10" ry="8" fill="#D4A574" />

      {/* Floating elements */}
      <g className="animate-float">
        <circle cx="130" cy="160" r="25" fill="#fce7f3" />
        <text x="130" y="167" textAnchor="middle" fontSize="20">📚</text>
      </g>
      <g className="animate-float" style={{ animationDelay: '1s' }}>
        <circle cx="380" cy="180" r="25" fill="#e0f2fe" />
        <text x="380" y="187" textAnchor="middle" fontSize="20">🎓</text>
      </g>
      <g className="animate-float" style={{ animationDelay: '2s' }}>
        <circle cx="350" cy="400" r="20" fill="#d1fae5" />
        <text x="350" y="406" textAnchor="middle" fontSize="16">✨</text>
      </g>

      {/* Stars decoration */}
      <path d="M420 200 L423 210 L433 210 L425 216 L428 226 L420 220 L412 226 L415 216 L407 210 L417 210Z" fill="#f59e0b" />
      <path d="M110 280 L112 286 L118 286 L113 290 L115 296 L110 292 L105 296 L107 290 L102 286 L108 286Z" fill="#ec4899" />
    </svg>
  );
}