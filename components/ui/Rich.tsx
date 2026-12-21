import { SmartLink } from "./SmartLink";

const TOKEN = /(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/g;

export function Rich({ text }: { text: string }) {
  return (
    <>
      {text.split(TOKEN).map((part, i) => {
        if (part.startsWith("**")) return <strong key={i} className="font-semibold text-ice">{part.slice(2, -2)}</strong>;
        const m = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
        if (m) return <SmartLink key={i} href={m[2]} className="link-u text-brand-2 hover:text-ice">{m[1]}</SmartLink>;
        return part;
      })}
    </>
  );
}

/** Splits text on blank lines and renders each chunk as a paragraph. */
export function Paras({ text, className }: { text: string; className?: string }) {
  return (
    <>
      {text.split("\n\n").map((p, i) => <p key={i} className={className}><Rich text={p} /></p>)}
    </>
  );
}
