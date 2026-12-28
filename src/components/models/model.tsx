"use client";

import { useInView, useReducedMotion, type MotionValue } from "motion/react";
import { useEffect, useEffectEvent, useRef } from "react";
import { useMotionPaused } from "@/lib/motion-preference";
import { cn } from "@/lib/utils";
import type { Draw } from "./draw";

type Stages = {
  count: number;
  seconds: number;
  active: number;
  onChange: (stage: number) => void;
  /** Stays on the chosen stage instead of moving on, and draws each one in afresh. */
  hold?: boolean;
};
type Props = {
  draw: Draw;
  /** Describes the drawing for screen readers. */
  label: string;
  /** For drawings that play in stages. The drawing reports when it moves on, and jumps when the reader picks one. */
  stages?: Stages;
  /** For drawings that follow the scroll position, from 0 to 1. */
  value?: MotionValue<number>;
  className?: string;
};

/** Plays one canvas drawing. It stops while off screen, and shows a finished still when animations are off. */
export function Model({ draw, label, stages, value, className }: Props) {
  const ref = useRef<HTMLCanvasElement>(null);
  const visible = useInView(ref);
  const reduced = useReducedMotion();
  const still = useMotionPaused() || !!reduced;
  const clock = useRef({ time: 0, enter: 0, ambient: 0 });
  const tilt = useRef({ x: 0, y: 0, tx: 0, ty: 0 });
  /** Pixels drawn for each pixel of layout. Starts sharp and drops only if the device cannot keep up. */
  const sharpness = useRef(2);
  const report = useEffectEvent((stage: number) => stages?.onChange(stage));
  const seconds = stages?.seconds ?? 1;
  const count = stages?.count ?? 1;
  const active = stages?.active ?? 0;
  const hold = stages?.hold ?? false;

  useEffect(() => {
    if (Math.floor(clock.current.time / seconds) === active) return;
    clock.current.time = active * seconds;
    if (hold) clock.current.enter = 0;
  }, [active, seconds, hold]);

  const stillStage = still ? active : -1;
  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx || !visible) return;
    let [w, h, request, last] = [0, 0, 0, 0];
    const font = getComputedStyle(canvas).fontFamily;
    const paint = () => {
      if (!w || !h) return;
      const now = clock.current;
      const at = stillStage >= 0 ? (stillStage + 0.66) * seconds : now.time;
      const k = stillStage >= 0 ? 1 : now.enter;
      ctx.clearRect(0, 0, w, h);
      ctx.lineCap = ctx.lineJoin = "round";
      draw({ ctx, w, h, t: now.ambient + 4, stage: Math.floor(at / seconds), p: (at % seconds) / seconds, value: value?.get() ?? 0, enter: 1 - (1 - k) ** 3, tilt: tilt.current, font });
    };
    const fit = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, sharpness.current);
      canvas.width = Math.round(w * ratio);
      canvas.height = Math.round(h * ratio);
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      paint();
    };
    const resize = new ResizeObserver(([entry]) => {
      w = entry.contentRect.width;
      h = entry.contentRect.height;
      fit();
    });
    resize.observe(canvas);
    let [slow, counted] = [0, 0];
    const loop = (time: number) => {
      // Every 50 frames: if most took longer than 1/40 of a second, draw with fewer pixels.
      // Counting starts after the opening, so that a busy page load is not mistaken for a slow device.
      const settled = clock.current.enter === 1;
      if (settled && time - last > 25) slow++;
      if (settled && ++counted === 50) {
        if (slow > 25 && sharpness.current > 1 && window.devicePixelRatio > 1) {
          sharpness.current -= 0.5;
          fit();
        }
        [slow, counted] = [0, 0];
      }
      const dt = Math.min((time - (last || time)) / 1000, 0.05);
      last = time;
      const now = clock.current;
      const before = Math.floor(now.time / seconds);
      now.enter = Math.min(1, now.enter + dt / 1.8);
      now.ambient += dt;
      if (!hold) now.time = (now.time + dt) % (seconds * count);
      const after = Math.floor(now.time / seconds);
      if (after !== before) report(after);
      tilt.current.x += (tilt.current.tx - tilt.current.x) * 0.05;
      tilt.current.y += (tilt.current.ty - tilt.current.y) * 0.05;
      paint();
      request = requestAnimationFrame(loop);
    };
    let unsubscribe: (() => void) | undefined;
    if (stillStage >= 0) {
      void document.fonts.ready.then(paint);
      unsubscribe = value?.on("change", paint);
    } else request = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(request);
      unsubscribe?.();
      resize.disconnect();
    };
  }, [draw, visible, stillStage, seconds, count, value, hold]);

  // Follow the pointer across the whole section, not only where the canvas is uncovered.
  useEffect(() => {
    const area = ref.current?.parentElement;
    if (!area) return;
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const r = area.getBoundingClientRect();
      tilt.current.tx = ((e.clientX - r.left) / r.width) * 2 - 1;
      tilt.current.ty = ((e.clientY - r.top) / r.height) * 2 - 1;
    };
    area.addEventListener("pointermove", move);
    return () => area.removeEventListener("pointermove", move);
  }, []);

  return <canvas ref={ref} role="img" aria-label={label} data-needs-js className={cn("block size-full", className)} />;
}
