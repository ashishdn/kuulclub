import type { Plan } from "@/lib/pricing";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { Button } from "@/components/ui/Button";
import { Rich } from "@/components/ui/Rich";
import { Check } from "@/components/ui/Icons";

export function PlanCard({ plan }: { plan: Plan }) {
  return (
    <SpotlightCard className="flex h-full flex-col p-8 md:p-10">
      <h3 className="font-serif text-3xl">{plan.name}</h3>
      {plan.access && (
        <p className="mt-3 inline-flex w-fit rounded-full border border-brand/30 bg-brand/10 px-3 py-1 text-xs text-brand-2">
          <Rich text={plan.access} />
        </p>
      )}
      <p className="mt-8 flex items-baseline gap-2">
        <span className="font-serif text-6xl tracking-tight">{plan.price}</span>
        {plan.period && <span className="text-mist">{plan.period}</span>}
      </p>
      <p className="mt-4 font-medium text-ice">{plan.headline}</p>
      {plan.desc && <p className="mt-2 text-sm text-mist">{plan.desc}</p>}
      <ul className="mt-8 space-y-3 border-t border-white/[0.08] pt-8 text-[15px] text-ice/80">
        {plan.features.map((f) => (
          <li key={f} className="flex gap-3"><Check className="mt-0.5 size-4 shrink-0 text-brand" />{f}</li>
        ))}
      </ul>
      <div className="mt-auto pt-10"><Button href={plan.href} block>Buy Now</Button></div>
    </SpotlightCard>
  );
}
