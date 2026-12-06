import type { Metadata } from "next";
import { Suspense } from "react";
import { products } from "@/data/products";
import { ShopCatalogClient } from "@/components/products/ShopCatalogClient";

export const metadata: Metadata = {
  title: "Shop All",
  description:
    "Explore KHIZ luxury streetwear: oversized t-shirts, graphic tees, hoodies, cargo pants, denim, outerwear, and accessories.",
};

async function ShopCatalogWrapper({
  searchParams,
}: {
  searchParams: Promise<{ category?: string; sort?: string }>;
}) {
  const params = await searchParams;
  return (
    <ShopCatalogClient
      initialProducts={products}
      initialCategory={params.category ?? "all"}
      initialSort={params.sort ?? "featured"}
    />
  );
}

export default function ShopPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string; sort?: string }>;
}) {

  return (
    <div className="pt-24 lg:pt-28 bg-obsidian min-h-screen">
      {/* Editorial Banner */}
      <section className="border-b border-graphite/70 py-14 lg:py-20">
        <div className="max-w-[1600px] mx-auto px-6 sm:px-10 lg:px-12">
          <p className="text-[10px] tracking-[0.32em] uppercase text-antique-silver mb-3">
            KHIZ ARCHIVE &amp; SEASONAL
          </p>
          <h1 className="font-display font-extrabold text-4xl sm:text-6xl tracking-[0.06em] uppercase text-bone mb-4">
            SHOP ALL
          </h1>
          <p className="text-sm text-antique-silver max-w-xl leading-relaxed">
            Sample catalog presentation. Oversized and boxy unisex silhouettes
            crafted in dark neutral palettes.
          </p>
        </div>
      </section>

      <Suspense
        fallback={
          <div className="max-w-[1600px] mx-auto px-6 sm:px-10 lg:px-12 py-24 text-xs tracking-[0.24em] uppercase text-antique-silver">
            LOADING CATALOG...
          </div>
        }
      >
        <ShopCatalogWrapper searchParams={searchParams} />
      </Suspense>

      {/* Size Guide Anchor */}
      <section
        id="size-guide"
        className="border-t border-graphite/70 py-16 lg:py-24 bg-charcoal/30"
      >
        <div className="max-w-[1200px] mx-auto px-6 sm:px-10 lg:px-12">
          <h2 className="font-display font-bold text-2xl tracking-[0.14em] uppercase text-bone mb-4">
            UNISEX FIT &amp; SIZE GUIDE
          </h2>
          <p className="text-xs text-antique-silver mb-8 max-w-xl leading-relaxed">
            KHIZ garments are cut with an intentional oversized, boxy
            silhouette. Take your usual size for the intended drape, or size
            down for a closer fit.
          </p>
          <div className="overflow-x-auto border border-graphite">
            <table className="w-full text-left text-xs">
              <thead className="bg-obsidian border-b border-graphite text-antique-silver tracking-[0.2em] uppercase">
                <tr>
                  <th className="py-3.5 px-4">Size</th>
                  <th className="py-3.5 px-4">Chest (in)</th>
                  <th className="py-3.5 px-4">Length (in)</th>
                  <th className="py-3.5 px-4">Waist (in)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-graphite/60 text-muted-silver font-mono">
                <tr>
                  <td className="py-3 px-4 text-bone">XS</td>
                  <td className="py-3 px-4">42</td>
                  <td className="py-3 px-4">27</td>
                  <td className="py-3 px-4">28–29</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 text-bone">S</td>
                  <td className="py-3 px-4">44</td>
                  <td className="py-3 px-4">28</td>
                  <td className="py-3 px-4">30–31</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 text-bone">M</td>
                  <td className="py-3 px-4">46</td>
                  <td className="py-3 px-4">29</td>
                  <td className="py-3 px-4">32–33</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 text-bone">L</td>
                  <td className="py-3 px-4">48</td>
                  <td className="py-3 px-4">30</td>
                  <td className="py-3 px-4">34–35</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 text-bone">XL</td>
                  <td className="py-3 px-4">50</td>
                  <td className="py-3 px-4">31</td>
                  <td className="py-3 px-4">36–38</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </div>
  );
}

