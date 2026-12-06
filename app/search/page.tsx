"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { Search as SearchIcon, X } from "lucide-react";
import { products } from "@/data/products";
import { collections } from "@/data/collections";
import { ProductCard } from "@/components/products/ProductCard";

const SUGGESTIONS = ["Hoodie", "Graphic", "Cargo", "Denim", "Jacket", "Silver"];

export default function SearchPage() {
  const [query, setQuery] = useState("");

  const trimmed = query.trim().toLowerCase();

  const matchedProducts = useMemo(() => {
    if (!trimmed) return [];
    return products.filter(
      (p) =>
        p.name.toLowerCase().includes(trimmed) ||
        p.categoryLabel.toLowerCase().includes(trimmed) ||
        p.description.toLowerCase().includes(trimmed)
    );
  }, [trimmed]);

  const matchedCollections = useMemo(() => {
    if (!trimmed) return [];
    return collections.filter(
      (c) =>
        c.title.toLowerCase().includes(trimmed) ||
        c.subtitle.toLowerCase().includes(trimmed)
    );
  }, [trimmed]);

  return (
    <div className="pt-28 lg:pt-36 pb-24 bg-obsidian min-h-screen">
      <div className="max-w-[1600px] mx-auto px-6 sm:px-10 lg:px-12">
        <p className="text-[10px] tracking-[0.32em] uppercase text-antique-silver mb-4">
          SEARCH ARCHIVE
        </p>

        {/* Search Input */}
        <div className="relative flex items-center border-b border-graphite focus-within:border-bone transition-colors pb-4 mb-8">
          <SearchIcon className="w-5 h-5 text-antique-silver mr-4 shrink-0" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="SEARCH PIECES, COLLECTIONS..."
            aria-label="Search products and collections"
            autoFocus
            className="w-full bg-transparent font-display text-xl sm:text-3xl tracking-[0.06em] uppercase text-bone placeholder:text-antique-silver/40 focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear search"
              className="p-2 text-antique-silver hover:text-bone cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          )}
        </div>

        {/* Suggestions */}
        {!trimmed && (
          <div className="mb-16">
            <p className="text-[10px] tracking-[0.26em] uppercase text-antique-silver mb-4">
              POPULAR SEARCHES
            </p>
            <div className="flex flex-wrap gap-2.5">
              {SUGGESTIONS.map((term) => (
                <button
                  key={term}
                  type="button"
                  onClick={() => setQuery(term)}
                  className="px-4 py-2 border border-graphite text-xs tracking-[0.18em] uppercase text-muted-silver hover:border-bone hover:text-bone transition-colors cursor-pointer"
                >
                  {term}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Results */}
        {trimmed && (
          <div className="space-y-16">
            {matchedCollections.length > 0 && (
              <div>
                <h2 className="text-[10px] tracking-[0.28em] uppercase text-antique-silver mb-6">
                  COLLECTIONS ({matchedCollections.length})
                </h2>
                <div className="flex flex-wrap gap-4">
                  {matchedCollections.map((c) => (
                    <Link
                      key={c.slug}
                      href={`/collections/${c.slug}`}
                      className="px-6 py-4 border border-graphite hover:border-bone transition-colors"
                    >
                      <span className="block font-display text-sm tracking-[0.14em] uppercase text-bone">
                        {c.title}
                      </span>
                      <span className="block text-xs text-antique-silver mt-1">
                        {c.subtitle}
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            )}

            <div>
              <h2 className="text-[10px] tracking-[0.28em] uppercase text-antique-silver mb-6">
                PIECES ({matchedProducts.length})
              </h2>
              {matchedProducts.length === 0 ? (
                <div className="py-20 text-center border border-graphite/60">
                  <p className="font-serif italic text-2xl text-bone mb-3">
                    No results found for &ldquo;{query}&rdquo;.
                  </p>
                  <p className="text-xs text-antique-silver mb-6">
                    Try another keyword or browse the full collection.
                  </p>
                  <button
                    type="button"
                    onClick={() => setQuery("")}
                    className="px-6 py-3 bg-bone text-obsidian text-[11px] tracking-[0.24em] uppercase cursor-pointer"
                  >
                    CLEAR SEARCH
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-5 gap-y-12 sm:gap-x-8">
                  {matchedProducts.map((p) => (
                    <ProductCard key={p.id} product={p} />
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

