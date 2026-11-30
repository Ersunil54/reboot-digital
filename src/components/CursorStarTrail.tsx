"use client";

import { useEffect } from "react";

type StarParticle = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  size: number;
  rotation: number;
  spin: number;
};

export default function CursorStarTrail() {
  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

    if (reducedMotion || !finePointer) return;

    const canvas = document.createElement("canvas");
    canvas.className = "cursor-star-canvas";
    canvas.setAttribute("aria-hidden", "true");

    const context = canvas.getContext("2d");
    if (!context) return;

    document.body.appendChild(canvas);

    let width = window.innerWidth;
    let height = window.innerHeight;
    let frame = 0;
    let lastX = 0;
    let lastY = 0;
    let hasPointer = false;
    const particles: StarParticle[] = [];

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * ratio);
      canvas.height = Math.floor(height * ratio);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
    };

    const addParticle = (x: number, y: number) => {
      particles.push({
        x: x + (Math.random() - 0.5) * 8,
        y: y + (Math.random() - 0.5) * 8,
        vx: (Math.random() - 0.5) * 0.8,
        vy: (Math.random() - 0.5) * 0.8 - 0.25,
        life: 0,
        maxLife: 35 + Math.random() * 20,
        size: 2.5 + Math.random() * 4,
        rotation: Math.random() * Math.PI,
        spin: (Math.random() - 0.5) * 0.08,
      });

      if (particles.length > 90) particles.splice(0, particles.length - 90);
    };

    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;

      const x = event.clientX;
      const y = event.clientY;

      if (!hasPointer) {
        lastX = x;
        lastY = y;
        hasPointer = true;
        addParticle(x, y);
        return;
      }

      const distance = Math.hypot(x - lastX, y - lastY);
      const count = Math.min(5, Math.floor(distance / 9));

      for (let i = 0; i < count; i++) {
        const t = (i + 1) / (count + 1);
        addParticle(lastX + (x - lastX) * t, lastY + (y - lastY) * t);
      }

      lastX = x;
      lastY = y;
    };

    const drawStar = (particle: StarParticle, alpha: number) => {
      if (!context) return;

      context.save();
      context.translate(particle.x, particle.y);
      context.rotate(particle.rotation);
      context.globalAlpha = alpha;
      context.shadowBlur = 12;
      context.shadowColor = "#ff8054";
      context.fillStyle = "#ffd0bd";

      const spikes = 4;
      const outer = particle.size;
      const inner = particle.size * 0.28;

      context.beginPath();

      for (let i = 0; i < spikes * 2; i++) {
        const radius = i % 2 === 0 ? outer : inner;
        const angle = (Math.PI * i) / spikes - Math.PI / 2;
        const x = Math.cos(angle) * radius;
        const y = Math.sin(angle) * radius;

        if (i === 0) context.moveTo(x, y);
        else context.lineTo(x, y);
      }

      context.closePath();
      context.fill();
      context.restore();
    };

    const animate = () => {
      if (!context) return;

      context.clearRect(0, 0, width, height);

      for (let i = particles.length - 1; i >= 0; i--) {
        const particle = particles[i];
        particle.life += 1;
        particle.x += particle.vx;
        particle.y += particle.vy;
        particle.vy += 0.008;
        particle.rotation += particle.spin;

        const progress = particle.life / particle.maxLife;
        const alpha = Math.max(0, 1 - progress);

        drawStar(particle, alpha);

        if (particle.life >= particle.maxLife) particles.splice(i, 1);
      }

      frame = window.requestAnimationFrame(animate);
    };

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    frame = window.requestAnimationFrame(animate);

    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
      canvas.remove();
    };
  }, []);

  return null;
}
