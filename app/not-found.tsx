import { Button } from "@/components/ui/Button";
import { Glow } from "@/components/ui/Glow";

export default function NotFound() {
  return (
    <section className="relative grid min-h-[80svh] place-items-center overflow-hidden pt-24 text-center">
      <Glow />
      <div className="shell relative">
        <p className="eyebrow">404</p>
        <h1 className="display-1 mt-6">Page not found</h1>
        <div className="mt-10 flex justify-center"><Button href="/">Back home</Button></div>
      </div>
    </section>
  );
}
