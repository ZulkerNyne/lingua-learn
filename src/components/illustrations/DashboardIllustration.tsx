export default function DashboardIllustration({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 400 250" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      {/* Background blob */}
      <path d="M50 125 Q50 30 150 30 Q250 30 280 80 Q310 30 370 60 Q400 80 380 150 Q360 220 280 220 Q200 250 130 220 Q50 200 50 125Z" fill="#312e81" opacity="0.9" />

      {/* Stars */}
      <circle cx="80" cy="60" r="3" fill="#fef3c7" />
      <circle cx="330" cy="50" r="2" fill="#fef3c7" />
      <circle cx="360" cy="100" r="2.5" fill="#fef3c7" />
      <circle cx="100" cy="180" r="2" fill="#fef3c7" />

      {/* Person reading - woman in hijab with tablet */}
      {/* Hijab */}
      <ellipse cx="200" cy="95" rx="35" ry="38" fill="#ec4899" />
      <path d="M168 110 Q168 160 182 180 L175 180 Q160 150 165 110Z" fill="#db2777" />
      <path d="M232 110 Q232 160 218 180 L225 180 Q240 150 235 110Z" fill="#db2777" />
      {/* Face */}
      <ellipse cx="200" cy="108" rx="22" ry="24" fill="#D4A574" />
      {/* Eyes - looking at tablet */}
      <ellipse cx="192" cy="104" rx="3" ry="3.5" fill="#1e1b4b" />
      <ellipse cx="208" cy="104" rx="3" ry="3.5" fill="#1e1b4b" />
      <circle cx="191" cy="103" r="1" fill="white" />
      <circle cx="207" cy="103" r="1" fill="white" />
      {/* Smile */}
      <path d="M193 116 Q200 121 207 116" stroke="#4a3728" strokeWidth="1.5" fill="none" strokeLinecap="round" />

      {/* Body */}
      <path d="M175 140 Q200 132 225 140 L230 200 L170 200Z" fill="#ec4899" />
      {/* Arms holding tablet */}
      <path d="M175 150 L150 175 L155 180 L178 158Z" fill="#ec4899" />
      <path d="M225 150 L250 175 L245 180 L222 158Z" fill="#ec4899" />

      {/* Tablet in hands */}
      <rect x="155" y="160" rx="4" width="90" height="55" fill="#1e1b4b" />
      <rect x="160" y="165" rx="2" width="80" height="45" fill="#818cf8" />
      {/* Screen content */}
      <rect x="168" y="172" width="30" height="3" rx="1" fill="#c4b5fd" />
      <rect x="168" y="179" width="50" height="3" rx="1" fill="#c4b5fd" />
      <rect x="168" y="186" width="40" height="3" rx="1" fill="#c4b5fd" />
      <rect x="168" y="195" width="25" height="8" rx="2" fill="#f59e0b" />

      {/* Hands */}
      <ellipse cx="155" cy="180" rx="7" ry="5" fill="#D4A574" />
      <ellipse cx="245" cy="180" rx="7" ry="5" fill="#D4A574" />

      {/* Text bubble */}
      <text x="200" y="60" textAnchor="middle" fontSize="14" fill="white" fontWeight="bold">Learning is Fun!</text>
      <text x="200" y="76" textAnchor="middle" fontSize="9" fill="#c4b5fd">Start your journey today</text>

      {/* Floating icons */}
      <circle cx="310" cy="140" r="18" fill="white" opacity="0.15" />
      <text x="310" y="146" textAnchor="middle" fontSize="16">📱</text>
      <circle cx="100" cy="130" r="15" fill="white" opacity="0.15" />
      <text x="100" y="135" textAnchor="middle" fontSize="13">🎯</text>
    </svg>
  );
}