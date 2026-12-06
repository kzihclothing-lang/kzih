"use client";

import React, { useEffect, useRef } from "react";

export type ContourVariant = "waves" | "rings" | "vertical" | "diagonal";

interface LiveContourBackgroundProps {
  variant?: ContourVariant;
}

export function LiveContourBackground({
  variant = "waves",
}: LiveContourBackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let animationFrameId = 0;
    let time = 0;

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const width = parent.clientWidth;
      const height = parent.clientHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener("resize", resize);

    const drawWaves = (width: number, height: number) => {
      const lineCount = 14;
      const stepX = 18;
      for (let i = 0; i < lineCount; i++) {
        const progress = i / (lineCount - 1);
        const baseY = height * (0.1 + progress * 0.8);
        const alpha = 0.05 + Math.sin(progress * Math.PI) * 0.09;

        ctx.beginPath();
        ctx.strokeStyle = `rgba(167, 163, 157, ${alpha.toFixed(3)})`;
        ctx.lineWidth = 1;

        for (let x = 0; x <= width + stepX; x += stepX) {
          const nx = x / width;
          const wave1 = Math.sin(nx * 4.2 + time * 0.45 + i * 0.35) * 28;
          const wave2 = Math.cos(nx * 2.1 - time * 0.3 + i * 0.5) * 18;
          const y = baseY + wave1 + wave2;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }
    };

    const drawRings = (width: number, height: number) => {
      const cx = width * 0.5;
      const cy = height * 0.5;
      const maxR = Math.hypot(width, height) * 0.55;
      const ringCount = 12;
      const steps = 90;

      for (let i = 1; i <= ringCount; i++) {
        const baseR = (i / ringCount) * maxR;
        const alpha = 0.04 + (1 - i / ringCount) * 0.08;
        ctx.beginPath();
        ctx.strokeStyle = `rgba(167, 163, 157, ${alpha.toFixed(3)})`;
        ctx.lineWidth = 1;

        for (let s = 0; s <= steps; s++) {
          const angle = (s / steps) * Math.PI * 2;
          const wobble =
            Math.sin(angle * 3 + time * 0.5 + i * 0.4) * 14 +
            Math.cos(angle * 5 - time * 0.35 + i * 0.2) * 8;
          const r = baseR + wobble;
          const x = cx + Math.cos(angle) * r;
          const y = cy + Math.sin(angle) * r * 0.65;
          if (s === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.closePath();
        ctx.stroke();
      }
    };

    const drawVertical = (width: number, height: number) => {
      const lineCount = 16;
      const stepY = 20;
      for (let i = 0; i < lineCount; i++) {
        const progress = i / (lineCount - 1);
        const baseX = width * (0.05 + progress * 0.9);
        const alpha = 0.04 + Math.sin(progress * Math.PI) * 0.07;

        ctx.beginPath();
        ctx.strokeStyle = `rgba(167, 163, 157, ${alpha.toFixed(3)})`;
        ctx.lineWidth = 1;

        for (let y = 0; y <= height + stepY; y += stepY) {
          const ny = y / height;
          const drift =
            Math.sin(ny * 3.5 + time * 0.4 + i * 0.45) * 24 +
            Math.cos(ny * 1.8 - time * 0.25 + i * 0.3) * 14;
          const x = baseX + drift;
          if (y === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }
    };

    const drawDiagonal = (width: number, height: number) => {
      const lineCount = 14;
      const steps = 40;
      const span = width + height;

      for (let i = 0; i < lineCount; i++) {
        const progress = i / (lineCount - 1);
        const offset = progress * span - height * 0.25;
        const alpha = 0.04 + Math.sin(progress * Math.PI) * 0.07;

        ctx.beginPath();
        ctx.strokeStyle = `rgba(167, 163, 157, ${alpha.toFixed(3)})`;
        ctx.lineWidth = 1;

        for (let s = 0; s <= steps; s++) {
          const t = s / steps;
          const x = t * width;
          const wave = Math.sin(t * 4.5 + time * 0.4 + i * 0.5) * 22;
          const y = offset - t * width * 0.55 + wave;
          if (s === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }
    };

    const draw = () => {
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;
      ctx.clearRect(0, 0, width, height);

      if (variant === "rings") drawRings(width, height);
      else if (variant === "vertical") drawVertical(width, height);
      else if (variant === "diagonal") drawDiagonal(width, height);
      else drawWaves(width, height);

      if (!prefersReducedMotion) {
        time += 0.012;
        animationFrameId = requestAnimationFrame(draw);
      }
    };

    draw();

    return () => {
      window.removeEventListener("resize", resize);
      if (animationFrameId) cancelAnimationFrame(animationFrameId);
    };
  }, [variant]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="absolute inset-0 pointer-events-none"
    />
  );
}
