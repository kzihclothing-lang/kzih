"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Plus, Minus, ChevronDown, Check } from "lucide-react";
import { Product, ProductSize } from "@/types/product";
import { formatPrice } from "@/lib/utils";
import { useCart } from "@/lib/cart";

interface ProductDetailClientProps {
  product: Product;
}

export function ProductDetailClient({ product }: ProductDetailClientProps) {
  const { addItem } = useCart();

  const [selectedSize, setSelectedSize] = useState<ProductSize | null>(
    product.sizes.length === 1 ? product.sizes[0] : null
  );
  const [selectedColor, setSelectedColor] = useState<string>(
    product.colors[0]?.name ?? "Obsidian Black"
  );
  const [quantity, setQuantity] = useState(1);
  const [sizeError, setSizeError] = useState(false);
  const [addedFeedback, setAddedFeedback] = useState(false);
  const [openAccordion, setOpenAccordion] = useState<string | null>("details");

  const handleAddToBag = () => {
    if (!selectedSize) {
      setSizeError(true);
      return;
    }
    setSizeError(false);
    addItem(
      {
        productId: product.id,
        slug: product.slug,
        name: product.name,
        price: product.price,
        image: product.images[0],
        size: selectedSize,
        color: selectedColor,
      },
      quantity
    );
    setAddedFeedback(true);
    setTimeout(() => setAddedFeedback(false), 1800);
  };

  return (
    <div className="max-w-[1600px] mx-auto px-6 sm:px-10 lg:px-12 py-10 lg:py-16">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
        {/* Left: Large Product Gallery */}
        <div className="lg:col-span-7 flex flex-col gap-4">
          {product.images.map((img, idx) => (
            <div
              key={`${img}-${idx}`}
              className="relative aspect-[3/4] w-full bg-charcoal overflow-hidden"
            >
              <Image
                src={img}
                alt={`${product.name} — view ${idx + 1}`}
                fill
                priority={idx === 0}
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 58vw"
              />
            </div>
          ))}
        </div>

        {/* Right: Sticky Purchase Information */}
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <div className="flex items-center gap-3 text-[10px] tracking-[0.26em] uppercase text-antique-silver mb-3">
              <Link href="/shop" className="hover:text-bone transition-colors">
                SHOP
              </Link>
              <span>/</span>
              <span>{product.categoryLabel}</span>
            </div>

            <h1 className="font-display font-bold text-2xl sm:text-3xl tracking-[0.06em] uppercase text-bone mb-3">
              {product.name}
            </h1>

            <p className="text-lg font-mono text-muted-silver mb-6">
              {formatPrice(product.price, product.currency)}
            </p>

            <p className="text-sm text-antique-silver leading-relaxed mb-8">
              {product.description}
            </p>

            {/* Color Selection */}
            {product.colors.length > 0 && (
              <div className="mb-7">
                <span className="block text-[10px] tracking-[0.26em] uppercase text-antique-silver mb-3">
                  COLOR: <span className="text-bone">{selectedColor}</span>
                </span>
                <div className="flex items-center gap-3">
                  {product.colors.map((c) => (
                    <button
                      key={c.name}
                      type="button"
                      onClick={() => setSelectedColor(c.name)}
                      aria-label={`Select color ${c.name}`}
                      className={`w-7 h-7 border transition-all cursor-pointer ${
                        selectedColor === c.name
                          ? "border-bone scale-110"
                          : "border-graphite hover:border-antique-silver"
                      }`}
                      style={{ backgroundColor: c.hex }}
                    />
                  ))}
                </div>
              </div>
            )}

            {/* Size Selection */}
            <div className="mb-7">
              <div className="flex items-center justify-between mb-3">
                <span className="text-[10px] tracking-[0.26em] uppercase text-antique-silver">
                  SIZE:{" "}
                  <span className="text-bone">
                    {selectedSize ?? "SELECT SIZE"}
                  </span>
                </span>
                <Link
                  href="/shop#size-guide"
                  className="text-[10px] tracking-[0.22em] uppercase text-muted-silver hover:text-bone underline"
                >
                  SIZE GUIDE
                </Link>
              </div>

              <div className="grid grid-cols-5 gap-2">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    type="button"
                    onClick={() => {
                      setSelectedSize(size);
                      setSizeError(false);
                    }}
                    className={`py-3 text-xs tracking-[0.18em] uppercase border transition-colors cursor-pointer ${
                      selectedSize === size
                        ? "bg-bone text-obsidian border-bone font-medium"
                        : "border-graphite text-muted-silver hover:border-antique-silver hover:text-bone"
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>

              {sizeError && (
                <p className="text-xs text-red-400 mt-2">
                  Please select a size before adding to bag.
                </p>
              )}
            </div>

            {/* Quantity & Add to Bag */}
            <div className="flex gap-3 mb-8">
              <div className="flex items-center border border-graphite">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="px-3.5 py-4 text-antique-silver hover:text-bone transition-colors cursor-pointer"
                  aria-label="Decrease quantity"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <span className="px-4 text-xs font-mono text-bone">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => q + 1)}
                  className="px-3.5 py-4 text-antique-silver hover:text-bone transition-colors cursor-pointer"
                  aria-label="Increase quantity"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>

              <button
                type="button"
                onClick={handleAddToBag}
                disabled={!product.inStock}
                className="flex-1 py-4 bg-bone text-obsidian text-[11px] tracking-[0.26em] uppercase font-medium hover:bg-muted-silver transition-colors flex items-center justify-center gap-2 cursor-pointer disabled:opacity-40"
              >
                {addedFeedback ? (
                  <>
                    <Check className="w-4 h-4" />
                    <span>ADDED TO BAG</span>
                  </>
                ) : product.inStock ? (
                  <span>ADD TO BAG</span>
                ) : (
                  <span>SOLD OUT</span>
                )}
              </button>
            </div>

            {/* Availability */}
            <p className="text-[11px] tracking-[0.18em] uppercase text-antique-silver mb-8">
              AVAILABILITY:{" "}
              <span className="text-bone">
                {product.inStock ? "IN STOCK — READY TO SHIP" : "OUT OF STOCK"}
              </span>
            </p>

            {/* Accordions */}
            <div className="border-t border-graphite divide-y divide-graphite">
              {[
                {
                  id: "details",
                  title: "DETAILS & CARE",
                  content: (
                    <div className="space-y-3 text-xs text-antique-silver leading-relaxed">
                      <ul className="list-disc pl-4 space-y-1">
                        {product.details.map((d, i) => (
                          <li key={i}>{d}</li>
                        ))}
                      </ul>
                      <ul className="list-disc pl-4 space-y-1 pt-2 border-t border-graphite/50">
                        {product.care.map((c, i) => (
                          <li key={i}>{c}</li>
                        ))}
                      </ul>
                    </div>
                  ),
                },
                {
                  id: "shipping",
                  title: "SHIPPING & RETURNS",
                  content: (
                    <p className="text-xs text-antique-silver leading-relaxed">
                      Pan-India express shipping available (2–4 business days).
                      Unworn items with original tags may be returned within 14
                      days of delivery.
                    </p>
                  ),
                },
              ].map((acc) => (
                <div key={acc.id}>
                  <button
                    type="button"
                    onClick={() =>
                      setOpenAccordion(
                        openAccordion === acc.id ? null : acc.id
                      )
                    }
                    className="w-full py-4 flex items-center justify-between text-[11px] tracking-[0.24em] uppercase text-bone cursor-pointer"
                  >
                    <span>{acc.title}</span>
                    <ChevronDown
                      className={`w-4 h-4 transition-transform duration-300 ${
                        openAccordion === acc.id ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {openAccordion === acc.id && (
                    <div className="pb-5">{acc.content}</div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

