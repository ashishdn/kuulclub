"use client";
import { useState } from "react";
import { site } from "@/lib/site";
import { ArrowRight } from "@/components/ui/Icons";

/*
 * No backend yet: submitting opens the visitor's email app with the message pre-filled.
 * TODO: swap onSubmit for a real form service (Formspree, Resend, etc.) when ready.
 */
export function ContactForm() {
  const [sent, setSent] = useState(false);

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const name = `${f.get("first") ?? ""} ${f.get("last") ?? ""}`.trim();
    const body = [
      `Name: ${name}`,
      `Email: ${f.get("email") ?? ""}`,
      `Phone: ${f.get("phone") || "-"}`,
      "",
      String(f.get("message") ?? ""),
    ].join("\n");
    const subject = `Website inquiry from ${name || "a visitor"}`;
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };

  return (
    <form onSubmit={onSubmit} className="grid gap-5 sm:grid-cols-2">
      <Field label="First Name" name="first" autoComplete="given-name" required />
      <Field label="Last Name" name="last" autoComplete="family-name" required />
      <Field label="Email" name="email" type="email" autoComplete="email" required />
      <Field label="Phone" name="phone" type="tel" autoComplete="tel" />
      <label className="flex flex-col gap-2 sm:col-span-2">
        <span className="text-sm text-ice/80">How can we help?</span>
        <textarea name="message" rows={5} required className="field resize-y" placeholder="Ask about your first visit, memberships, or group options…" />
      </label>
      <div className="flex flex-wrap items-center gap-5 sm:col-span-2">
        <button type="submit"
          className="group relative isolate inline-flex h-14 items-center gap-3 overflow-hidden rounded-full bg-brand pl-7 pr-1.5 font-medium text-ink shadow-[0_8px_30px_-12px_rgba(46,168,255,0.7)] transition-shadow duration-500 hover:shadow-[0_14px_44px_-12px_rgba(46,168,255,0.9)]">
          <span aria-hidden className="absolute inset-0 -z-10 origin-left scale-x-0 rounded-full bg-brand-2 transition-transform duration-[650ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100" />
          <span>Send</span>
          <span className="relative grid size-11 place-items-center overflow-hidden rounded-full bg-ink text-brand">
            <ArrowRight className="size-4 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-[180%]" />
            <ArrowRight className="absolute size-4 -translate-x-[180%] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-0" />
          </span>
        </button>
        {sent && (
          <p role="status" className="text-sm text-mist">
            Your email app should open with your message. If it didn’t, email us at{" "}
            <a href={`mailto:${site.email}`} className="link-u text-brand-2">{site.email}</a>.
          </p>
        )}
      </div>
    </form>
  );
}

function Field({ label, ...input }: { label: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <label className="flex flex-col gap-2">
      <span className="text-sm text-ice/80">{label}{input.required && <span className="text-brand"> *</span>}</span>
      <input type="text" {...input} className="field" />
    </label>
  );
}
