export function AqeedahIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      {/* Open book with light emanating */}
      <circle cx="60" cy="60" r="50" fill="#EDE9FE" opacity="0.5" />
      <path d="M25 50 L25 95 Q55 82 60 95 L60 50 Q55 37 25 50Z" fill="#7C3AED" />
      <path d="M60 50 L60 95 Q65 82 95 95 L95 50 Q65 37 60 50Z" fill="#8B5CF6" />
      <line x1="60" y1="48" x2="60" y2="97" stroke="#6D28D9" strokeWidth="1.5" />
      {/* Page lines */}
      <rect x="32" y="58" width="22" height="2" rx="1" fill="white" opacity="0.4" />
      <rect x="32" y="64" width="18" height="2" rx="1" fill="white" opacity="0.3" />
      <rect x="32" y="70" width="20" height="2" rx="1" fill="white" opacity="0.3" />
      <rect x="66" y="58" width="22" height="2" rx="1" fill="white" opacity="0.3" />
      <rect x="66" y="64" width="18" height="2" rx="1" fill="white" opacity="0.25" />
      <rect x="66" y="70" width="20" height="2" rx="1" fill="white" opacity="0.25" />
      {/* Light rays */}
      <line x1="60" y1="38" x2="60" y2="22" stroke="#FBBF24" strokeWidth="2" strokeLinecap="round" opacity="0.6" />
      <line x1="45" y1="40" x2="38" y2="28" stroke="#FBBF24" strokeWidth="1.5" strokeLinecap="round" opacity="0.4" />
      <line x1="75" y1="40" x2="82" y2="28" stroke="#FBBF24" strokeWidth="1.5" strokeLinecap="round" opacity="0.4" />
      <circle cx="60" cy="20" r="3" fill="#FBBF24" opacity="0.5" />
    </svg>
  );
}

export function FiqhIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      <circle cx="60" cy="60" r="50" fill="#FCE7F3" opacity="0.5" />
      {/* Scale of justice */}
      <line x1="60" y1="25" x2="60" y2="90" stroke="#EC4899" strokeWidth="3" strokeLinecap="round" />
      <circle cx="60" cy="25" r="5" fill="#F472B6" />
      {/* Left plate */}
      <line x1="60" y1="30" x2="30" y2="50" stroke="#EC4899" strokeWidth="2" />
      <path d="M18 50 Q24 65 30 65 Q36 65 42 50Z" fill="#F9A8D4" stroke="#EC4899" strokeWidth="1.5" />
      {/* Right plate */}
      <line x1="60" y1="30" x2="90" y2="50" stroke="#EC4899" strokeWidth="2" />
      <path d="M78 50 Q84 65 90 65 Q96 65 102 50Z" fill="#F9A8D4" stroke="#EC4899" strokeWidth="1.5" />
      {/* Base */}
      <rect x="45" y="88" width="30" height="6" rx="3" fill="#EC4899" />
      {/* Small book on left plate */}
      <rect x="24" y="52" width="12" height="8" rx="1" fill="#A855F7" />
      {/* Small coin stack on right plate */}
      <ellipse cx="90" cy="54" rx="6" ry="2" fill="#FBBF24" />
      <ellipse cx="90" cy="52" rx="6" ry="2" fill="#FCD34D" />
    </svg>
  );
}

export function ArabicIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      <circle cx="60" cy="60" r="50" fill="#E0F2FE" opacity="0.5" />
      {/* Speech bubble */}
      <rect x="20" y="25" width="80" height="55" rx="12" fill="#38BDF8" />
      <polygon points="40,80 50,80 35,95" fill="#38BDF8" />
      {/* Arabic-style calligraphy strokes */}
      <path d="M35 45 Q45 38 55 48 Q65 38 75 48" stroke="white" strokeWidth="3" fill="none" strokeLinecap="round" />
      <path d="M40 58 Q50 52 60 60 Q70 52 85 58" stroke="white" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      <circle cx="45" cy="65" r="2" fill="white" opacity="0.6" />
      <circle cx="70" cy="65" r="2" fill="white" opacity="0.6" />
      {/* Person silhouette */}
      <circle cx="85" cy="95" r="10" fill="#0EA5E9" />
      <rect x="78" y="105" width="14" height="4" rx="2" fill="#0EA5E9" />
    </svg>
  );
}

export function HadithIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      <circle cx="60" cy="60" r="50" fill="#D1FAE5" opacity="0.5" />
      {/* Scroll */}
      <rect x="30" y="25" width="60" height="75" rx="4" fill="#34D399" />
      <rect x="33" y="28" width="54" height="69" rx="2" fill="#ECFDF5" />
      {/* Scroll rolls */}
      <ellipse cx="60" cy="25" rx="32" ry="6" fill="#2DD4BF" />
      <ellipse cx="60" cy="100" rx="32" ry="6" fill="#2DD4BF" />
      {/* Text lines */}
      <rect x="40" y="38" width="40" height="2.5" rx="1" fill="#059669" opacity="0.35" />
      <rect x="40" y="45" width="34" height="2.5" rx="1" fill="#059669" opacity="0.3" />
      <rect x="40" y="52" width="38" height="2.5" rx="1" fill="#059669" opacity="0.3" />
      <rect x="40" y="59" width="30" height="2.5" rx="1" fill="#059669" opacity="0.25" />
      <rect x="40" y="66" width="36" height="2.5" rx="1" fill="#059669" opacity="0.3" />
      <rect x="40" y="73" width="28" height="2.5" rx="1" fill="#059669" opacity="0.25" />
      <rect x="40" y="80" width="40" height="2.5" rx="1" fill="#059669" opacity="0.3" />
      {/* Chain link symbol */}
      <circle cx="90" cy="30" r="8" stroke="#10B981" strokeWidth="2" fill="#D1FAE5" />
      <circle cx="98" cy="22" r="8" stroke="#10B981" strokeWidth="2" fill="#D1FAE5" />
    </svg>
  );
}

export function TafsirIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      <circle cx="60" cy="60" r="50" fill="#FEF3C7" opacity="0.5" />
      {/* Quran with ornate cover */}
      <rect x="25" y="20" width="70" height="85" rx="6" fill="#F59E0B" />
      <rect x="28" y="23" width="64" height="79" rx="4" fill="#FEF3C7" />
      {/* Ornate border */}
      <rect x="32" y="27" width="56" height="71" rx="3" fill="none" stroke="#F59E0B" strokeWidth="1.5" />
      <rect x="36" y="31" width="48" height="63" rx="2" fill="none" stroke="#F59E0B" strokeWidth="0.8" opacity="0.5" />
      {/* Central medallion */}
      <circle cx="60" cy="58" r="16" fill="none" stroke="#F59E0B" strokeWidth="1.5" />
      <circle cx="60" cy="58" r="12" fill="none" stroke="#D97706" strokeWidth="1" />
      <circle cx="60" cy="58" r="6" fill="#FBBF24" opacity="0.4" />
      {/* Star in center */}
      <polygon points="60,50 62,55 67,55 63,59 65,64 60,61 55,64 57,59 53,55 58,55" fill="#F59E0B" />
      {/* Corner decorations */}
      <circle cx="40" cy="38" r="3" fill="#F59E0B" opacity="0.3" />
      <circle cx="80" cy="38" r="3" fill="#F59E0B" opacity="0.3" />
      <circle cx="40" cy="78" r="3" fill="#F59E0B" opacity="0.3" />
      <circle cx="80" cy="78" r="3" fill="#F59E0B" opacity="0.3" />
      {/* Magnifying glass */}
      <circle cx="88" cy="88" r="12" stroke="#D97706" strokeWidth="3" fill="#FEF3C7" opacity="0.8" />
      <line x1="96" y1="96" x2="108" y2="108" stroke="#D97706" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

export function SeerahIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      <circle cx="60" cy="60" r="50" fill="#FFE4E6" opacity="0.5" />
      {/* Crescent moon */}
      <path d="M50 20 Q30 40 30 60 Q30 85 55 95 Q35 85 35 60 Q35 35 50 20Z" fill="#FB7185" opacity="0.3" />
      <path d="M55 15 Q35 35 35 60 Q35 90 60 100 Q40 90 40 60 Q40 30 55 15Z" fill="#F43F5E" />
      {/* Star */}
      <polygon points="80,25 83,35 93,35 85,42 88,52 80,46 72,52 75,42 67,35 77,35" fill="#FBBF24" />
      {/* Timeline */}
      <line x1="55" y1="45" x2="100" y2="45" stroke="#F9A8D4" strokeWidth="2" strokeLinecap="round" />
      <circle cx="60" cy="45" r="4" fill="#EC4899" />
      <circle cx="75" cy="45" r="4" fill="#F472B6" />
      <circle cx="90" cy="45" r="4" fill="#F9A8D4" />
      {/* Mosque silhouette */}
      <path d="M50 100 L50 75 Q60 60 70 75 L70 100Z" fill="#F43F5E" opacity="0.6" />
      <rect x="47" y="100" width="26" height="4" rx="2" fill="#E11D48" opacity="0.4" />
      {/* Minaret */}
      <rect x="72" y="70" width="6" height="30" rx="2" fill="#FB7185" opacity="0.5" />
      <circle cx="75" cy="68" r="4" fill="#FB7185" opacity="0.4" />
    </svg>
  );
}

export function TajweedIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      <circle cx="60" cy="60" r="50" fill="#CCFBF1" opacity="0.5" />
      {/* Microphone */}
      <rect x="48" y="30" width="24" height="38" rx="12" fill="#14B8A6" />
      <rect x="52" y="34" width="16" height="28" rx="8" fill="#2DD4BF" />
      {/* Mic grille lines */}
      <line x1="52" y1="40" x2="68" y2="40" stroke="#0D9488" strokeWidth="0.8" opacity="0.4" />
      <line x1="52" y1="45" x2="68" y2="45" stroke="#0D9488" strokeWidth="0.8" opacity="0.4" />
      <line x1="52" y1="50" x2="68" y2="50" stroke="#0D9488" strokeWidth="0.8" opacity="0.4" />
      <line x1="52" y1="55" x2="68" y2="55" stroke="#0D9488" strokeWidth="0.8" opacity="0.4" />
      {/* Mic stand */}
      <path d="M42 65 Q42 75 60 75 Q78 75 78 65" stroke="#14B8A6" strokeWidth="3" fill="none" strokeLinecap="round" />
      <line x1="60" y1="75" x2="60" y2="95" stroke="#14B8A6" strokeWidth="3" strokeLinecap="round" />
      <line x1="45" y1="95" x2="75" y2="95" stroke="#14B8A6" strokeWidth="3" strokeLinecap="round" />
      {/* Sound waves */}
      <path d="M80 38 Q88 48 80 58" stroke="#5EEAD4" strokeWidth="2" fill="none" strokeLinecap="round" />
      <path d="M86 32 Q98 48 86 64" stroke="#5EEAD4" strokeWidth="2" fill="none" strokeLinecap="round" opacity="0.6" />
      <path d="M92 26 Q108 48 92 70" stroke="#5EEAD4" strokeWidth="2" fill="none" strokeLinecap="round" opacity="0.3" />
      {/* Musical notes */}
      <circle cx="35" cy="35" r="4" fill="#0D9488" opacity="0.4" />
      <line x1="39" y1="35" x2="39" y2="22" stroke="#0D9488" strokeWidth="1.5" opacity="0.4" />
    </svg>
  );
}

export function HistoryIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      <circle cx="60" cy="60" r="50" fill="#E0E7FF" opacity="0.5" />
      {/* Mosque/historical building */}
      <rect x="30" y="55" width="60" height="45" rx="2" fill="#818CF8" />
      {/* Dome */}
      <path d="M30 55 Q60 20 90 55Z" fill="#6366F1" />
      <circle cx="60" cy="32" r="3" fill="#FBBF24" />
      {/* Door arch */}
      <path d="M50 100 L50 75 Q60 65 70 75 L70 100Z" fill="#4F46E5" />
      {/* Windows */}
      <path d="M36 65 Q42 58 48 65 L48 78 L36 78Z" fill="#A5B4FC" />
      <path d="M72 65 Q78 58 84 65 L84 78 L72 78Z" fill="#A5B4FC" />
      {/* Minarets */}
      <rect x="22" y="40" width="8" height="60" rx="3" fill="#818CF8" />
      <circle cx="26" cy="38" r="5" fill="#6366F1" />
      <circle cx="26" cy="34" r="2" fill="#FBBF24" />
      <rect x="90" y="40" width="8" height="60" rx="3" fill="#818CF8" />
      <circle cx="94" cy="38" r="5" fill="#6366F1" />
      <circle cx="94" cy="34" r="2" fill="#FBBF24" />
      {/* Stars */}
      <circle cx="45" cy="22" r="2" fill="#FBBF24" opacity="0.6" />
      <circle cx="78" cy="18" r="1.5" fill="#FBBF24" opacity="0.4" />
      <circle cx="35" cy="15" r="1" fill="#FBBF24" opacity="0.3" />
    </svg>
  );
}
