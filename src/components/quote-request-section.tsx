import { QuoteRequestForm } from "@/components/quote-request-form";

// D-081: the homepage quote section, reused at the end of guide pages.
// The copy matches the homepage section; do not add claims here.
export function QuoteRequestSection() {
  return (
    <section id="quote" className="scroll-mt-24 bg-[#012765] px-5 py-20 sm:px-8 lg:py-28">
      <div className="mx-auto grid max-w-7xl items-start gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <div className="text-[#F5F1E8] lg:sticky lg:top-28">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D1C4B8]">Request a quote</p>
          <h2 className="font-editorial mt-5 text-4xl font-normal leading-[1.02] tracking-[-0.04em] sm:text-5xl lg:text-6xl">Tell us about your painting project.</h2>
          <p className="mt-6 max-w-xl text-lg leading-8 text-[#F5F1E8]/80">Tell us about your interior, exterior, cabinet, or commercial project across the DMV.</p>
          <p className="mt-8 max-w-xl border-l border-[#D1C4B8] pl-5 text-sm leading-6 text-[#D1C4B8]">Submitting this form does not confirm service availability, pricing, scheduling, or booking. A PaintSwitch team member will review your request and follow up.</p>
        </div>
        <QuoteRequestForm />
      </div>
    </section>
  );
}
