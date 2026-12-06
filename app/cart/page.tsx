"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Plus, Minus, Trash2, ArrowRight } from "lucide-react";
import { useCart } from "@/lib/cart";
import { formatPrice } from "@/lib/utils";

export default function CartPage() {
  const { items, subtotal, updateQuantity, removeItem } = useCart();

  return (
    <div className="pt-28 lg:pt-36 pb-24 bg-obsidian min-h-screen">
      <div className="max-w-[1400px] mx-auto px-6 sm:px-10 lg:px-12">
        <h1 className="font-display font-extrabold text-3xl sm:text-5xl tracking-[0.06em] uppercase text-bone mb-12">
          SHOPPING BAG
        </h1>

        {items.length === 0 ? (
          <div className="py-24 text-center border border-graphite/60">
            <p className="font-serif italic text-3xl text-bone mb-4">
              Your bag is empty.
            </p>
            <p className="text-xs tracking-[0.18em] uppercase text-antique-silver mb-8">
              Discover the latest KIZH silhouettes.
            </p>
            <Link
              href="/shop"
              className="inline-block px-8 py-4 bg-bone text-obsidian text-[11px] tracking-[0.26em] uppercase font-medium hover:bg-muted-silver transition-colors"
            >
              EXPLORE COLLECTION
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Items */}
            <div className="lg:col-span-8 divide-y divide-graphite border-t border-b border-graphite">
              {items.map((item) => (
                <div
                  key={`${item.productId}-${item.size}-${item.color}`}
                  className="py-6 flex gap-6"
                >
                  <Link
                    href={`/products/${item.slug}`}
                    className="relative w-24 h-32 sm:w-28 sm:h-36 bg-charcoal shrink-0 overflow-hidden"
                  >
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      className="object-cover"
                      sizes="112px"
                    />
                  </Link>

                  <div className="flex-1 flex flex-col justify-between">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <Link
                          href={`/products/${item.slug}`}
                          className="text-sm tracking-[0.12em] uppercase text-bone hover:text-antique-silver transition-colors"
                        >
                          {item.name}
                        </Link>
                        <p className="text-xs tracking-[0.16em] uppercase text-antique-silver mt-1.5">
                          SIZE: {item.size} / {item.color}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          removeItem(item.productId, item.size, item.color)
                        }
                        aria-label={`Remove ${item.name}`}
                        className="text-antique-silver hover:text-bone p-1 cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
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
                          aria-label="Decrease quantity"
                          className="p-2 text-antique-silver hover:text-bone cursor-pointer"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="px-4 text-xs font-mono text-bone">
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
                          aria-label="Increase quantity"
                          className="p-2 text-antique-silver hover:text-bone cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <span className="text-sm font-mono text-bone">
                        {formatPrice(item.price * item.quantity)}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Summary */}
            <div className="lg:col-span-4">
              <div className="p-8 bg-charcoal/50 border border-graphite">
                <h2 className="text-xs tracking-[0.28em] uppercase text-bone mb-6">
                  ORDER SUMMARY
                </h2>
                <div className="space-y-4 text-xs border-b border-graphite pb-6 mb-6">
                  <div className="flex justify-between">
                    <span className="text-antique-silver uppercase tracking-[0.18em]">
                      Subtotal
                    </span>
                    <span className="font-mono text-bone">
                      {formatPrice(subtotal)}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-antique-silver uppercase tracking-[0.18em]">
                      Shipping
                    </span>
                    <span className="text-muted-silver">
                      Calculated at checkout
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    alert(
                      "Checkout integration ready: connect Stripe / Shopify Storefront API in production."
                    )
                  }
                  className="w-full py-4 bg-bone text-obsidian text-[11px] tracking-[0.26em] uppercase font-medium hover:bg-muted-silver transition-colors flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>PROCEED TO CHECKOUT</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <p className="text-[11px] text-antique-silver mt-4 text-center">
                  Payment &amp; inventory provider configurable.
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

