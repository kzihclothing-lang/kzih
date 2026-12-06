"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { X, Plus, Minus, Trash2, ArrowRight } from "lucide-react";
import { useCart } from "@/lib/cart";
import { formatPrice } from "@/lib/utils";

export function CartDrawer() {
  const { items, isOpen, closeCart, subtotal, updateQuantity, removeItem } =
    useCart();

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping Bag"
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/75 backdrop-blur-xs transition-opacity"
        onClick={closeCart}
      />

      {/* Drawer Panel */}
      <div className="relative w-full max-w-md bg-obsidian border-l border-graphite h-full flex flex-col z-10">
        {/* Header */}
        <div className="px-6 py-5 border-b border-graphite flex items-center justify-between">
          <h2 className="text-xs tracking-[0.28em] uppercase text-bone font-medium">
            YOUR BAG ({items.reduce((s, i) => s + i.quantity, 0)})
          </h2>
          <button
            type="button"
            onClick={closeCart}
            className="p-1 text-antique-silver hover:text-bone transition-colors cursor-pointer"
            aria-label="Close bag"
          >
            <X className="w-5 h-5 stroke-[1.5]" />
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-6 py-6">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-16">
              <p className="font-serif italic text-2xl text-bone mb-3">
                Your bag is empty.
              </p>
              <p className="text-xs tracking-[0.15em] uppercase text-antique-silver mb-8 max-w-xs">
                Explore the latest silhouettes and seasonal drops.
              </p>
              <Link
                href="/shop"
                onClick={closeCart}
                className="px-8 py-3.5 bg-bone text-obsidian text-[11px] tracking-[0.24em] uppercase font-medium hover:bg-muted-silver transition-colors"
              >
                EXPLORE COLLECTION
              </Link>
            </div>
          ) : (
            <div className="flex flex-col gap-6">
              {items.map((item) => (
                <div
                  key={`${item.productId}-${item.size}-${item.color}`}
                  className="flex gap-4 pb-6 border-b border-graphite/70"
                >
                  <Link
                    href={`/products/${item.slug}`}
                    onClick={closeCart}
                    className="relative w-20 h-28 bg-charcoal shrink-0 overflow-hidden"
                  >
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      className="object-cover"
                      sizes="80px"
                    />
                  </Link>

                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <Link
                          href={`/products/${item.slug}`}
                          onClick={closeCart}
                          className="text-xs tracking-[0.12em] uppercase text-bone hover:text-antique-silver transition-colors leading-relaxed"
                        >
                          {item.name}
                        </Link>
                        <button
                          type="button"
                          onClick={() =>
                            removeItem(item.productId, item.size, item.color)
                          }
                          className="text-antique-silver hover:text-bone transition-colors p-0.5 cursor-pointer"
                          aria-label={`Remove ${item.name}`}
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <p className="text-[11px] tracking-[0.15em] uppercase text-antique-silver mt-1">
                        SIZE: {item.size} / {item.color}
                      </p>
                    </div>

                    <div className="flex items-center justify-between mt-4">
                      <div className="flex items-center border border-graphite">
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(
                              item.productId,
                              item.size,
                              item.color,
                              item.quantity - 1
                            )
                          }
                          className="p-1.5 text-antique-silver hover:text-bone transition-colors cursor-pointer"
                          aria-label="Decrease quantity"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="px-3 text-xs text-bone font-mono">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(
                              item.productId,
                              item.size,
                              item.color,
                              item.quantity + 1
                            )
                          }
                          className="p-1.5 text-antique-silver hover:text-bone transition-colors cursor-pointer"
                          aria-label="Increase quantity"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>

                      <span className="text-xs tracking-[0.12em] text-bone font-mono">
                        {formatPrice(item.price * item.quantity)}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="p-6 border-t border-graphite bg-charcoal/50">
            <div className="flex items-center justify-between mb-2">
              <span className="text-[11px] tracking-[0.22em] uppercase text-antique-silver">
                SUBTOTAL
              </span>
              <span className="text-sm tracking-[0.15em] text-bone font-mono">
                {formatPrice(subtotal)}
              </span>
            </div>
            <p className="text-[11px] text-antique-silver mb-5">
              Shipping &amp; taxes calculated at checkout.
            </p>
            <div className="flex flex-col gap-3">
              <Link
                href="/cart"
                onClick={closeCart}
                className="w-full py-3.5 bg-bone text-obsidian text-[11px] tracking-[0.24em] uppercase font-medium hover:bg-muted-silver transition-colors flex items-center justify-center gap-2"
              >
                <span>PROCEED TO BAG</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

