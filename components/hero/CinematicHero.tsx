"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import gsap from "gsap";
import { ArrowRight } from "lucide-react";

interface CinematicHeroProps {
  videoSrc?: string;
  posterSrc?: string;
}

export function CinematicHero({
  videoSrc,
  posterSrc = "/images/hero-campaign.png",
}: CinematicHeroProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion || !containerRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from(".hero-reveal", {
        y: 28,
        opacity: 0,
        duration: 1.1,
        stagger: 0.14,
        ease: "power3.out",
        clearProps: "transform",
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative w-full h-[100dvh] min-h-[580px] max-h-[1100px] bg-obsidian overflow-hidden flex items-end"
    >
      {/* Background Media: Video with Poster & Image Fallback */}
      <div className="absolute inset-0">
        {videoSrc ? (
          <video
            autoPlay
            muted
            loop
            playsInline
            poster={posterSrc}
            className="w-full h-full object-cover object-center scale-[1.02]"
          >
            <source src={videoSrc} type="video/mp4" />
          </video>
        ) : (
          <Image
            src={posterSrc}
            alt="KHIZ Dark Luxury Streetwear Campaign"
            fill
            priority
            className="object-cover object-center"
            sizes="100vw"
          />
        )}

        {/* Cinematic vignette & contrast overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/45 to-obsidian/30" />
        <div className="absolute inset-0 bg-gradient-to-r from-obsidian/70 via-transparent to-transparent" />
      </div>

      {/* Editorial Overlay Content */}
      <div className="relative z-10 w-full max-w-[1600px] mx-auto px-6 sm:px-10 lg:px-12 pb-16 sm:pb-24 lg:pb-28">
        <div className="max-w-3xl">
          <p className="hero-reveal text-[10px] sm:text-[11px] tracking-[0.34em] uppercase text-antique-silver mb-4">
            AUTUMN / WINTER CAMPAIGN
          </p>

          <h1 className="hero-reveal font-display font-extrabold text-5xl sm:text-7xl lg:text-[7rem] tracking-[0.12em] sm:tracking-[0.18em] text-bone leading-[0.95] mb-6">
            KHIZ
          </h1>

          <p className="hero-reveal font-serif italic text-xl sm:text-2xl lg:text-3xl text-muted-silver tracking-[0.04em] mb-10">
            BUILT DIFFERENT. WORN DIFFERENTLY.
          </p>

          <div className="hero-reveal">
            <Link
              href="/shop"
              className="inline-flex items-center gap-4 px-8 py-4 bg-bone text-obsidian text-[11px] tracking-[0.26em] uppercase font-medium hover:bg-muted-silver transition-colors duration-300"
            >
              <span>EXPLORE THE COLLECTION</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

