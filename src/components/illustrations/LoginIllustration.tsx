export default function LoginIllustration({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 400 500" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      {/* Background shapes */}
      <circle cx="200" cy="250" r="160" fill="#ede9fe" opacity="0.4" />
      <circle cx="320" cy="100" r="40" fill="#fce7f3" opacity="0.3" />
      <circle cx="80" cy="400" r="30" fill="#e0f2fe" opacity="0.3" />

      {/* Large book/quran */}
      <rect x="100" y="280" rx="6" width="200" height="130" fill="#7c3aed" transform="rotate(-3 200 345)" />
      <rect x="105" y="285" rx="4" width="190" height="120" fill="#ede9fe" transform="rotate(-3 200 345)" />
      <line x1="200" y1="282" x2="200" y2="408" stroke="#c4b5fd" strokeWidth="2" transform="rotate(-3 200 345)" />
      {/* Text lines on book */}
      <rect x="120" y="300" width="60" height="3" rx="1" fill="#c4b5fd" transform="rotate(-3 150 301)" />
      <rect x="120" y="310" width="50" height="3" rx="1" fill="#c4b5fd" transform="rotate(-3 145 311)" />
      <rect x="120" y="320" width="55" height="3" rx="1" fill="#c4b5fd" transform="rotate(-3 148 321)" />
      <rect x="120" y="340" width="45" height="3" rx="1" fill="#c4b5fd" transform="rotate(-3 143 341)" />
      <rect x="120" y="350" width="60" height="3" rx="1" fill="#c4b5fd" transform="rotate(-3 150 351)" />
      <rect x="215" y="300" width="55" height="3" rx="1" fill="#c4b5fd" transform="rotate(-3 243 301)" />
      <rect x="215" y="310" width="45" height="3" rx="1" fill="#c4b5fd" transform="rotate(-3 238 311)" />
      <rect x="215" y="320" width="60" height="3" rx="1" fill="#c4b5fd" transform="rotate(-3 245 321)" />

      {/* Person - man in thobe reading */}
      {/* Kufi */}
      <rect x="165" y="100" rx="10" width="40" height="16" fill="#312e81" />
      <ellipse cx="185" cy="116" rx="20" ry="4" fill="#1e1b4b" />
      {/* Head */}
      <ellipse cx="185" cy="135" rx="22" ry="25" fill="#C68642" />
      {/* Eyes - looking down at book */}
      <path d="M176 134 Q178 138 180 134" stroke="#1e1b4b" strokeWidth="2" fill="none" />
      <path d="M190 134 Q192 138 194 134" stroke="#1e1b4b" strokeWidth="2" fill="none" />
      {/* Slight smile */}
      <path d="M178 146 Q185 150 192 146" stroke="#3d2b1f" strokeWidth="1.5" fill="none" strokeLinecap="round" />
      {/* Beard */}
      <path d="M168 145 Q185 165 202 145" fill="#2d1810" opacity="0.4" />

      {/* Thobe body */}
      <path d="M160 168 Q185 158 210 168 L220 290 L150 290Z" fill="white" stroke="#e5e7eb" strokeWidth="1" />
      {/* Arms reaching to book */}
      <path d="M160 180 L130 260 L138 265 L165 195Z" fill="white" stroke="#e5e7eb" strokeWidth="1" />
      <path d="M210 180 L240 260 L232 265 L205 195Z" fill="white" stroke="#e5e7eb" strokeWidth="1" />
      {/* Hands on book */}
      <ellipse cx="135" cy="265" rx="9" ry="7" fill="#C68642" />
      <ellipse cx="235" cy="265" rx="9" ry="7" fill="#C68642" />

      {/* Coffee cup */}
      <rect x="310" y="310" rx="4" width="30" height="35" fill="white" stroke="#c4b5fd" strokeWidth="2" />
      <path d="M340 320 Q355 325 340 335" stroke="#c4b5fd" strokeWidth="2" fill="none" />
      {/* Steam */}
      <path d="M320 305 Q318 295 322 290" stroke="#c4b5fd" strokeWidth="1.5" fill="none" opacity="0.5" />
      <path d="M328 302 Q326 292 330 287" stroke="#c4b5fd" strokeWidth="1.5" fill="none" opacity="0.5" />

      {/* Lamp */}
      <rect x="60" y="180" rx="2" width="8" height="80" fill="#f59e0b" />
      <path d="M40 180 Q64 155 88 180Z" fill="#fef3c7" stroke="#f59e0b" strokeWidth="2" />
      <circle cx="64" cy="175" r="5" fill="#fbbf24" opacity="0.6" />

      {/* Floating elements */}
      <circle cx="330" cy="180" r="22" fill="#fce7f3" />
      <text x="330" y="186" textAnchor="middle" fontSize="18">🕌</text>
      <circle cx="90" cy="120" r="18" fill="#e0f2fe" />
      <text x="90" y="125" textAnchor="middle" fontSize="14">📿</text>

      {/* Stars */}
      <path d="M350 60 L353 70 L363 70 L355 76 L358 86 L350 80 L342 86 L345 76 L337 70 L347 70Z" fill="#f59e0b" opacity="0.6" />
    </svg>
  );
}