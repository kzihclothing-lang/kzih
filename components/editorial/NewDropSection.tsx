import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { products } from "@/data/products";
import { ProductCard } from "@/components/products/ProductCard";
import { LiveContourBackground } from "@/components/animations/LiveContourBackground";

export function NewDropSection() {
  const dropProducts = products.filter((p) => p.newArrival).slice(0, 4);

  return (
    <section className="relative overflow-hidden py-24 lg:py-36 bg-obsidian border-t border-graphite/50">
      <LiveContourBackground variant="vertical" />
      <div className="relative z-10 max-w-[1600px] mx-auto px-6 sm:px-10 lg:px-12">
        {/* Editorial Intro */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end mb-16 lg:mb-24">
          <div className="lg:col-span-7">
            <p className="text-[10px] tracking-[0.3em] uppercase text-antique-silver mb-4">
              SEASONAL RELEASE
            </p>
            <h2 className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl tracking-[0.06em] uppercase text-bone leading-[1.02]">
              THE NEW DROP
            </h2>
          </div>

          <div className="lg:col-span-5 flex flex-col items-start lg:items-end justify-between gap-6">
            <p className="font-serif italic text-xl sm:text-2xl text-muted-silver lg:text-right">
              A different perspective on everyday uniform.
            </p>
            <Link
              href="/collections/the-new-drop"
              className="inline-flex items-center gap-3 text-[11px] tracking-[0.26em] uppercase text-bone border-b border-bone pb-1.5 hover:text-antique-silver hover:border-antique-silver transition-colors"
            >
              <span>DISCOVER THE DROP</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        {/* Asymmetrical Editorial Feature + Product Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
          <Link
            href="/collections/the-new-drop"
            className="lg:col-span-5 relative aspect-[3/4] lg:aspect-auto lg:min-h-[620px] bg-charcoal overflow-hidden group block"
          >
            <Image
              src="/images/collection-new-drop.png"
              alt="KHIZ The New Drop Editorial"
              fill
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
              sizes="(max-width: 1024px) 100vw, 42vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-obsidian/80 via-transparent to-transparent" />
            <div className="absolute bottom-6 left-6 right-6">
              <span className="text-[10px] tracking-[0.26em] uppercase text-antique-silver block mb-2">
                CAPSULE 01
              </span>
              <span className="text-sm tracking-[0.18em] uppercase text-bone">
                EXPLORE FULL LOOKBOOK
              </span>
            </div>
          </Link>

          <div className="lg:col-span-7 grid grid-cols-2 gap-x-5 gap-y-10 sm:gap-x-8">
            {dropProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

