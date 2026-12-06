import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { collections } from "@/data/collections";
import { LiveContourBackground } from "@/components/animations/LiveContourBackground";

export function FeaturedCollections() {
  const featured = collections.filter((c) => c.slug !== "the-new-drop");

  return (
    <section className="relative overflow-hidden py-24 lg:py-36 bg-charcoal/40 border-t border-graphite/50">
      <LiveContourBackground variant="diagonal" />
      <div className="relative z-10 max-w-[1600px] mx-auto px-6 sm:px-10 lg:px-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-14 lg:mb-20">
          <div>
            <p className="text-[10px] tracking-[0.3em] uppercase text-antique-silver mb-3">
              CURATED SILHOUETTES
            </p>
            <h2 className="font-display font-bold text-3xl sm:text-5xl tracking-[0.06em] uppercase text-bone">
              COLLECTIONS
            </h2>
          </div>
          <Link
            href="/shop"
            className="text-[11px] tracking-[0.24em] uppercase text-muted-silver hover:text-bone transition-colors"
          >
            VIEW ALL PIECES
          </Link>
        </div>

        {/* Unconventional asymmetrical editorial grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 lg:gap-8">
          {featured.map((col, idx) => {
            const spanClass =
              idx === 0
                ? "md:col-span-7 aspect-[16/11]"
                : idx === 1
                ? "md:col-span-5 aspect-[4/5]"
                : idx === 2
                ? "md:col-span-4 aspect-[3/4]"
                : idx === 3
                ? "md:col-span-4 aspect-[3/4]"
                : "md:col-span-4 aspect-[3/4]";

            return (
              <Link
                key={col.slug}
                href={`/collections/${col.slug}`}
                className={`group relative overflow-hidden bg-obsidian block ${spanClass}`}
              >
                <Image
                  src={col.image}
                  alt={col.title}
                  fill
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-obsidian/90 via-obsidian/20 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8 flex items-end justify-between">
                  <div>
                    <h3 className="font-display font-bold text-xl sm:text-2xl tracking-[0.14em] uppercase text-bone mb-1">
                      {col.title}
                    </h3>
                    <p className="text-xs text-antique-silver tracking-[0.08em]">
                      {col.subtitle}
                    </p>
                  </div>
                  <span className="p-2.5 border border-graphite/80 text-bone group-hover:bg-bone group-hover:text-obsidian transition-colors duration-300">
                    <ArrowUpRight className="w-4 h-4" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}

