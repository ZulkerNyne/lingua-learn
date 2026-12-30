export default function StudyGroup({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 600 400" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      {/* Background */}
      <circle cx="300" cy="200" r="180" fill="#ede9fe" opacity="0.3" />

      {/* Table */}
      <ellipse cx="300" cy="300" rx="180" ry="30" fill="#c4b5fd" opacity="0.5" />
      <rect x="150" y="280" rx="8" width="300" height="12" fill="#a78bfa" />

      {/* Books on table */}
      <rect x="230" y="258" rx="2" width="40" height="22" fill="#f59e0b" />
      <rect x="232" y="260" rx="1" width="36" height="18" fill="#fef3c7" />
      <rect x="280" y="262" rx="2" width="35" height="18" fill="#ec4899" />
      <rect x="282" y="264" rx="1" width="31" height="14" fill="#fce7f3" />
      <rect x="330" y="260" rx="2" width="30" height="20" fill="#0ea5e9" />
      <rect x="332" y="262" rx="1" width="26" height="16" fill="#e0f2fe" />

      {/* Person 1 - Man in thobe/kufi (left) */}
      {/* Kufi cap */}
      <rect x="140" y="135" rx="12" width="45" height="18" fill="#1e1b4b" />
      <ellipse cx="162" cy="153" rx="22" ry="4" fill="#312e81" />
      {/* Head */}
      <ellipse cx="162" cy="170" rx="22" ry="24" fill="#C68642" />
      {/* Beard */}
      <path d="M145 180 Q162 200 180 180" fill="#3d2b1f" opacity="0.6" />
      {/* Eyes */}
      <ellipse cx="154" cy="166" rx="3" ry="4" fill="#1e1b4b" />
      <ellipse cx="170" cy="166" rx="3" ry="4" fill="#1e1b4b" />
      {/* Smile */}
      <path d="M155 178 Q162 183 169 178" stroke="#3d2b1f" strokeWidth="1.5" fill="none" strokeLinecap="round" />
      {/* Thobe body */}
      <path d="M140 200 Q162 190 185 200 L190 280 L135 280Z" fill="white" stroke="#e5e7eb" strokeWidth="1" />
      {/* Arms */}
      <path d="M140 210 L115 250 L122 255 L145 220Z" fill="white" stroke="#e5e7eb" strokeWidth="1" />
      <path d="M185 210 L205 245 L198 250 L180 220Z" fill="white" stroke="#e5e7eb" strokeWidth="1" />
      {/* Hands */}
      <ellipse cx="120" cy="253" rx="8" ry="6" fill="#C68642" />
      <ellipse cx="200" cy="248" rx="8" ry="6" fill="#C68642" />

      {/* Person 2 - Woman in hijab (center) */}
      {/* Hijab */}
      <ellipse cx="310" cy="155" rx="38" ry="42" fill="#7c3aed" />
      <path d="M275 170 Q275 230 290 260 L282 260 Q265 220 272 170Z" fill="#6d28d9" />
      <path d="M345 170 Q345 230 330 260 L338 260 Q355 220 348 170Z" fill="#6d28d9" />
      {/* Face */}
      <ellipse cx="310" cy="168" rx="22" ry="25" fill="#D4A574" />
      {/* Eyes */}
      <ellipse cx="302" cy="164" rx="3" ry="4" fill="#1e1b4b" />
      <ellipse cx="318" cy="164" rx="3" ry="4" fill="#1e1b4b" />
      {/* Smile */}
      <path d="M303 176 Q310 182 317 176" stroke="#4a3728" strokeWidth="1.5" fill="none" strokeLinecap="round" />
      {/* Body - modest dress */}
      <path d="M285 200 Q310 190 335 200 L340 280 L280 280Z" fill="#8b5cf6" />
      {/* Arms */}
      <path d="M285 210 L260 250 L267 255 L290 220Z" fill="#8b5cf6" />
      <path d="M335 210 L355 245 L348 250 L330 220Z" fill="#8b5cf6" />
      {/* Hands */}
      <ellipse cx="264" cy="253" rx="8" ry="6" fill="#D4A574" />
      <ellipse cx="352" cy="248" rx="8" ry="6" fill="#D4A574" />

      {/* Person 3 - Man in kurta (right) */}
      {/* Hair/taqiyah */}
      <circle cx="450" cy="148" r="18" fill="#1e1b4b" />
      <ellipse cx="450" cy="148" rx="20" ry="8" fill="#312e81" />
      {/* Head */}
      <ellipse cx="450" cy="170" rx="22" ry="24" fill="#8D5524" />
      {/* Eyes */}
      <ellipse cx="442" cy="166" rx="3" ry="4" fill="#1e1b4b" />
      <ellipse cx="458" cy="166" rx="3" ry="4" fill="#1e1b4b" />
      {/* Beard */}
      <path d="M434 178 Q450 196 466 178" fill="#2d1810" opacity="0.5" />
      {/* Smile */}
      <path d="M443 177 Q450 182 457 177" stroke="#2d1810" strokeWidth="1.5" fill="none" strokeLinecap="round" />
      {/* Kurta body */}
      <path d="M428 200 Q450 190 472 200 L478 280 L422 280Z" fill="#0ea5e9" />
      {/* Arms */}
      <path d="M428 210 L408 250 L415 255 L435 220Z" fill="#0ea5e9" />
      <path d="M472 210 L492 245 L485 250 L468 220Z" fill="#0ea5e9" />
      {/* Hands */}
      <ellipse cx="412" cy="253" rx="8" ry="6" fill="#8D5524" />
      <ellipse cx="488" cy="248" rx="8" ry="6" fill="#8D5524" />

      {/* Floating elements */}
      <circle cx="80" cy="100" r="15" fill="#fce7f3" />
      <text x="80" y="105" textAnchor="middle" fontSize="14">💡</text>
      <circle cx="520" cy="80" r="18" fill="#fef3c7" />
      <text x="520" y="86" textAnchor="middle" fontSize="16">🌟</text>
      <circle cx="550" cy="300" r="12" fill="#d1fae5" />
      <text x="550" y="305" textAnchor="middle" fontSize="12">📖</text>
    </svg>
  );
}