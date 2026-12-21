import { Reveal } from "@/components/motion/Reveal";
import { SplitText } from "@/components/motion/SplitText";
import { Rich } from "./Rich";
import { cn } from "@/lib/utils";

type Props = { eyebrow?: string; title: string; intro?: string; align?: "left" | "center"; className?: string; accent?: string[] };

export function SectionHeading({ eyebrow, title, intro, align = "left", className, accent }: Props) {
  return (
    <div className={cn("max-w-3xl", align === "center" && "mx-auto text-center", className)}>
      {eyebrow && <Reveal><span className="eyebrow">{eyebrow}</span></Reveal>}
      <SplitText as="h2" text={title} accent={accent} className={cn("display-2", eyebrow && "mt-5")} />
      {intro && (
        <Reveal delay={0.15}>
          <p className="mt-6 text-lg leading-relaxed text-mist"><Rich text={intro} /></p>
        </Reveal>
      )}
    </div>
  );
}
