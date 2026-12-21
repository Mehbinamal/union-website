"use client";
import { motion, useReducedMotion } from "framer-motion";
import { Counter } from "./Counter";

export type Stat = { value: number; decimals?: number; suffix: string; label: string; caption: string };

export function StatColumn({ stat, index }: { stat: Stat; index: number }) {
  const reduce = useReducedMotion();
  const final = stat.value.toFixed(stat.decimals ?? 0);

  // Rules between columns: 2x2 grid on small screens, one row of four from lg
  const rules = [
    index % 2 === 1 ? "border-l" : "",
    index > 0 ? "lg:border-l" : "",
    index < 2 ? "border-b lg:border-b-0" : "",
  ].join(" ");

  return (
    <div className={`relative border-line-on-dark px-4 py-8 sm:px-6 lg:px-6 lg:py-10 xl:px-8 ${rules}`}>
      {/* Short red bar sitting on the top edge, drawn left to right */}
      <motion.span
        aria-hidden="true"
        className="absolute -top-[2px] left-4 h-[3px] w-14 origin-left bg-red-500 sm:left-6 xl:left-8"
        initial={reduce ? false : { scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.6, delay: index * 0.1, ease: "easeOut" }}
      />

      <p className="font-display text-[clamp(3.25rem,16vw,4rem)] leading-none whitespace-nowrap text-white lg:text-[clamp(4.5rem,9vw,8rem)]">
        <span className="sr-only">
          {final}
          {stat.suffix}
        </span>
        <span aria-hidden="true">
          <Counter to={stat.value} decimals={stat.decimals} />
          <span className="text-red-500">{stat.suffix}</span>
        </span>
      </p>
      <p className="mt-4 text-xs font-extrabold tracking-[0.18em] text-white uppercase sm:text-[0.8125rem]">{stat.label}</p>
      <p className="mt-2 max-w-[18rem] text-[0.9375rem] text-ink-on-dark sm:text-base">{stat.caption}</p>
    </div>
  );
}
