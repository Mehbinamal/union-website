"use client";
import { Fragment } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { useRef } from "react";

type Word = { text: string; highlight: boolean };

function toWords(text: string, highlight: boolean): Word[] {
  return text
    .split(/\s+/)
    .filter(Boolean)
    .map((word) => ({ text: word, highlight }));
}

type Props = {
  /** Source text in normal sentence case; CSS makes it uppercase. */
  text: string;
  /** One word or phrase from `text` to colour red. */
  highlight?: string;
  tone?: "light" | "dark";
  as?: "h1" | "h2" | "h3";
  id?: string;
  className?: string;
};

/** Anton display heading. Words rise out of a clipped line, once, when scrolled into view. */
export function DisplayHeading({ text, highlight, tone = "light", as: Tag = "h2", id, className = "" }: Props) {
  const reduce = useReducedMotion();
  const headingRef = useRef<HTMLHeadingElement>(null);
  const isInView = useInView(headingRef, { once: true, amount: 0.3 });
  const at = highlight ? text.lastIndexOf(highlight) : -1;
  const words: Word[] =
    highlight && at >= 0
      ? [
          ...toWords(text.slice(0, at), false),
          ...toWords(highlight, true),
          ...toWords(text.slice(at + highlight.length), false),
        ]
      : toWords(text, false);

  const base = tone === "dark" ? "text-white" : "text-ink-900";
  const accent = tone === "dark" ? "text-red-500" : "text-red-600";

  return (
    <Tag ref={headingRef} id={id} className={`display text-[2.25rem] text-balance sm:text-[clamp(2.5rem,5vw,4rem)] ${base} ${className}`}>
      {words.map((word, i) => (
        <Fragment key={`${word.text}-${i}`}>
          <span className="-my-[0.1em] inline-block overflow-hidden py-[0.1em] align-bottom">
            <motion.span
              className={`inline-block ${word.highlight ? accent : ""}`}
              initial={reduce ? false : { y: "100%" }}
              animate={reduce ? undefined : isInView ? { y: 0 } : undefined}
              transition={{ duration: 0.6, delay: i * 0.05, ease: "easeOut" }}
            >
              {word.text}
            </motion.span>
          </span>
          {i < words.length - 1 ? " " : null}
        </Fragment>
      ))}
    </Tag>
  );
}
