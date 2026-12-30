"use client";

import { useEffect, useRef } from "react";
import type { Shape } from "@/lib/content";
import { motionOn } from "@/components/motion";

type Point = [number, number, number];
const TAU = Math.PI * 2;
const GOLDEN = Math.PI * (3 - Math.sqrt(5));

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
  hourglass(i, n) {
    const y = 1 - (2 * (i + 0.5)) / n;
    const r = 0.1 + 0.6 * Math.abs(y) ** 1.3;
    return [Math.cos(i * GOLDEN) * r, y * 0.98, Math.sin(i * GOLDEN) * r];
  },
  knot(i, n) {
    const a = (i / n) * TAU * 2;
    const b = i * GOLDEN;
    const r = 0.62 + 0.27 * Math.cos(a * 1.5) + 0.12 * Math.cos(b);
    return [Math.cos(a) * r, Math.sin(a) * r, 0.32 * Math.sin(a * 1.5) + 0.12 * Math.sin(b)];
  },
  strands(i, n) {
    const lane = i % 7;
    const t = Math.floor(i / 7) / (n / 7);
    const spread = Math.sin(t * Math.PI) ** 0.8;
    const a = (lane / 7) * TAU + t * 2.4;
    return [Math.cos(a) * 0.62 * spread, (t - 0.5) * 2.1, Math.sin(a) * 0.62 * spread];
  },
};

const VERTEX = `
attribute vec3 a, b;
uniform float mixing, clock, turn, size, density;
uniform vec2 view;
varying float radius, ink;
void main() {
  vec3 p = mix(a, b, mixing);
  float breathe = 1.0 + 0.035 * sin(p.x * 3.0 + clock * 0.7) * cos(p.y * 3.0 - clock * 0.5);
  float z1 = p.x * sin(turn) + p.z * cos(turn);
  vec2 flat_ = vec2(p.x * cos(turn) - p.z * sin(turn), p.y * 0.9553 - z1 * 0.2955) * breathe;
  float z = p.y * 0.2955 + z1 * 0.9553;
  float depth = clamp((z + 1.1) / 2.2, 0.0, 1.0);
  gl_Position = vec4(flat_ * vec2(2.0, -2.0) * size * 3.6 / (3.6 - z) / view, 0.0, 1.0);
  radius = (0.6 + 0.5 * depth) * density;
  gl_PointSize = 2.0 * radius + 1.0;
  ink = 0.2 + 0.75 * pow(depth, 1.4);
}`;
const FRAGMENT = `
precision mediump float;
varying float radius, ink;
void main() {
  float away = length(gl_PointCoord - 0.5) * (2.0 * radius + 1.0);
  float alpha = ink * clamp(radius + 0.5 - away, 0.0, 1.0);
  gl_FragColor = vec4(vec3(0.067) * alpha, alpha);
}`;

type Frame = { from: number; to: number; mixing: number; clock: number; turn: number; density: number };

/** The graphics card moves the points, so the page stays free to scroll. */
function painter(stage: HTMLCanvasElement, order: Shape[], count: number) {
  const gl = stage.getContext("webgl", { antialias: false, depth: false, powerPreference: "low-power" });
  const program = gl?.createProgram();
  if (!gl || !program) return null;
  for (const [type, source] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, FRAGMENT]] as const) {
    const shader = gl.createShader(type);
    if (!shader) return null;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
  gl.useProgram(program);
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);

  const clouds = order.map((shape) => {
    const points = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) points.set(shapes[shape](i, count), i * 3);
    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, points, gl.STATIC_DRAW);
    return buffer;
  });
  const ends = ["a", "b"].map((name) => gl.getAttribLocation(program, name));
  ends.forEach((end) => gl.enableVertexAttribArray(end));
  const at = Object.fromEntries(["mixing", "clock", "turn", "size", "density", "view"].map((name) => [name, gl.getUniformLocation(program, name)]));

  return ({ from, to, mixing, clock, turn, density }: Frame) => {
    const { width, height } = stage;
    gl.viewport(0, 0, width, height);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    [from, to].forEach((cloud, i) => {
      gl.bindBuffer(gl.ARRAY_BUFFER, clouds[cloud]);
      gl.vertexAttribPointer(ends[i], 3, gl.FLOAT, false, 0, 0);
    });
    gl.uniform1f(at.mixing, mixing);
    gl.uniform1f(at.clock, clock);
    gl.uniform1f(at.turn, turn);
    gl.uniform1f(at.size, Math.min(width, height) * 0.37);
    gl.uniform1f(at.density, density);
    gl.uniform2f(at.view, width, height);
    gl.drawArrays(gl.POINTS, 0, count);
  };
}

const REST = 2.2; // The moment in the slow turn that is shown while motion is off.
const angle = (clock: number) => Math.sin(clock * 0.16) * 0.55;
const ease = (x: number) => x * x * (3 - 2 * x);

/**
 * One form that turns into the project being read or pointed at.
 * On narrow screens it goes through the forms by itself, and each project gets a small still one.
 */
export function Form() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const stage = canvas;
    const parts = [...document.querySelectorAll<HTMLElement>("[data-shape]")];
    const order = parts.map(({ dataset }) => dataset.shape as Shape);
    const narrow = window.matchMedia("(max-width: 800px)");
    const count = narrow.matches ? 2200 : 5000;
    let paint = painter(stage, order, count);
    if (!paint) return;

    let frame = 0, last = 0, clock = REST, from = 0, to = 0, mixing = 1, lean = 0, leanTo = 0;
    let visible = true, pointed = -1, detail = 1, gap = 0, late = 0, frames = 0;

    /** Which form should be on stage now. */
    function wanted() {
      if (narrow.matches) return motionOn() ? Math.floor((clock - REST) / 5) % order.length : 0;
      if (pointed >= 0) return pointed;
      const middle = window.innerHeight * 0.5;
      return Math.max(0, parts.findLastIndex((part) => part.getBoundingClientRect().top < middle));
    }
    function follow() {
      if (mixing < 1) return;
      const next = wanted();
      if (next === to) return;
      from = to;
      to = next;
      mixing = motionOn() ? 0 : 1;
      parts.forEach((part, i) => part.toggleAttribute("data-current", i === to));
    }
    const density = () => Math.min(narrow.matches ? 2 : 1.5, window.devicePixelRatio) * detail;
    function draw() {
      paint?.({ from, to, mixing: ease(mixing), clock, turn: angle(clock) + lean, density: density() });
    }
    function tick(now: number) {
      frame = requestAnimationFrame(tick);
      const passed = now - last;
      // About 60 drawings a second are enough, also on a 180 Hz screen.
      if (passed < 12 + gap) return;
      last = now;
      if (passed < 250) {
        late += passed;
        if (++frames === 40) {
          // A busy computer first gets fewer pixels, then a steady 30 a second.
          if (late / frames > 24 + gap) {
            if (detail === 1) { detail = 0.7; fit(); } else gap = 18;
          }
          late = frames = 0;
        }
      }
      const step = Math.min(0.05, passed / 1000);
      clock += step;
      mixing = Math.min(1, mixing + step / 0.9);
      lean += (leanTo - lean) * 0.05;
      follow();
      draw();
    }
    function refresh() {
      const run = visible && motionOn();
      if (run && !frame) frame = requestAnimationFrame(tick);
      if (run) return;
      cancelAnimationFrame(frame);
      frame = 0;
      mixing = 1;
      follow();
      draw();
    }
    function fit() {
      stage.width = Math.round(stage.clientWidth * density());
      stage.height = Math.round(stage.clientHeight * density());
      draw();
    }
    /** The small still forms are drawn once, on the same stage, and copied. */
    function stills() {
      const sharp = Math.min(2, window.devicePixelRatio);
      parts.forEach((part, i) => {
        const still = part.querySelector("canvas");
        const side = still?.clientWidth;
        if (!still || !side) return;
        stage.width = stage.height = still.width = still.height = Math.round(side * sharp);
        paint?.({ from: i, to: i, mixing: 1, clock: REST, turn: angle(REST), density: 0.42 * sharp });
        still.getContext("2d")?.drawImage(stage, 0, 0);
      });
    }
    function resize() {
      if (narrow.matches) stills();
      fit();
      refresh();
    }
    const lost = (event: Event) => event.preventDefault();
    const restored = () => { paint = painter(stage, order, count); resize(); };
    const move = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      leanTo = (event.clientX / window.innerWidth - 0.5) * 0.5;
      const part = (event.target as Element).closest?.("article[data-shape]");
      const next = part ? parts.indexOf(part as HTMLElement) : -1;
      if (next === pointed) return;
      pointed = next;
      if (!frame) refresh();
    };
    const scroll = () => { if (!frame && visible) refresh(); };

    const sizes = new ResizeObserver(resize);
    sizes.observe(stage);
    const views = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; refresh(); });
    views.observe(stage);
    const choice = new MutationObserver(refresh);
    choice.observe(document.documentElement, { attributeFilter: ["data-motion"] });
    stage.addEventListener("webglcontextlost", lost);
    stage.addEventListener("webglcontextrestored", restored);
    window.addEventListener("scroll", scroll, { passive: true });
    window.addEventListener("pointermove", move, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      sizes.disconnect();
      views.disconnect();
      choice.disconnect();
      stage.removeEventListener("webglcontextlost", lost);
      stage.removeEventListener("webglcontextrestored", restored);
      window.removeEventListener("scroll", scroll);
      window.removeEventListener("pointermove", move);
    };
  }, []);

  return <canvas ref={ref} aria-hidden="true" />;
}
