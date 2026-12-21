import Image from "next/image";
import { img } from "@/lib/images";

export function BrandGlow() {
  return (
    <div className="absolute inset-0 overflow-hidden bg-ink-3">
      <div className="absolute -left-1/4 -top-1/4 size-[80%] rounded-full bg-[radial-gradient(closest-side,rgba(46,168,255,0.48),transparent)] animate-[float_9s_ease-in-out_infinite]" />
      <div className="absolute -bottom-1/4 -right-1/4 size-[80%] rounded-full bg-[radial-gradient(closest-side,rgba(11,95,255,0.60),transparent)] animate-[float_11s_ease-in-out_infinite_reverse]" />
      <div className="absolute inset-0 grid place-items-center">
        <Image src={img.logo} alt="" width={200} height={70} className="h-14 w-auto opacity-40" />
      </div>
    </div>
  );
}
