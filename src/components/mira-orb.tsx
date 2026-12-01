"use client";

import { useEffect, useRef } from "react";

const BLOBS = [
  { color: "rgba(71, 144, 161, 0.95)", orbit: 0.02, radius: 0.46, speed: 0.12, phase: 0.2 },
  { color: "rgba(82, 169, 187, 0.85)", orbit: 0.2, radius: 0.34, speed: 0.18, phase: 1.1 },
  { color: "rgba(96, 194, 217, 0.8)", orbit: 0.28, radius: 0.3, speed: 0.15, phase: 2.2 },
  { color: "rgba(107, 210, 236, 0.72)", orbit: 0.16, radius: 0.26, speed: 0.22, phase: 3.4 },
  { color: "rgba(114, 219, 243, 0.7)", orbit: 0.32, radius: 0.22, speed: 0.17, phase: 4.3 },
  { color: "rgba(60, 179, 113, 0.5)", orbit: 0.24, radius: 0.16, speed: 0.11, phase: 5.1 },
  { color: "rgba(255, 99, 71, 0.42)", orbit: 0.36, radius: 0.1, speed: 0.28, phase: 0.6 },
];

export function MiraOrb({ className }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const context = canvas.getContext("2d");
    if (!context) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const box = canvas.parentElement;
    const field = box?.parentElement ?? box;
    let frame = 0;
    let running = true;
    let visible = true;
    const pointer = { x: 0.5, y: 0.5, tx: 0.5, ty: 0.5 };

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      const width = parent.clientWidth;
      const height = parent.clientHeight;
      canvas.width = Math.max(1, Math.floor(width * ratio));
      canvas.height = Math.max(1, Math.floor(height * ratio));
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
    };

    const draw = (time: number) => {
      if (!running) return;
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;
      context.clearRect(0, 0, width, height);
      if (!visible) return;

      const seconds = reduce ? 0 : time / 1000;
      if (!reduce) {
        pointer.x += (pointer.tx - pointer.x) * 0.06;
        pointer.y += (pointer.ty - pointer.y) * 0.06;
      }
      const breathe = reduce ? 1 : 0.94 + Math.sin(seconds * 0.85) * 0.06;
      const centerX = width * pointer.x;
      const centerY = height * pointer.y;
      const base = Math.min(width, height);

      const halo = context.createRadialGradient(centerX, centerY, base * 0.02, centerX, centerY, base * 0.72);
      halo.addColorStop(0, "rgba(114, 219, 243, 0.45)");
      halo.addColorStop(0.45, "rgba(82, 169, 187, 0.18)");
      halo.addColorStop(1, "rgba(14, 17, 21, 0)");
      context.fillStyle = halo;
      context.fillRect(0, 0, width, height);

      context.globalCompositeOperation = "lighter";
      BLOBS.forEach((blob, index) => {
        const angle = index * 0.9 + (reduce ? blob.phase : seconds * blob.speed + blob.phase);
        const offsetX = Math.cos(angle) * base * blob.orbit * breathe;
        const offsetY = Math.sin(angle * 1.15) * base * blob.orbit * 0.78 * breathe;
        const radius =
          base * blob.radius * (reduce ? 1 : 0.9 + Math.sin(seconds * 1.25 + blob.phase) * 0.1) * breathe;
        const gradient = context.createRadialGradient(
          centerX + offsetX,
          centerY + offsetY,
          radius * 0.08,
          centerX + offsetX,
          centerY + offsetY,
          radius,
        );
        gradient.addColorStop(0, blob.color);
        gradient.addColorStop(1, "rgba(14, 17, 21, 0)");
        context.fillStyle = gradient;
        context.beginPath();
        context.arc(centerX + offsetX, centerY + offsetY, radius, 0, Math.PI * 2);
        context.fill();
      });
      context.globalCompositeOperation = "source-over";
      const coreRadius = base * 0.2 * breathe;
      const core = context.createRadialGradient(centerX, centerY, 0, centerX, centerY, coreRadius);
      core.addColorStop(0, "rgba(232, 252, 255, 0.95)");
      core.addColorStop(0.28, "rgba(114, 219, 243, 0.7)");
      core.addColorStop(1, "rgba(114, 219, 243, 0)");
      context.fillStyle = core;
      context.beginPath();
      context.arc(centerX, centerY, coreRadius, 0, Math.PI * 2);
      context.fill();

      if (!reduce && visible) frame = requestAnimationFrame(draw);
    };

    const onPointer = (event: PointerEvent) => {
      const rect = (box ?? canvas).getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      pointer.tx = Math.min(0.84, Math.max(0.16, (event.clientX - rect.left) / rect.width));
      pointer.ty = Math.min(0.84, Math.max(0.16, (event.clientY - rect.top) / rect.height));
    };

    const onLeave = () => {
      pointer.tx = 0.5;
      pointer.ty = 0.5;
    };

    const onVisibility = () => {
      const hidden = document.hidden || !visible;
      if (hidden) {
        cancelAnimationFrame(frame);
        return;
      }
      if (!reduce) frame = requestAnimationFrame(draw);
    };

    resize();
    frame = requestAnimationFrame(draw);
    window.addEventListener("resize", resize);
    field?.addEventListener("pointermove", onPointer);
    field?.addEventListener("pointerleave", onLeave);
    document.addEventListener("visibilitychange", onVisibility);

    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        onVisibility();
        if (visible && !reduce) frame = requestAnimationFrame(draw);
      },
      { threshold: 0.05 },
    );
    if (field) observer.observe(field);

    return () => {
      running = false;
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      field?.removeEventListener("pointermove", onPointer);
      field?.removeEventListener("pointerleave", onLeave);
      document.removeEventListener("visibilitychange", onVisibility);
      observer.disconnect();
    };
  }, []);

  return <canvas ref={canvasRef} className={className} aria-hidden="true" />;
}
