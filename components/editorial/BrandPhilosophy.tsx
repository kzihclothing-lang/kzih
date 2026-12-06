import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { LiveContourBackground } from "@/components/animations/LiveContourBackground";

export function BrandPhilosophy() {
  return (
    <section className="relative overflow-hidden py-28 lg:py-44 bg-obsidian border-t border-graphite/60">
      <LiveContourBackground />
      <div className="relative z-10 max-w-[1200px] mx-auto px-6 sm:px-10 lg:px-12 text-center">
        <p className="text-[10px] tracking-[0.34em] uppercase text-antique-silver mb-8">
          HOUSE PHILOSOPHY
        </p>

        <h2 className="font-display font-extrabold text-4xl sm:text-6xl lg:text-7xl tracking-[0.06em] uppercase text-bone leading-[1.04] mb-8">
          BUILT DIFFERENT.
          <br />
          WORN DIFFERENTLY.
        </h2>

        <p className="font-serif italic text-xl sm:text-2xl lg:text-3xl text-muted-silver max-w-2xl mx-auto leading-relaxed mb-12">
          Fashion is more than what you wear. It is an expression of identity,
          individuality and the confidence to stand apart.
        </p>

        <Link
          href="/about"
          className="inline-flex items-center gap-3 text-[11px] tracking-[0.28em] uppercase text-bone border-b border-bone pb-2 hover:text-antique-silver hover:border-antique-silver transition-colors"
        >
          <span>OUR STORY</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </section>
  );
}

