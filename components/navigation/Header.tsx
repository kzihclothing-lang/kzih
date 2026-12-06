"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Search, User, ShoppingBag, Menu, X, ChevronDown } from "lucide-react";
import { leftNavItems } from "@/data/navigation";
import { useCart } from "@/lib/cart";
import { cn } from "@/lib/utils";

export function Header() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const { itemCount, openCart } = useCart();

  const [scrolled, setScrolled] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setActiveDropdown(null);
  }, [pathname]);

  const solidBg = !isHome || scrolled || activeDropdown !== null || mobileOpen;

  return (
    <header
      className={cn(
        "fixed left-0 right-0 z-40 transition-all duration-500",
        isHome && !scrolled ? "top-[33px]" : "top-0",
        solidBg
          ? "bg-obsidian/95 backdrop-blur-md border-b border-graphite/80"
          : "bg-transparent border-b border-transparent"
      )}
      onMouseLeave={() => setActiveDropdown(null)}
    >
      <div className="max-w-[1600px] mx-auto px-4 sm:px-8 lg:px-12 h-16 lg:h-20 flex items-center justify-between">
        {/* Left Navigation (Desktop) */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-8"
        >
          {leftNavItems.map((item) => (
            <div
              key={item.label}
              className="relative"
              onMouseEnter={() =>
                setActiveDropdown(item.children ? item.label : null)
              }
            >
              <Link
                href={item.href}
                className="text-[11px] tracking-[0.22em] uppercase text-muted-silver hover:text-bone transition-colors duration-300 py-2 inline-flex items-center gap-1"
              >
                {item.label}
              </Link>
            </div>
          ))}
        </nav>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen(!mobileOpen)}
          className="lg:hidden p-2 -ml-2 text-bone hover:text-antique-silver transition-colors"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>

        {/* Center Wordmark */}
        <Link
          href="/"
          aria-label="KHIZ Home"
          className="absolute left-1/2 -translate-x-1/2 group"
        >
          <span className="font-display font-extrabold text-lg sm:text-2xl tracking-[0.24em] sm:tracking-[0.34em] text-bone group-hover:text-antique-silver transition-colors duration-300 select-none">
            KHIZ
          </span>
        </Link>

        {/* Right Utility Actions */}
        <div className="flex items-center gap-5 sm:gap-7">
          <Link
            href="/search"
            className="text-[11px] tracking-[0.22em] uppercase text-muted-silver hover:text-bone transition-colors duration-300 inline-flex items-center gap-2"
            aria-label="Search"
          >
            <Search className="w-4 h-4 stroke-[1.5]" />
            <span className="hidden md:inline">SEARCH</span>
          </Link>

          <Link
            href="/account"
            className="text-[11px] tracking-[0.22em] uppercase text-muted-silver hover:text-bone transition-colors duration-300 hidden sm:inline-flex items-center gap-2"
            aria-label="Account"
          >
            <User className="w-4 h-4 stroke-[1.5]" />
            <span className="hidden md:inline">ACCOUNT</span>
          </Link>

          <button
            type="button"
            onClick={openCart}
            className="text-[11px] tracking-[0.22em] uppercase text-bone hover:text-antique-silver transition-colors duration-300 inline-flex items-center gap-2 cursor-pointer"
            aria-label={`Shopping bag with ${itemCount} items`}
          >
            <ShoppingBag className="w-4 h-4 stroke-[1.5]" />
            <span className="hidden md:inline">BAG</span>
            <span className="text-[10px] font-mono text-antique-silver">
              ({itemCount})
            </span>
          </button>
        </div>
      </div>

      {/* Minimal Desktop Dropdown */}
      {activeDropdown && (
        <div className="hidden lg:block border-t border-graphite/60 bg-obsidian/98 backdrop-blur-md">
          <div className="max-w-[1600px] mx-auto px-12 py-8">
            <div className="flex flex-wrap gap-x-12 gap-y-4">
              {leftNavItems
                .find((i) => i.label === activeDropdown)
                ?.children?.map((sub) => (
                  <Link
                    key={sub.href}
                    href={sub.href}
                    onClick={() => setActiveDropdown(null)}
                    className="text-xs tracking-[0.18em] uppercase text-antique-silver hover:text-bone transition-colors duration-200"
                  >
                    {sub.label}
                  </Link>
                ))}
            </div>
          </div>
        </div>
      )}

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden fixed inset-x-0 top-[64px] bottom-0 bg-obsidian z-50 overflow-y-auto border-t border-graphite">
          <div className="px-6 py-8 flex flex-col gap-6">
            {leftNavItems.map((item) => (
              <div key={item.label} className="border-b border-graphite/60 pb-4">
                {item.children ? (
                  <>
                    <button
                      type="button"
                      onClick={() =>
                        setMobileExpanded(
                          mobileExpanded === item.label ? null : item.label
                        )
                      }
                      className="w-full flex items-center justify-between text-sm tracking-[0.24em] uppercase text-bone py-2"
                    >
                      <span>{item.label}</span>
                      <ChevronDown
                        className={cn(
                          "w-4 h-4 transition-transform duration-300",
                          mobileExpanded === item.label && "rotate-180"
                        )}
                      />
                    </button>
                    {mobileExpanded === item.label && (
                      <div className="mt-3 pl-4 flex flex-col gap-3">
                        {item.children.map((sub) => (
                          <Link
                            key={sub.href}
                            href={sub.href}
                            className="text-xs tracking-[0.18em] uppercase text-antique-silver hover:text-bone py-1"
                          >
                            {sub.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </>
                ) : (
                  <Link
                    href={item.href}
                    className="block text-sm tracking-[0.24em] uppercase text-bone py-2"
                  >
                    {item.label}
                  </Link>
                )}
              </div>
            ))}

            <div className="pt-4 flex flex-col gap-4">
              <Link
                href="/about"
                className="text-xs tracking-[0.22em] uppercase text-muted-silver hover:text-bone"
              >
                About KHIZ
              </Link>
              <Link
                href="/account"
                className="text-xs tracking-[0.22em] uppercase text-muted-silver hover:text-bone"
              >
                Account
              </Link>
              <Link
                href="/contact"
                className="text-xs tracking-[0.22em] uppercase text-muted-silver hover:text-bone"
              >
                Contact
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

