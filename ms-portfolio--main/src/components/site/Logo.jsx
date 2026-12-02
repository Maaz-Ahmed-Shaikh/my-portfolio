export const Logo = ({ size = 36, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 64 64" className={className} aria-hidden="true">
    <defs>
      <linearGradient id="lg-ms" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#5B8CFF" />
        <stop offset="1" stopColor="#9B6BFF" />
      </linearGradient>
    </defs>
    <rect x="1" y="1" width="62" height="62" rx="14" fill="#0b0f18" stroke="rgba(255,255,255,0.12)" />
    <path d="M14 46V18l10 14 10-14v28" fill="none" stroke="url(#lg-ms)" strokeWidth="4.5" strokeLinejoin="round" strokeLinecap="round" />
    <path d="M52 21c-2-2.5-5-3.5-8-3-4 .6-5.5 4.6-2.5 7l5 3.6c3.2 2.4 1.6 7.2-2.6 7.6-3 .3-5.6-.8-7.4-3" fill="none" stroke="#F8FAFC" strokeWidth="4.5" strokeLinecap="round" />
    <circle cx="24" cy="32" r="2.6" fill="#22D3EE" />
  </svg>
);

export const Wordmark = () => (
  <span className="font-display text-[15px] font-bold tracking-tight text-white">
    MS<span className="text-[#7c9bff]">/</span>INFRA
  </span>
);
