"use client";
import Image from "next/image";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform, type Variants } from "framer-motion";
import { Button } from "./Button";
import { Container } from "./Container";
import { site } from "@/lib/content";

const container: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.12 } } };
const item: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

export function Hero() {
  const { headline, tagline, supporting, cta, ctaSecondary, image } = site.hero;
  const reduce = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end start"] });
  const photoY = useTransform(scrollYProgress, [0, 1], [0, -24]);

  return (
    <section ref={sectionRef} className="relative overflow-hidden bg-linear-to-b from-bg to-red-50 pt-24 pb-12 lg:pb-16">
      {/* Red swoosh, top right (decorative) */}
      <svg
        aria-hidden="true"
        viewBox="0 0 600 240"
        className="pointer-events-none absolute -top-4 right-0 z-10 w-[70%] max-w-[640px] lg:w-[48%]"
      >
        <path d="M600 0 V130 C 470 205, 290 150, 150 0 Z" fill="var(--red-500)" opacity="0.92" />
        <path d="M600 0 V70 C 520 120, 400 90, 320 0 Z" fill="var(--red-600)" opacity="0.9" />
      </svg>

      <Container className="relative grid items-center gap-8 lg:grid-cols-[1fr_1.15fr] lg:gap-4">
        <motion.div
          className="relative z-20 max-w-xl py-8 lg:py-16"
          variants={container}
          initial={reduce ? false : "hidden"}
          animate="show"
        >
          <motion.h1
            lang="ml"
            variants={item}
            className="font-ml text-[2.5rem] leading-[1.25] font-extrabold text-balance text-red-600 sm:text-[clamp(2.75rem,6vw,4.5rem)]"
          >
            {headline}
          </motion.h1>

          <motion.div variants={item} className="mt-5">
            <p className="font-script text-[1.75rem] text-red-600 sm:text-[clamp(1.75rem,3.2vw,2.5rem)]">{tagline}</p>
            <svg aria-hidden="true" viewBox="0 0 220 14" className="mt-1 h-3 w-48 text-red-600">
              <motion.path
                d="M2 9 C 50 2, 110 14, 218 4"
                fill="none"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
                initial={{ pathLength: reduce ? 1 : 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.8, delay: 0.9, ease: "easeOut" }}
              />
            </svg>
          </motion.div>

          <motion.p variants={item} className="mt-5 text-[1.125rem] font-medium text-ink-600 sm:text-[1.25rem]">
            {supporting}
          </motion.p>

          <motion.div variants={item} className="mt-8 flex flex-wrap gap-3">
            <Button href={cta.href}>{cta.label}</Button>
            <Button href={ctaSecondary.href} variant="outline" arrow={false}>
              {ctaSecondary.label}
            </Button>
          </motion.div>
        </motion.div>

        {/* Group photo: fades in from the left on desktop, from the bottom on mobile */}
        <div className="relative aspect-[4/3] w-full overflow-hidden [mask-image:linear-gradient(to_bottom,black_70%,transparent)] lg:aspect-auto lg:h-[560px] lg:[mask-image:linear-gradient(to_right,transparent,black_30%)]">
          <motion.div style={{ y: reduce ? 0 : photoY }} className="absolute inset-0 scale-[1.04]">
            <Image
              src={image.src}
              alt={image.alt}
              fill
              priority
              sizes="(min-width: 1024px) 55vw, 100vw"
              unoptimized={image.src.endsWith(".svg")}
              className="object-cover object-center"
            />
          </motion.div>
        </div>
      </Container>

      {/* Wavy lower edge (decorative) */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 60"
        preserveAspectRatio="none"
        className="absolute inset-x-0 bottom-0 z-10 h-8 w-full fill-bg lg:h-12"
      >
        <path d="M0 30 C 240 60, 480 0, 720 30 S 1200 60, 1440 20 V60 H0 Z" />
      </svg>
    </section>
  );
}
