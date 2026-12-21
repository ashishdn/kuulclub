export function Glow({ className = "" }: { className?: string }) {
  return (
    <div aria-hidden className={`pointer-events-none absolute left-1/2 top-0 h-[520px] w-[1100px] max-w-[140vw] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(46,168,255,0.22),transparent)] ${className}`} />
  );
}
