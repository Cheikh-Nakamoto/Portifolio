'use client';

import React, { useEffect, useRef } from 'react';
import type { Ctx } from './scene';

interface Props {
  /** Draws one frame on a `width` x `height` grid of art pixels. */
  draw: (ctx: Ctx, width: number, height: number, seconds: number) => void;
  /** Height in art pixels; without it the canvas fills its parent. */
  rows?: number;
  /** Screen pixels per art pixel, chosen from the parent's size. */
  scale: (width: number, height: number) => number;
  /** Time between two redraws. */
  frameMs?: number;
  className?: string;
}

/** Ten frames a second by default, only while on screen. With reduced motion: one still picture. */
export default function PixelCanvas({ draw, rows, scale, frameMs = 100, className }: Props) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const parent = canvas?.parentElement;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !parent || !ctx) return;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)');
    let timer = 0;
    let visible = false;

    const paint = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      draw(ctx, canvas.width, canvas.height, still.matches ? 6 : performance.now() / 1000);
    };
    const update = () => {
      window.clearInterval(timer);
      if (!visible) return;
      paint();
      if (!still.matches) timer = window.setInterval(paint, frameMs);
    };
    const resize = () => {
      const px = scale(parent.clientWidth, parent.clientHeight);
      canvas.width = Math.ceil(parent.clientWidth / px);
      canvas.height = rows ?? Math.ceil(parent.clientHeight / px);
      canvas.style.width = `${canvas.width * px}px`;
      canvas.style.height = `${canvas.height * px}px`;
      paint();
    };

    const sizes = new ResizeObserver(resize);
    const views = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; update(); });
    sizes.observe(parent);
    views.observe(canvas);
    still.addEventListener('change', update);
    return () => {
      window.clearInterval(timer);
      sizes.disconnect();
      views.disconnect();
      still.removeEventListener('change', update);
    };
  }, [draw, rows, scale, frameMs]);

  return <canvas ref={ref} className={`pixel-canvas ${className ?? ''}`} aria-hidden="true" />;
}
