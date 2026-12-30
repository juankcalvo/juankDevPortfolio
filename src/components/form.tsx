"use client";

import { useEffect, useRef } from "react";
import type { Shape } from "@/lib/content";
import { motionOn } from "@/components/motion";

type Point = [number, number, number];
const TAU = Math.PI * 2;
const GOLDEN = Math.PI * (3 - Math.sqrt(5));
const SHADES = 10;

/** Evenly spread points on a unit sphere. */
function sphere(i: number, n: number): Point {
  const y = 1 - (2 * (i + 0.5)) / n;
  const r = Math.sqrt(1 - y * y);
  return [Math.cos(i * GOLDEN) * r, y, Math.sin(i * GOLDEN) * r];
}

const shapes: Record<Shape, (i: number, n: number) => Point> = {
  sphere,
  ring(i, n) {
    const a = (i / n) * TAU;
    const b = i * GOLDEN;
    const r = 0.86 + 0.17 * Math.cos(b);
    return [Math.cos(a) * r, Math.sin(a) * r, 0.17 * Math.sin(b)];
  },
  plates(i, n) {
    const layer = i % 4;
    const r = 0.95 * Math.sqrt((i + 0.5) / n);
    return [Math.cos(i * GOLDEN) * r, -0.6 + layer * 0.4, Math.sin(i * GOLDEN) * r];
  },
  trio(i, n) {
    const which = i % 3;
    const [x, y, z] = sphere(Math.floor(i / 3), Math.ceil(n / 3));
    const a = (which / 3) * TAU + Math.PI / 6;
    return [x * 0.4 + Math.cos(a) * 0.62, y * 0.4 + Math.sin(a) * 0.62, z * 0.4];
  },
  sheet(i, n) {
    const across = Math.round(Math.sqrt(n / 1.35));
    const u = (i % across) / (across - 1) - 0.5;
    const v = Math.floor(i / across) / (n / across) - 0.5;
    return [u * 1.4, v * 1.9, 0.13 * Math.sin(u * 5 + v * 3) + 0.08 * Math.cos(v * 6)];
  },
  arch(i, n) {
    const t = i / n;
    const b = i * GOLDEN;
    const leg = 0.3;
    const [x, y] =
      t < leg ? [-0.6, 0.95 - (t / leg) * 0.95]
      : t > 1 - leg ? [0.6, ((t - 1 + leg) / leg) * 0.95]
      : [-0.6 * Math.cos(((t - leg) / (1 - 2 * leg)) * Math.PI), -0.6 * Math.sin(((t - leg) / (1 - 2 * leg)) * Math.PI)];
    const out = 0.13 * Math.cos(b);
    const length = t < leg || t > 1 - leg ? 0.6 : Math.hypot(x, y);
    return [x + (x / length) * out, y + (t < leg || t > 1 - leg ? 0 : (y / length) * out) - 0.15, 0.3 * Math.sin(b)];
  },
  strands(i, n) {
    const lane = i % 7;
    const t = Math.floor(i / 7) / (n / 7);
    const spread = Math.sin(t * Math.PI) ** 0.8;
    const a = (lane / 7) * TAU + t * 2.4;
    return [Math.cos(a) * 0.62 * spread, (t - 0.5) * 2.1, Math.sin(a) * 0.62 * spread];
  },
};

const ease = (x: number) => x * x * (3 - 2 * x);

/** One form that turns into the next as the page scrolls past each [data-shape] section. */
export function Form() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;

    const count = window.innerWidth < 800 ? 2800 : 6000;
    const sections = [...document.querySelectorAll<HTMLElement>("[data-shape]")];
    const clouds = sections.map(({ dataset }) => Array.from({ length: count }, (_, i) => shapes[dataset.shape as Shape](i, count)));
    const buckets: number[][] = Array.from({ length: SHADES }, () => []);
    let width = 0, height = 0, frame = 0, clock = 2.2, last = 0, lean = 0, leanTo = 0, visible = true;

    function draw() {
      if (!context) return;
      const middle = window.innerHeight * 0.55;
      let from = 0;
      let mix = 0;
      sections.forEach((section, i) => {
        const { top, height: tall } = section.getBoundingClientRect();
        if (top > middle) return;
        from = i;
        // Hold each form for the first 60% of its section, then change.
        mix = Math.min(1, Math.max(0, ((middle - top) / tall - 0.6) / 0.4));
      });
      const a = clouds[from];
      const b = clouds[Math.min(from + 1, clouds.length - 1)];
      const k = motionOn() ? ease(mix) : Math.round(mix);

      const turn = Math.sin(clock * 0.16) * 0.55 + lean;
      const [cy, sy, cx, sx] = [Math.cos(turn), Math.sin(turn), Math.cos(0.3), Math.sin(0.3)];
      const size = Math.min(width, height) * 0.36;
      for (const bucket of buckets) bucket.length = 0;
      for (let i = 0; i < count; i++) {
        const p = a[i];
        const q = b[i];
        const x0 = p[0] + (q[0] - p[0]) * k;
        const y0 = p[1] + (q[1] - p[1]) * k;
        const z0 = p[2] + (q[2] - p[2]) * k;
        const breathe = 1 + 0.035 * Math.sin(x0 * 3 + clock * 0.7) * Math.cos(y0 * 3 - clock * 0.5);
        const x = (x0 * cy - z0 * sy) * breathe;
        const z1 = x0 * sy + z0 * cy;
        const y = (y0 * cx - z1 * sx) * breathe;
        const z = y0 * sx + z1 * cx;
        const near = 3.6 / (3.6 - z);
        const shade = Math.min(SHADES - 1, Math.max(0, Math.floor(((z + 1.1) / 2.2) * SHADES)));
        buckets[shade].push(width / 2 + x * size * near, height / 2 + y * size * near);
      }
      context.clearRect(0, 0, width, height);
      buckets.forEach((bucket, shade) => {
        const depth = shade / (SHADES - 1);
        context.fillStyle = `rgba(17,17,17,${0.2 + 0.75 * depth ** 1.4})`;
        const dot = 1 + 0.9 * depth;
        for (let i = 0; i < bucket.length; i += 2) context.fillRect(bucket[i], bucket[i + 1], dot, dot);
      });
    }

    function tick(now: number) {
      frame = 0;
      clock += Math.min(0.05, (now - last) / 1000);
      last = now;
      lean += (leanTo - lean) * 0.04;
      draw();
      start();
    }
    function start() {
      if (!frame && visible && motionOn()) frame = requestAnimationFrame(tick);
    }
    function refresh() {
      if (motionOn()) start();
      else draw();
    }
    function resize() {
      if (!canvas || !context) return;
      const density = Math.min(2, window.devicePixelRatio);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = width * density;
      canvas.height = height * density;
      context.setTransform(density, 0, 0, density, 0, 0);
      draw();
      start();
    }
    const point = (event: PointerEvent) => { leanTo = (event.clientX / window.innerWidth - 0.5) * 0.5; };

    const sizes = new ResizeObserver(resize);
    sizes.observe(canvas);
    const views = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; refresh(); });
    views.observe(canvas);
    const choice = new MutationObserver(refresh);
    choice.observe(document.documentElement, { attributeFilter: ["data-motion"] });
    window.addEventListener("scroll", refresh, { passive: true });
    window.addEventListener("pointermove", point, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      sizes.disconnect();
      views.disconnect();
      choice.disconnect();
      window.removeEventListener("scroll", refresh);
      window.removeEventListener("pointermove", point);
    };
  }, []);

  return <canvas ref={ref} aria-hidden="true" />;
}
