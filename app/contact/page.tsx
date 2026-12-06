import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact & Client Services",
  description:
    "Contact KIZH client services, shipping and returns information, privacy policy, and terms.",
};

export default function ContactPage() {
  return (
    <div className="pt-28 lg:pt-36 pb-24 bg-obsidian min-h-screen">
      <div className="max-w-[1200px] mx-auto px-6 sm:px-10 lg:px-12 space-y-20">
        <div>
          <p className="text-[10px] tracking-[0.32em] uppercase text-antique-silver mb-3">
            CLIENT SERVICES
          </p>
          <h1 className="font-display font-extrabold text-4xl sm:text-6xl tracking-[0.06em] uppercase text-bone mb-6">
            CONTACT KIZH
          </h1>
          <p className="text-sm text-antique-silver max-w-xl leading-relaxed">
            For order inquiries, press, or wholesale requests, reach out to our
            client services team.
          </p>
          <p className="text-xs tracking-[0.2em] uppercase text-bone mt-6">
            CLIENT@KIZH.STUDIO
          </p>
        </div>

        <section id="shipping" className="pt-12 border-t border-graphite">
          <h2 className="font-display font-bold text-xl tracking-[0.14em] uppercase text-bone mb-4">
            SHIPPING &amp; RETURNS
          </h2>
          <p className="text-sm text-antique-silver max-w-2xl leading-relaxed">
            Orders are dispatched across India within 2–4 business days.
            International shipping is available on request. Unworn garments in
            original condition with all tags attached may be returned within 14
            days of delivery.
          </p>
        </section>

        <section id="privacy" className="pt-12 border-t border-graphite">
          <h2 className="font-display font-bold text-xl tracking-[0.14em] uppercase text-bone mb-4">
            PRIVACY POLICY
          </h2>
          <p className="text-sm text-antique-silver max-w-2xl leading-relaxed">
            KIZH respects your privacy. Personal information collected during
            browsing or checkout is used solely to fulfill orders and provide
            requested dispatches.
          </p>
        </section>

        <section id="terms" className="pt-12 border-t border-graphite">
          <h2 className="font-display font-bold text-xl tracking-[0.14em] uppercase text-bone mb-4">
            TERMS &amp; CONDITIONS
          </h2>
          <p className="text-sm text-antique-silver max-w-2xl leading-relaxed">
            All content, imagery, and designs on this site are the property of
            KIZH. Sample catalog items are displayed for demonstration until
            production inventory is connected.
          </p>
        </section>
      </div>
    </div>
  );
}

