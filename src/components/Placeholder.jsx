// Attractive local artwork used whenever a screenshot or certificate file is missing.
// Never displays a broken image.
export default function Placeholder({ title, label, className = '' }) {
  const initials = title
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase())
    .join('');

  return (
    <div
      role="img"
      aria-label={`${title}: ${label}`}
      className={`relative flex h-full w-full items-center justify-center overflow-hidden bg-surface-secondary ${className}`}
    >
      <svg
        aria-hidden="true"
        className="absolute inset-0 h-full w-full opacity-70"
        viewBox="0 0 400 260"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <linearGradient id="ph-g" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#15231B" />
            <stop offset="100%" stopColor="#080D0B" />
          </linearGradient>
        </defs>
        <rect width="400" height="260" fill="url(#ph-g)" />
        <g fill="none" stroke="#A7F3D0" strokeOpacity="0.12">
          {Array.from({ length: 9 }).map((_, i) => (
            <line key={`v${i}`} x1={i * 50} y1="0" x2={i * 50} y2="260" />
          ))}
          {Array.from({ length: 6 }).map((_, i) => (
            <line key={`h${i}`} x1="0" y1={i * 52} x2="400" y2={i * 52} />
          ))}
        </g>
        <circle cx="310" cy="70" r="46" fill="none" stroke="#10B981" strokeOpacity="0.35" />
        <circle cx="310" cy="70" r="24" fill="#10B981" fillOpacity="0.12" />
        <path d="M40 210 L90 150 L140 210" fill="none" stroke="#10B981" strokeOpacity="0.4" strokeWidth="2" />
      </svg>
      <div className="relative z-10 text-center">
        <span className="font-display text-5xl text-mint/90 sm:text-6xl">{initials || 'AI'}</span>
        <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.25em] text-text-secondary">
          {label}
        </p>
      </div>
    </div>
  );
}
