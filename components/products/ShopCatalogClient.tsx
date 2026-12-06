"use client";

import React, { useMemo, useState } from "react";
import { SlidersHorizontal, X } from "lucide-react";
import { Product, ProductCategory, ProductSize } from "@/types/product";
import { ProductCard } from "@/components/products/ProductCard";

interface ShopCatalogClientProps {
  initialProducts: Product[];
  initialCategory?: string;
  initialSort?: string;
  hideCategoryFilter?: boolean;
}

const CATEGORIES: { value: ProductCategory | "all"; label: string }[] = [
  { value: "all", label: "All Categories" },
  { value: "oversized-t-shirts", label: "Oversized T-Shirts" },
  { value: "graphic-t-shirts", label: "Graphic T-Shirts" },
  { value: "hoodies", label: "Hoodies" },
  { value: "sweatshirts", label: "Sweatshirts" },
  { value: "cargo-pants", label: "Cargo Pants" },
  { value: "denim-jeans", label: "Denim / Jeans" },
  { value: "jackets", label: "Jackets" },
  { value: "accessories", label: "Accessories" },
];

const SIZES: ProductSize[] = ["XS", "S", "M", "L", "XL", "XXL", "OS"];

export function ShopCatalogClient({
  initialProducts,
  initialCategory = "all",
  initialSort = "featured",
  hideCategoryFilter = false,
}: ShopCatalogClientProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>(initialCategory);
  const [selectedSize, setSelectedSize] = useState<ProductSize | "all">("all");
  const [selectedColor, setSelectedColor] = useState<string>("all");
  const [sortBy, setSortBy] = useState<string>(initialSort);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const availableColors = useMemo(() => {
    const map = new Map<string, string>();
    initialProducts.forEach((p) =>
      p.colors.forEach((c) => map.set(c.name, c.hex))
    );
    return Array.from(map.entries()).map(([name, hex]) => ({ name, hex }));
  }, [initialProducts]);

  const filteredProducts = useMemo(() => {
    let list = [...initialProducts];

    if (selectedCategory !== "all") {
      list = list.filter((p) => p.category === selectedCategory);
    }

    if (selectedSize !== "all") {
      list = list.filter((p) => p.sizes.includes(selectedSize));
    }

    if (selectedColor !== "all") {
      list = list.filter((p) =>
        p.colors.some((c) => c.name === selectedColor)
      );
    }

    switch (sortBy) {
      case "newest":
        list.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
        break;
      case "price-asc":
        list.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        list.sort((a, b) => b.price - a.price);
        break;
      default:
        list.sort((a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)));
    }

    return list;
  }, [initialProducts, selectedCategory, selectedSize, selectedColor, sortBy]);

  const clearFilters = () => {
    setSelectedCategory("all");
    setSelectedSize("all");
    setSelectedColor("all");
  };

  const hasActiveFilters =
    selectedCategory !== "all" ||
    selectedSize !== "all" ||
    selectedColor !== "all";

  return (
    <div className="max-w-[1600px] mx-auto px-6 sm:px-10 lg:px-12 py-12 lg:py-16">
      {/* Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-8 border-b border-graphite">
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={() => setMobileFiltersOpen(true)}
            className="lg:hidden inline-flex items-center gap-2 px-4 py-2.5 border border-graphite text-xs tracking-[0.2em] uppercase text-bone"
          >
            <SlidersHorizontal className="w-3.5 h-3.5" />
            <span>FILTERS</span>
          </button>
          <span className="text-[11px] tracking-[0.22em] uppercase text-antique-silver">
            {filteredProducts.length}{" "}
            {filteredProducts.length === 1 ? "PIECE" : "PIECES"}
          </span>
          {hasActiveFilters && (
            <button
              type="button"
              onClick={clearFilters}
              className="text-[10px] tracking-[0.2em] uppercase text-muted-silver hover:text-bone underline cursor-pointer"
            >
              CLEAR ALL
            </button>
          )}
        </div>

        {/* Sort */}
        <div className="flex items-center gap-3">
          <label
            htmlFor="sort-select"
            className="text-[10px] tracking-[0.22em] uppercase text-antique-silver"
          >
            SORT
          </label>
          <select
            id="sort-select"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="bg-obsidian border border-graphite px-3 py-2 text-xs tracking-[0.15em] uppercase text-bone focus:outline-none focus:border-bone cursor-pointer"
          >
            <option value="featured">Featured</option>
            <option value="newest">Newest</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pt-10">
        {/* Desktop Sidebar Filters */}
        <aside className="hidden lg:block lg:col-span-3 xl:col-span-2 space-y-10">
          {!hideCategoryFilter && (
            <div>
              <h3 className="text-[10px] tracking-[0.28em] uppercase text-antique-silver mb-4">
                CATEGORY
              </h3>
              <ul className="space-y-2.5">
                {CATEGORIES.map((cat) => (
                  <li key={cat.value}>
                    <button
                      type="button"
                      onClick={() => setSelectedCategory(cat.value)}
                      className={`text-xs tracking-[0.14em] uppercase transition-colors cursor-pointer text-left ${
                        selectedCategory === cat.value
                          ? "text-bone font-medium"
                          : "text-antique-silver hover:text-bone"
                      }`}
                    >
                      {cat.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div>
            <h3 className="text-[10px] tracking-[0.28em] uppercase text-antique-silver mb-4">
              SIZE
            </h3>
            <div className="flex flex-wrap gap-2">
              {SIZES.map((size) => (
                <button
                  key={size}
                  type="button"
                  onClick={() =>
                    setSelectedSize(selectedSize === size ? "all" : size)
                  }
                  className={`px-3 py-1.5 text-[11px] tracking-[0.15em] uppercase border transition-colors cursor-pointer ${
                    selectedSize === size
                      ? "bg-bone text-obsidian border-bone"
                      : "border-graphite text-muted-silver hover:border-antique-silver"
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-[10px] tracking-[0.28em] uppercase text-antique-silver mb-4">
              COLOR
            </h3>
            <div className="flex flex-col gap-2.5">
              {availableColors.map((c) => (
                <button
                  key={c.name}
                  type="button"
                  onClick={() =>
                    setSelectedColor(selectedColor === c.name ? "all" : c.name)
                  }
                  className={`flex items-center gap-3 text-xs tracking-[0.12em] uppercase transition-colors cursor-pointer ${
                    selectedColor === c.name
                      ? "text-bone"
                      : "text-antique-silver hover:text-bone"
                  }`}
                >
                  <span
                    className="w-3 h-3 border border-graphite"
                    style={{ backgroundColor: c.hex }}
                  />
                  <span>{c.name}</span>
                </button>
              ))}
            </div>
          </div>
        </aside>

        {/* Product Grid */}
        <div className="lg:col-span-9 xl:col-span-10">
          {filteredProducts.length === 0 ? (
            <div className="py-24 text-center border border-graphite/50">
              <p className="font-serif italic text-2xl text-bone mb-3">
                No pieces match your selection.
              </p>
              <button
                type="button"
                onClick={clearFilters}
                className="mt-4 px-6 py-3 bg-bone text-obsidian text-[11px] tracking-[0.24em] uppercase cursor-pointer"
              >
                RESET FILTERS
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-x-5 gap-y-12 sm:gap-x-8">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Mobile Filter Drawer */}
      {mobileFiltersOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-black/75"
            onClick={() => setMobileFiltersOpen(false)}
          />
          <div className="relative w-full max-w-xs bg-obsidian border-r border-graphite h-full p-6 overflow-y-auto z-10">
            <div className="flex items-center justify-between pb-4 border-b border-graphite mb-6">
              <span className="text-xs tracking-[0.26em] uppercase text-bone">
                FILTERS
              </span>
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                aria-label="Close filters"
                className="text-antique-silver hover:text-bone"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {!hideCategoryFilter && (
              <div className="mb-8">
                <h3 className="text-[10px] tracking-[0.26em] uppercase text-antique-silver mb-3">
                  CATEGORY
                </h3>
                <div className="flex flex-col gap-2">
                  {CATEGORIES.map((cat) => (
                    <button
                      key={cat.value}
                      type="button"
                      onClick={() => setSelectedCategory(cat.value)}
                      className={`text-left text-xs tracking-[0.14em] uppercase py-1 ${
                        selectedCategory === cat.value
                          ? "text-bone font-medium"
                          : "text-antique-silver"
                      }`}
                    >
                      {cat.label}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="mb-8">
              <h3 className="text-[10px] tracking-[0.26em] uppercase text-antique-silver mb-3">
                SIZE
              </h3>
              <div className="flex flex-wrap gap-2">
                {SIZES.map((size) => (
                  <button
                    key={size}
                    type="button"
                    onClick={() =>
                      setSelectedSize(selectedSize === size ? "all" : size)
                    }
                    className={`px-3 py-1.5 text-[11px] uppercase border ${
                      selectedSize === size
                        ? "bg-bone text-obsidian border-bone"
                        : "border-graphite text-muted-silver"
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={() => setMobileFiltersOpen(false)}
              className="w-full py-3.5 bg-bone text-obsidian text-[11px] tracking-[0.24em] uppercase font-medium"
            >
              APPLY ({filteredProducts.length})
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

