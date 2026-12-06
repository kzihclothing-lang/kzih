import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { products, getProductBySlug } from "@/data/products";
import { ProductDetailClient } from "@/components/products/ProductDetailClient";
import { ProductCard } from "@/components/products/ProductCard";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return { title: "Product Not Found" };

  return {
    title: product.name,
    description: product.description,
  };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const related = products
    .filter((p) => p.id !== product.id)
    .slice(0, 4);

  return (
    <div className="pt-20 bg-obsidian min-h-screen">
      <ProductDetailClient product={product} />

      {/* Related Products */}
      <section className="border-t border-graphite/70 py-20 lg:py-28">
        <div className="max-w-[1600px] mx-auto px-6 sm:px-10 lg:px-12">
          <h2 className="font-display font-bold text-2xl sm:text-3xl tracking-[0.08em] uppercase text-bone mb-10">
            COMPLETE THE SILHOUETTE
          </h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-5 gap-y-10 sm:gap-x-8">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

