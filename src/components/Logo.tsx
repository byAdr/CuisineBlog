export function Logo() {
  return (
    <span className="inline-flex items-center gap-2.5">
      <svg width="30" height="30" viewBox="0 0 64 64" aria-hidden="true">
        <circle cx="32" cy="32" r="32" fill="#1e3b2f" />
        <path d="M10 26 Q32 10 54 26" fill="none" stroke="#dccdb2" strokeWidth="4" strokeLinecap="round" />
        <path d="M10 37 Q32 21 54 37" fill="none" stroke="#e08a63" strokeWidth="4" strokeLinecap="round" />
        <path d="M10 48 Q32 32 54 48" fill="none" stroke="#b4563a" strokeWidth="4" strokeLinecap="round" />
      </svg>
      <span className="font-display text-2xl leading-none text-foret">Sillon</span>
    </span>
  );
}
