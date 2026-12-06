"use client";

import React, { useState } from "react";
import { ArrowRight } from "lucide-react";
import { LiveContourBackground } from "@/components/animations/LiveContourBackground";

export function NewsletterSection() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "error" | "success">("idle");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setStatus("error");
      return;
    }
    setStatus("success");
    setEmail("");
  };

  return (
    <section className="relative overflow-hidden py-24 lg:py-32 bg-charcoal/50 border-t border-graphite/60">
      <LiveContourBackground variant="rings" />
      <div className="relative z-10 max-w-[900px] mx-auto px-6 sm:px-10 text-center">
        <p className="text-[10px] tracking-[0.32em] uppercase text-antique-silver mb-4">
          PRIVATE DISPATCH
        </p>
        <h2 className="font-display font-bold text-3xl sm:text-5xl tracking-[0.08em] uppercase text-bone mb-5">
          ENTER THE KHIZ WORLD.
        </h2>
        <p className="text-sm sm:text-base text-muted-silver max-w-lg mx-auto mb-10 leading-relaxed">
          Be the first to know about upcoming collections, exclusive releases
          and new drops.
        </p>

        <form
          onSubmit={handleSubmit}
          noValidate
          className="max-w-md mx-auto flex flex-col gap-3"
        >
          <div className="flex border border-graphite bg-obsidian focus-within:border-bone transition-colors">
            <input
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (status !== "idle") setStatus("idle");
              }}
              placeholder="ENTER YOUR EMAIL"
              aria-label="Email address"
              className="flex-1 bg-transparent px-5 py-4 text-xs tracking-[0.18em] text-bone placeholder:text-antique-silver/50 focus:outline-none"
            />
            <button
              type="submit"
              className="px-6 py-4 bg-bone text-obsidian text-[11px] tracking-[0.24em] uppercase font-medium hover:bg-muted-silver transition-colors inline-flex items-center gap-2 cursor-pointer"
            >
              <span className="hidden sm:inline">JOIN</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
          {status === "error" && (
            <p className="text-xs text-red-400">
              Please enter a valid email address.
            </p>
          )}
          {status === "success" && (
            <p className="text-xs text-bone tracking-[0.1em]">
              Thank you. You are registered for KHIZ dispatches.
            </p>
          )}
        </form>
      </div>
    </section>
  );
}

