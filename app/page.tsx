import Link from "next/link";
import { CinematicHero } from "@/components/hero/CinematicHero";
import { NewDropSection } from "@/components/editorial/NewDropSection";
import { FeaturedCollections } from "@/components/collections/FeaturedCollections";
import { CampaignEditorial } from "@/components/editorial/CampaignEditorial";
import { BrandPhilosophy } from "@/components/editorial/BrandPhilosophy";
import { NewsletterSection } from "@/components/editorial/NewsletterSection";
import { ProductCard } from "@/components/products/ProductCard";
import { products } from "@/data/products";

export default function HomePage() {
  const bestSellers = products.filter((p) => p.bestseller).slice(0, 4);

  return (
    <>
      <CinematicHero posterSrc="/images/hero-campaign.png" />

      <NewDropSection />

      <FeaturedCollections />

      <CampaignEditorial />

      {/* Best Sellers */}
      <section className="py-24 lg:py-36 bg-obsidian border-t border-graphite/50">
        <div className="max-w-[1600px] mx-auto px-6 sm:px-10 lg:px-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-14 lg:mb-20">
            <div>
              <p className="text-[10px] tracking-[0.3em] uppercase text-antique-silver mb-3">
                MOST SOUGHT AFTER
              </p>
              <h2 className="font-display font-bold text-3xl sm:text-5xl tracking-[0.06em] uppercase text-bone">
                BEST SELLERS
              </h2>
            </div>
            <Link
              href="/shop?sort=featured"
              className="text-[11px] tracking-[0.24em] uppercase text-muted-silver hover:text-bone transition-colors"
            >
              SHOP ALL BEST SELLERS
            </Link>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-5 gap-y-12 sm:gap-x-8">
            {bestSellers.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      <BrandPhilosophy />

      <NewsletterSection />
    </>
  );
}
