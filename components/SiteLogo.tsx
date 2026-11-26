// サイトのロゴ（ヘッダーとフッターで共通。2026-11-26 にヘッダーから分けた）
export function SiteLogo() {
  return (
    <svg viewBox="0 0 32 32" className="w-8 h-8" aria-hidden="true">
      <rect x="2" y="6" width="28" height="24" rx="3" fill="#4f46e5"/>
      <rect x="2" y="6" width="28" height="8" rx="3" fill="#818cf8"/>
      <rect x="7" y="2" width="3" height="7" rx="1.5" fill="#a5b4fc"/>
      <rect x="22" y="2" width="3" height="7" rx="1.5" fill="#a5b4fc"/>
      <text x="16" y="25" textAnchor="middle" fontFamily="sans-serif" fontSize="12" fontWeight="bold" fill="white">暦</text>
    </svg>
  )
}
