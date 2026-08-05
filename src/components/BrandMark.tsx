export default function BrandMark({ className = "h-8 w-auto" }: { className?: string }) {
  return (
    <svg viewBox="0 0 140 90" className={className} fill="none">
      <line x1="8" y1="70" x2="50" y2="70" stroke="#FF7A29" strokeWidth="5" strokeLinecap="round" />
      <circle cx="50" cy="70" r="8" fill="#FF7A29" />
      <path d="M50 70 C 65 68 78 50 92 30" fill="none" stroke="#2DD4FF" strokeWidth="5" strokeLinecap="round" />
      <path d="M78 40 L92 30 L86 48" fill="none" stroke="#2DD4FF" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}
