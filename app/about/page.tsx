import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "About KHIZ",
  description:
    "KHIZ is an independent fashion label built around individuality, creative expression, and the freedom to exist beyond conventional style.",
};

export default function AboutPage() {
  return (
    <div className="pt-20 bg-obsidian min-h-screen">
      {/* Editorial Hero */}
      <section className="relative w-full min-h-[70vh] flex items-end border-b border-graphite overflow-hidden">
        <Image
          src="/images/campaign-bw.png"
          alt="KHIZ Editorial Story"
          fill
          priority
          className="object-cover object-center grayscale contrast-125"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/60 to-obsidian/30" />

        <div className="relative z-10 max-w-[1600px] mx-auto px-6 sm:px-10 lg:px-12 pb-16 lg:pb-24 w-full">
          <p className="text-[10px] tracking-[0.34em] uppercase text-antique-silver mb-4">
            THE HOUSE
          </p>
          <h1 className="font-display font-extrabold text-4xl sm:text-6xl lg:text-8xl tracking-[0.05em] uppercase text-bone leading-[0.96]">
            BEYOND THE ORDINARY.
          </h1>
        </div>
      </section>

      {/* Story Blocks */}
      <section className="py-24 lg:py-36">
        <div className="max-w-[1200px] mx-auto px-6 sm:px-10 lg:px-12 space-y-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5">
              <p className="font-serif italic text-2xl sm:text-3xl text-bone leading-snug">
                &ldquo;Built different. Worn differently.&rdquo;
              </p>
            </div>
            <div className="lg:col-span-7 space-y-6 text-base text-muted-silver leading-relaxed">
              <p>
                KHIZ is an independent fashion label built around individuality,
                creative expression and the freedom to exist beyond
                conventional style.
              </p>
              <p>
                The brand represents a different approach to everyday clothing
                — bold silhouettes, distinctive graphics and a visual language
                that refuses to blend in.
              </p>
              <p>
                The brand is not about following every trend. It is about
                creating an identity that feels personal.
              </p>
            </div>
          </div>

          <div className="pt-10 border-t border-graphite flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <p className="text-xs tracking-[0.26em] uppercase text-antique-silver">
              A NEW LANGUAGE OF LUXURY STREETWEAR
            </p>
            <Link
              href="/shop"
              className="inline-flex items-center gap-3 px-8 py-4 bg-bone text-obsidian text-[11px] tracking-[0.26em] uppercase font-medium hover:bg-muted-silver transition-colors"
            >
              <span>EXPLORE THE COLLECTION</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

