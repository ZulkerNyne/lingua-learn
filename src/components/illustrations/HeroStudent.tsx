export default function HeroStudent({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 600 550" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      {/* Large letter A background element like Oxzon */}
      <text x="280" y="380" fontSize="320" fontWeight="900" fill="#7C3AED" opacity="0.08" fontFamily="Arial, sans-serif">A</text>

      {/* Warm background blob */}
      <ellipse cx="380" cy="400" rx="180" ry="130" fill="#FDE68A" opacity="0.25" />
      <ellipse cx="200" cy="350" rx="120" ry="90" fill="#C4B5FD" opacity="0.15" />

      {/* Floor/ground */}
      <ellipse cx="300" cy="480" rx="250" ry="30" fill="#EDE9FE" opacity="0.6" />

      {/* Bookshelf behind */}
      <rect x="60" y="180" width="130" height="250" rx="6" fill="#E9D5FF" />
      <rect x="62" y="182" width="126" height="246" rx="4" fill="#F5F3FF" />
      {/* Shelf boards */}
      <rect x="60" y="245" width="130" height="6" rx="2" fill="#D8B4FE" />
      <rect x="60" y="310" width="130" height="6" rx="2" fill="#D8B4FE" />
      <rect x="60" y="375" width="130" height="6" rx="2" fill="#D8B4FE" />
      {/* Books on shelves */}
      <rect x="72" y="195" width="14" height="48" rx="2" fill="#F472B6" />
      <rect x="88" y="202" width="12" height="41" rx="2" fill="#38BDF8" />
      <rect x="102" y="198" width="15" height="45" rx="2" fill="#34D399" />
      <rect x="119" y="205" width="11" height="38" rx="2" fill="#FB923C" />
      <rect x="132" y="200" width="13" height="43" rx="2" fill="#A78BFA" />
      <rect x="147" y="208" width="10" height="35" rx="2" fill="#FBBF24" />
      {/* Second shelf books */}
      <rect x="72" y="258" width="16" height="50" rx="2" fill="#818CF8" />
      <rect x="90" y="265" width="13" height="43" rx="2" fill="#FB7185" />
      <rect x="105" y="260" width="14" height="48" rx="2" fill="#2DD4BF" />
      <rect x="121" y="268" width="11" height="40" rx="2" fill="#FCD34D" />
      <rect x="134" y="262" width="15" height="46" rx="2" fill="#C084FC" />
      {/* Third shelf - globe and books */}
      <rect x="72" y="325" width="12" height="48" rx="2" fill="#FB923C" />
      <rect x="86" y="330" width="14" height="43" rx="2" fill="#6366F1" />
      <circle cx="135" cy="352" r="18" fill="#93C5FD" />
      <ellipse cx="135" cy="352" rx="18" ry="18" fill="none" stroke="#3B82F6" strokeWidth="1" />
      <path d="M117 352 Q126 342 135 352 Q144 342 153 352" stroke="#3B82F6" strokeWidth="1" fill="none" />
      <path d="M117 352 Q126 362 135 352 Q144 362 153 352" stroke="#3B82F6" strokeWidth="1" fill="none" />
      <line x1="135" y1="334" x2="135" y2="370" stroke="#3B82F6" strokeWidth="1" />

      {/* Plant pot */}
      <g transform="translate(440, 310)">
        <rect x="0" y="30" width="40" height="45" rx="4" fill="#FB923C" />
        <rect x="-2" y="28" width="44" height="8" rx="4" fill="#F97316" />
        {/* Plant leaves */}
        <path d="M20 28 Q15 5 0 -10 Q15 0 20 15Z" fill="#34D399" />
        <path d="M20 28 Q25 5 40 -10 Q25 0 20 15Z" fill="#2DD4BF" />
        <path d="M20 20 Q10 -5 -5 -15 Q10 -2 20 10Z" fill="#6EE7B7" />
        <path d="M20 20 Q30 -5 45 -15 Q30 -2 20 10Z" fill="#5EEAD4" />
        <path d="M20 15 Q20 -10 20 -25 Q22 -8 22 10Z" fill="#34D399" />
        <circle cx="8" cy="-5" r="3" fill="#A78BFA" />
        <circle cx="32" cy="-8" r="3" fill="#F472B6" />
        <circle cx="20" cy="-20" r="2.5" fill="#FBBF24" />
      </g>

      {/* Main person — woman in hijab sitting on chair reading */}
      {/* Chair */}
      <rect x="225" y="420" width="120" height="10" rx="5" fill="#7C3AED" />
      <rect x="232" y="430" width="10" height="50" rx="3" fill="#6D28D9" />
      <rect x="328" y="430" width="10" height="50" rx="3" fill="#6D28D9" />
      <rect x="332" y="300" width="12" height="130" rx="6" fill="#7C3AED" />
      <rect x="330" y="295" width="16" height="20" rx="8" fill="#8B5CF6" />

      {/* Legs */}
      <path d="M260 420 L255 460 L245 462" stroke="#1E1B4B" strokeWidth="8" strokeLinecap="round" fill="none" />
      <path d="M300 420 L310 455 L320 460" stroke="#1E1B4B" strokeWidth="8" strokeLinecap="round" fill="none" />
      {/* Shoes */}
      <ellipse cx="240" cy="464" rx="16" ry="7" fill="#4C1D95" />
      <ellipse cx="324" cy="462" rx="16" ry="7" fill="#4C1D95" />

      {/* Body - long modest dress/abaya */}
      <path d="M240 320 Q270 310 320 320 L325 425 Q285 435 245 425Z" fill="#7C3AED" />
      {/* Dress detail - darker overlay */}
      <path d="M270 350 Q285 345 310 352 L312 400 Q290 405 268 400Z" fill="#6D28D9" opacity="0.3" />

      {/* Left arm holding book open */}
      <path d="M245 335 Q220 350 200 370 L205 375 Q225 358 250 345Z" fill="#D4A574" />
      {/* Right arm */}
      <path d="M315 335 Q340 350 355 370 L350 375 Q335 358 310 345Z" fill="#D4A574" />

      {/* Open book being read */}
      <g transform="translate(220, 350)">
        <path d="M0 15 Q40 0 68 15 L68 60 Q40 45 0 60Z" fill="#FBBF24" />
        <path d="M68 15 Q96 0 136 15 L136 60 Q96 45 68 60Z" fill="#FDE68A" />
        {/* Book spine */}
        <line x1="68" y1="12" x2="68" y2="62" stroke="#D97706" strokeWidth="2" />
        {/* Text lines - left page */}
        <rect x="8" y="22" width="45" height="2" rx="1" fill="#B45309" opacity="0.25" />
        <rect x="8" y="28" width="38" height="2" rx="1" fill="#B45309" opacity="0.2" />
        <rect x="8" y="34" width="42" height="2" rx="1" fill="#B45309" opacity="0.2" />
        <rect x="8" y="40" width="30" height="2" rx="1" fill="#B45309" opacity="0.15" />
        <rect x="8" y="46" width="48" height="2" rx="1" fill="#B45309" opacity="0.2" />
        {/* Text lines - right page */}
        <rect x="78" y="22" width="45" height="2" rx="1" fill="#B45309" opacity="0.2" />
        <rect x="78" y="28" width="38" height="2" rx="1" fill="#B45309" opacity="0.15" />
        <rect x="78" y="34" width="42" height="2" rx="1" fill="#B45309" opacity="0.2" />
        <rect x="78" y="40" width="35" height="2" rx="1" fill="#B45309" opacity="0.15" />
        {/* Arabic-style calligraphy decoration on book */}
        <path d="M28 20 Q33 16 38 20" stroke="#D97706" strokeWidth="1" fill="none" opacity="0.4" />
      </g>

      {/* Hands */}
      <circle cx="222" cy="378" r="8" fill="#D4A574" />
      <circle cx="354" cy="378" r="8" fill="#D4A574" />

      {/* Head */}
      <ellipse cx="280" cy="275" rx="38" ry="42" fill="#D4A574" />

      {/* Hijab - layered for realism */}
      <path d="M240 260 Q235 220 280 205 Q325 220 320 260 Q325 285 318 310 Q300 325 280 325 Q260 325 242 310 Q235 285 240 260Z" fill="#7C3AED" />
      <path d="M245 258 Q242 225 280 212 Q318 225 315 258 Q318 278 312 295 Q300 305 280 305 Q260 305 248 295 Q242 278 245 258Z" fill="#8B5CF6" />
      {/* Hijab inner edge */}
      <path d="M252 262 Q250 240 280 230 Q310 240 308 262" stroke="#6D28D9" strokeWidth="1.5" fill="none" opacity="0.5" />
      {/* Hijab drape left */}
      <path d="M242 290 Q238 310 240 340 Q235 345 232 340 Q230 310 235 285Z" fill="#7C3AED" />
      {/* Hijab drape right */}
      <path d="M318 290 Q322 310 320 340 Q325 345 328 340 Q330 310 325 285Z" fill="#7C3AED" />

      {/* Face */}
      <ellipse cx="280" cy="278" rx="30" ry="32" fill="#D4A574" />

      {/* Eyes - more detailed */}
      <ellipse cx="268" cy="273" rx="5" ry="6" fill="white" />
      <ellipse cx="292" cy="273" rx="5" ry="6" fill="white" />
      <circle cx="269" cy="274" r="3.5" fill="#1E1B4B" />
      <circle cx="293" cy="274" r="3.5" fill="#1E1B4B" />
      <circle cx="267.5" cy="272.5" r="1.5" fill="white" />
      <circle cx="291.5" cy="272.5" r="1.5" fill="white" />

      {/* Eyelashes */}
      <path d="M262 268 Q268 264 274 268" stroke="#3B2C1E" strokeWidth="1.8" fill="none" strokeLinecap="round" />
      <path d="M286 268 Q292 264 298 268" stroke="#3B2C1E" strokeWidth="1.8" fill="none" strokeLinecap="round" />

      {/* Eyebrows */}
      <path d="M261 263 Q268 258 275 263" stroke="#5B3E25" strokeWidth="2.2" fill="none" strokeLinecap="round" />
      <path d="M285 263 Q292 258 299 263" stroke="#5B3E25" strokeWidth="2.2" fill="none" strokeLinecap="round" />

      {/* Nose */}
      <path d="M278 280 Q280 285 283 282" stroke="#C4956A" strokeWidth="1.5" fill="none" strokeLinecap="round" />

      {/* Warm smile */}
      <path d="M270 292 Q280 300 290 292" stroke="#A0744A" strokeWidth="2" fill="none" strokeLinecap="round" />
      {/* Lip color */}
      <path d="M272 292 Q280 298 288 292" fill="#E8A598" opacity="0.4" />

      {/* Blush */}
      <ellipse cx="260" cy="286" rx="6" ry="4" fill="#F9A8D4" opacity="0.3" />
      <ellipse cx="300" cy="286" rx="6" ry="4" fill="#F9A8D4" opacity="0.3" />

      {/* Glasses - optional scholarly touch */}
      <circle cx="268" cy="273" r="10" stroke="#6B7280" strokeWidth="1.5" fill="none" />
      <circle cx="292" cy="273" r="10" stroke="#6B7280" strokeWidth="1.5" fill="none" />
      <line x1="278" y1="273" x2="282" y2="273" stroke="#6B7280" strokeWidth="1.5" />
      <line x1="258" y1="273" x2="252" y2="270" stroke="#6B7280" strokeWidth="1.5" />
      <line x1="302" y1="273" x2="308" y2="270" stroke="#6B7280" strokeWidth="1.5" />

      {/* Stacked books on floor */}
      <g transform="translate(380, 435)">
        <rect x="0" y="0" width="70" height="12" rx="3" fill="#F472B6" transform="rotate(-3 35 6)" />
        <rect x="2" y="-13" width="66" height="12" rx="3" fill="#38BDF8" transform="rotate(2 35 -7)" />
        <rect x="-2" y="-26" width="72" height="12" rx="3" fill="#34D399" transform="rotate(-1 35 -20)" />
        <rect x="1" y="-39" width="68" height="12" rx="3" fill="#FBBF24" />
        {/* Book text details */}
        <rect x="12" y="3" width="30" height="3" rx="1" fill="#EC4899" opacity="0.3" transform="rotate(-3 27 4)" />
        <rect x="10" y="-10" width="25" height="3" rx="1" fill="#0EA5E9" opacity="0.3" transform="rotate(2 22 -9)" />
        <rect x="8" y="-23" width="28" height="3" rx="1" fill="#059669" opacity="0.3" />
        <rect x="10" y="-36" width="22" height="3" rx="1" fill="#D97706" opacity="0.3" />
      </g>

      {/* Laptop on a small table */}
      <g transform="translate(420, 350)">
        {/* Small table */}
        <rect x="0" y="40" width="80" height="6" rx="3" fill="#C084FC" />
        <rect x="10" y="46" width="6" height="40" rx="3" fill="#A855F7" />
        <rect x="64" y="46" width="6" height="40" rx="3" fill="#A855F7" />
        {/* Laptop */}
        <rect x="8" y="8" width="64" height="36" rx="4" fill="#1E1B4B" />
        <rect x="11" y="11" width="58" height="28" rx="2" fill="#312E81" />
        {/* Screen glow */}
        <rect x="11" y="11" width="58" height="28" rx="2" fill="#818CF8" opacity="0.15" />
        {/* Code on screen */}
        <rect x="16" y="16" width="30" height="2" rx="1" fill="#A78BFA" />
        <rect x="16" y="21" width="42" height="2" rx="1" fill="#6366F1" opacity="0.6" />
        <rect x="16" y="26" width="25" height="2" rx="1" fill="#818CF8" opacity="0.5" />
        <rect x="16" y="31" width="35" height="2" rx="1" fill="#6366F1" opacity="0.4" />
        {/* Laptop base */}
        <path d="M4 44 L8 40 L72 40 L76 44Z" fill="#1E1B4B" />
      </g>

      {/* Tea/coffee cup on floor */}
      <g transform="translate(180, 445)">
        <rect x="0" y="5" width="24" height="18" rx="5" fill="#78716C" />
        <path d="M24 10 Q32 10 32 17 Q32 23 24 22" stroke="#78716C" strokeWidth="2.5" fill="none" />
        <ellipse cx="12" cy="5" rx="12" ry="4" fill="#A8A29E" />
        <ellipse cx="12" cy="6" rx="9" ry="3" fill="#6F4E37" />
        {/* Steam */}
        <path d="M6 0 Q4 -8 8 -14" stroke="#D6D3D1" strokeWidth="1.5" fill="none" strokeLinecap="round" opacity="0.5" />
        <path d="M14 -2 Q12 -10 16 -16" stroke="#D6D3D1" strokeWidth="1.5" fill="none" strokeLinecap="round" opacity="0.4" />
        <path d="M20 0 Q18 -6 22 -12" stroke="#D6D3D1" strokeWidth="1.5" fill="none" strokeLinecap="round" opacity="0.3" />
      </g>

      {/* Floating sparkle decorations */}
      <g transform="translate(520, 120)">
        <line x1="0" y1="-10" x2="0" y2="10" stroke="#FBBF24" strokeWidth="2" strokeLinecap="round" />
        <line x1="-10" y1="0" x2="10" y2="0" stroke="#FBBF24" strokeWidth="2" strokeLinecap="round" />
        <line x1="-7" y1="-7" x2="7" y2="7" stroke="#FBBF24" strokeWidth="1.5" strokeLinecap="round" />
        <line x1="7" y1="-7" x2="-7" y2="7" stroke="#FBBF24" strokeWidth="1.5" strokeLinecap="round" />
      </g>
      <g transform="translate(100, 120) scale(0.6)">
        <line x1="0" y1="-10" x2="0" y2="10" stroke="#38BDF8" strokeWidth="2" strokeLinecap="round" />
        <line x1="-10" y1="0" x2="10" y2="0" stroke="#38BDF8" strokeWidth="2" strokeLinecap="round" />
        <line x1="-7" y1="-7" x2="7" y2="7" stroke="#38BDF8" strokeWidth="1.5" strokeLinecap="round" />
        <line x1="7" y1="-7" x2="-7" y2="7" stroke="#38BDF8" strokeWidth="1.5" strokeLinecap="round" />
      </g>
      <g transform="translate(480, 280) scale(0.5)">
        <line x1="0" y1="-10" x2="0" y2="10" stroke="#F472B6" strokeWidth="2" strokeLinecap="round" />
        <line x1="-10" y1="0" x2="10" y2="0" stroke="#F472B6" strokeWidth="2" strokeLinecap="round" />
      </g>

      {/* Small floating dots */}
      <circle cx="530" cy="200" r="4" fill="#C4B5FD" />
      <circle cx="550" cy="250" r="3" fill="#FBCFE8" />
      <circle cx="50" cy="300" r="4" fill="#A5F3FC" />
      <circle cx="40" cy="250" r="3" fill="#FDE68A" />
      <circle cx="500" cy="380" r="3" fill="#D9F99D" />

      {/* Crescent moon decoration */}
      <g transform="translate(520, 180)">
        <path d="M0 0 Q-6 18 0 36 Q18 30 18 18 Q18 6 0 0Z" fill="#FBBF24" opacity="0.7" />
        <circle cx="22" cy="6" r="3" fill="#FBBF24" opacity="0.5" />
      </g>

      {/* Graduation cap floating */}
      <g transform="translate(150, 160)">
        <polygon points="0,-8 -18,2 0,6 18,2" fill="#1E1B4B" />
        <rect x="-12" y="2" width="24" height="4" rx="1" fill="#312E81" />
        <line x1="14" y1="2" x2="18" y2="14" stroke="#FBBF24" strokeWidth="1.5" />
        <circle cx="18" cy="16" r="3" fill="#FBBF24" />
      </g>

      {/* Pencil */}
      <g transform="translate(470, 420) rotate(-20)">
        <rect x="0" y="0" width="8" height="50" rx="1" fill="#FBBF24" />
        <polygon points="0,50 4,62 8,50" fill="#D4A574" />
        <rect x="0" y="0" width="8" height="8" fill="#F472B6" rx="1" />
        <rect x="1" y="2" width="6" height="2" fill="#EC4899" opacity="0.4" />
      </g>

      {/* Paper airplane */}
      <g transform="translate(500, 150) rotate(15)">
        <polygon points="0,0 30,-8 10,5" fill="#A78BFA" />
        <polygon points="0,0 30,-8 10,-2" fill="#8B5CF6" />
        <line x1="10" y1="-2" x2="30" y2="-8" stroke="#7C3AED" strokeWidth="0.5" />
      </g>
    </svg>
  );
}
