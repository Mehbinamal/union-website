"use client";
import { animate, useInView, useReducedMotion } from "framer-motion";
import { useEffect, useRef } from "react";

/**
 * Counts the numeric part only (render the suffix next to it).
 * A hidden copy of the final value sits in the same grid cell, so the width never changes while counting.
 * Hide this from assistive technology and expose the final value separately.
 */
export function Counter({ to, decimals = 0 }: { to: number; decimals?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const reduce = useReducedMotion();
  const fmt = (v: number) => v.toFixed(decimals);

  // Start from 0 once we know motion is allowed; show the final value straight away otherwise.
  useEffect(() => {
    if (!ref.current) return;
    ref.current.textContent = reduce ? fmt(to) : fmt(0);
  }, [reduce, to]);

  useEffect(() => {
    if (!inView || reduce) return;
    const controls = animate(0, to, {
      duration: 1.5,
      ease: "easeOut",
      onUpdate: (v) => {
        if (ref.current) ref.current.textContent = fmt(v);
      },
    });
    return () => controls.stop();
  }, [inView, reduce, to]);

  return (
    <span className="inline-grid tabular-nums">
      <span aria-hidden="true" className="invisible col-start-1 row-start-1">
        {fmt(to)}
      </span>
      <span ref={ref} className="col-start-1 row-start-1">
        {fmt(to)}
      </span>
    </span>
  );
}
