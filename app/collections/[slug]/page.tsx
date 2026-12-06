import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import { collections, getCollectionBySlug } from "@/data/collections";
import { getProductsByCollection } from "@/data/products";
import { ShopCatalogClient } from "@/components/products/ShopCatalogClient";

export function generateStaticParams() {
  return collections.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const collection = getCollectionBySlug(slug);
  if (!collection) return { title: "Collection Not Found" };

  return {
    title: collection.title,
    description: collection.description,
  };
}

export default async function CollectionPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const collection = getCollectionBySlug(slug);

  if (!collection) {
    notFound();
  }

  const collectionProducts = getProductsByCollection(slug);

  return (
    <div className="pt-20 bg-obsidian min-h-screen">
      {/* Editorial Collection Banner */}
      <section className="relative w-full h-[52vh] min-h-[380px] max-h-[600px] overflow-hidden flex items-end border-b border-graphite">
        <Image
          src={collection.image}
          alt={collection.title}
          fill
          priority
          className="object-cover object-center"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/55 to-obsidian/30" />

        <div className="relative z-10 max-w-[1600px] mx-auto px-6 sm:px-10 lg:px-12 pb-12 lg:pb-16 w-full">
          <p className="text-[10px] tracking-[0.32em] uppercase text-antique-silver mb-3">
            COLLECTION
          </p>
          <h1 className="font-display font-extrabold text-4xl sm:text-6xl tracking-[0.06em] uppercase text-bone mb-3">
            {collection.title}
          </h1>
          <p className="font-serif italic text-xl text-muted-silver max-w-xl">
            {collection.subtitle}
          </p>
        </div>
      </section>

      <ShopCatalogClient
        initialProducts={collectionProducts}
        hideCategoryFilter={slug !== "the-new-drop"}
      />
    </div>
  );
}

