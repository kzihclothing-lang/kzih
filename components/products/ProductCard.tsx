"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Product, ProductSize } from "@/types/product";
import { formatPrice } from "@/lib/utils";
import { useCart } from "@/lib/cart";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { addItem } = useCart();
  const [hovered, setHovered] = useState(false);
  const [quickAddOpen, setQuickAddOpen] = useState(false);

  const handleQuickAdd = (size: ProductSize, e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addItem({
      productId: product.id,
      slug: product.slug,
      name: product.name,
      price: product.price,
      image: product.images[0],
      size,
      color: product.colors[0]?.name ?? "Obsidian Black",
    });
    setQuickAddOpen(false);
  };

  return (
    <article
      className="group relative flex flex-col"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => {
        setHovered(false);
        setQuickAddOpen(false);
      }}
    >
      <Link
        href={`/products/${product.slug}`}
        className="relative aspect-[3/4] w-full bg-charcoal overflow-hidden block"
      >
        <Image
          src={hovered && product.hoverImage ? product.hoverImage : product.images[0]}
          alt={product.name}
          fill
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
        />

        {/* Badge */}
        {product.badge && (
          <span className="absolute top-3 left-3 px-2.5 py-1 bg-obsidian/85 text-bone text-[9px] tracking-[0.24em] uppercase">
            {product.badge}
          </span>
        )}

        {/* Quick Add Overlay (Desktop Hover & Mobile Tap) */}
        <div
          className="flex absolute inset-x-0 bottom-0 p-2.5 sm:p-3 bg-gradient-to-t from-black/90 via-black/60 to-transparent md:opacity-0 md:group-hover:opacity-100 transition-opacity duration-300 flex-col gap-2"
          onClick={(e) => e.preventDefault()}
        >
          {quickAddOpen ? (
            <div className="flex flex-wrap gap-1.5 justify-center">
              {product.sizes.map((size) => (
                <button
                  key={size}
                  type="button"
                  onClick={(e) => handleQuickAdd(size, e)}
                  className="px-2.5 py-1.5 bg-obsidian/90 border border-graphite hover:border-bone hover:bg-bone hover:text-obsidian text-bone text-[10px] tracking-[0.18em] uppercase transition-colors cursor-pointer"
                >
                  {size}
                </button>
              ))}
            </div>
          ) : (
            <button
              type="button"
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                if (product.sizes.length === 1) {
                  handleQuickAdd(product.sizes[0], e);
                } else {
                  setQuickAddOpen(true);
                }
              }}
              className="w-full py-2.5 bg-obsidian/90 border border-graphite hover:border-bone text-bone text-[10px] tracking-[0.24em] uppercase transition-colors cursor-pointer"
            >
              QUICK ADD +
            </button>
          )}
        </div>
      </Link>

      {/* Product Info */}
      <div className="pt-4 flex flex-col gap-1.5">
        <div className="flex items-start justify-between gap-3">
          <Link
            href={`/products/${product.slug}`}
            className="text-xs tracking-[0.1em] uppercase text-bone hover:text-antique-silver transition-colors leading-snug"
          >
            {product.name}
          </Link>
          <span className="text-xs tracking-[0.1em] text-muted-silver font-mono shrink-0">
            {formatPrice(product.price, product.currency)}
          </span>
        </div>

        {/* Color Swatches */}
        {product.colors.length > 0 && (
          <div className="flex items-center gap-1.5 mt-0.5">
            {product.colors.map((color) => (
              <span
                key={color.name}
                title={color.name}
                className="w-2.5 h-2.5 border border-graphite/80 inline-block"
                style={{ backgroundColor: color.hex }}
              />
            ))}
          </div>
        )}
      </div>
    </article>
  );
}

