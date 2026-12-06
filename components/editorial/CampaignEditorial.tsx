import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

export function CampaignEditorial() {
  return (
    <section className="relative w-full min-h-[75vh] flex items-center bg-obsidian overflow-hidden border-t border-graphite/50">
      <div className="absolute inset-0">
        <Image
          src="/images/campaign-bw.png"
          alt="KIZH Black and White Editorial Campaign"
          fill
          className="object-cover object-center grayscale contrast-125"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-obsidian/60" />
      </div>

      <div className="relative z-10 max-w-[1600px] mx-auto px-6 sm:px-10 lg:px-12 py-24 lg:py-36 w-full">
        <div className="max-w-2xl">
          <p className="text-[10px] tracking-[0.32em] uppercase text-antique-silver mb-5">
            CAMPAIGN EDITORIAL
          </p>
          <h2 className="font-display font-extrabold text-4xl sm:text-6xl lg:text-7xl tracking-[0.04em] uppercase text-bone leading-[0.98] mb-6">
            NOT MADE TO BLEND IN.
          </h2>
          <p className="font-serif italic text-xl sm:text-2xl text-muted-silver leading-relaxed mb-10">
            KIZH exists beyond trends, beyond expectations and beyond
            convention.
          </p>
          <Link
            href="/about"
            className="inline-flex items-center gap-4 px-8 py-4 border border-bone text-bone text-[11px] tracking-[0.26em] uppercase hover:bg-bone hover:text-obsidian transition-colors duration-300"
          >
            <span>EXPLORE KIZH</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}

