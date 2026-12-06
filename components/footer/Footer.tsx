"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { footerLinks } from "@/data/navigation";

export function Footer() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "error" | "success">("idle");

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setStatus("error");
      return;
    }
    setStatus("success");
    setEmail("");
  };

  return (
    <footer className="bg-obsidian border-t border-graphite text-bone">
      <div className="max-w-[1600px] mx-auto px-6 sm:px-10 lg:px-12 py-16 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-4 flex flex-col justify-between">
            <div>
              <Link
                href="/"
                className="font-display font-extrabold text-2xl sm:text-3xl tracking-[0.34em] text-bone inline-block mb-5"
              >
                KIZH
              </Link>
              <p className="text-xs tracking-[0.22em] uppercase text-antique-silver mb-6">
                BUILT DIFFERENT. WORN DIFFERENTLY.
              </p>
              <p className="text-sm text-antique-silver/85 max-w-sm leading-relaxed">
                An independent luxury streetwear label built around gothic
                aesthetics, oversized silhouettes, and unconventional identity.
              </p>
            </div>

            <div className="mt-8 flex items-center gap-6">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[11px] tracking-[0.22em] uppercase text-muted-silver hover:text-bone transition-colors"
              >
                INSTAGRAM
              </a>
              <a
                href="https://tiktok.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[11px] tracking-[0.22em] uppercase text-muted-silver hover:text-bone transition-colors"
              >
                TIKTOK
              </a>
              <a
                href="https://x.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[11px] tracking-[0.22em] uppercase text-muted-silver hover:text-bone transition-colors"
              >
                X
              </a>
            </div>
          </div>

          {/* Links Columns */}
          <div className="lg:col-span-5 grid grid-cols-2 sm:grid-cols-3 gap-8">
            <div>
              <h3 className="text-[10px] tracking-[0.28em] uppercase text-antique-silver mb-5">
                SHOP
              </h3>
              <ul className="flex flex-col gap-3">
                {footerLinks.shop.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-xs tracking-[0.12em] text-muted-silver hover:text-bone transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-[10px] tracking-[0.28em] uppercase text-antique-silver mb-5">
                COLLECTIONS
              </h3>
              <ul className="flex flex-col gap-3">
                {footerLinks.collections.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-xs tracking-[0.12em] text-muted-silver hover:text-bone transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <h3 className="text-[10px] tracking-[0.28em] uppercase text-antique-silver mb-5">
                HOUSE
              </h3>
              <ul className="flex flex-col gap-3">
                {footerLinks.house.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-xs tracking-[0.12em] text-muted-silver hover:text-bone transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Newsletter Column */}
          <div className="lg:col-span-3">
            <h3 className="text-[10px] tracking-[0.28em] uppercase text-antique-silver mb-4">
              ENTER THE KIZH WORLD
            </h3>
            <p className="text-xs text-antique-silver/85 leading-relaxed mb-5">
              Receive early access to seasonal drops, private releases, and
              editorial dispatches.
            </p>
            <form onSubmit={handleSubscribe} noValidate className="flex flex-col gap-3">
              <div className="flex border-b border-graphite focus-within:border-bone transition-colors pb-2">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (status !== "idle") setStatus("idle");
                  }}
                  placeholder="EMAIL ADDRESS"
                  aria-label="Email address for newsletter"
                  className="bg-transparent text-xs tracking-[0.15em] text-bone placeholder:text-antique-silver/50 focus:outline-none w-full"
                />
                <button
                  type="submit"
                  aria-label="Subscribe"
                  className="text-antique-silver hover:text-bone transition-colors pl-2 cursor-pointer"
                >
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
              {status === "error" && (
                <p className="text-[11px] text-red-400">
                  Please enter a valid email address.
                </p>
              )}
              {status === "success" && (
                <p className="text-[11px] text-bone">
                  You are on the list.
                </p>
              )}
            </form>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 pt-8 border-t border-graphite/60 flex flex-col sm:flex-row items-center justify-between gap-4 text-[10px] tracking-[0.22em] uppercase text-antique-silver">
          <p>&copy; 2026 KIZH. ALL RIGHTS RESERVED.</p>
          <p>A NEW LANGUAGE OF LUXURY STREETWEAR</p>
        </div>
      </div>
    </footer>
  );
}

