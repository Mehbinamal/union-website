import { Container } from "./Container";
import { DisplayHeading } from "./DisplayHeading";
import { Eyebrow } from "./Eyebrow";
import { StatColumn } from "./StatColumn";
import { stats } from "@/lib/content";

/** Full-width dark band with large numerals. */
export function StatsSection() {
  return (
    <section
      aria-labelledby="impact-heading"
      className="relative isolate mt-12 scroll-mt-24 overflow-hidden bg-ink-950 pt-24 pb-16 lg:mt-16 lg:pt-28 lg:pb-24"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10"
        style={{ backgroundImage: "radial-gradient(ellipse at 100% 0, rgba(181,18,38,0.35), transparent 60%)" }}
      />
      <Container>
        <Eyebrow tone="dark">By the numbers</Eyebrow>
        <DisplayHeading
          id="impact-heading"
          tone="dark"
          text="A better campus, by numbers"
          highlight="numbers"
          className="mt-4 max-w-3xl"
        />
        <div className="mt-12 grid grid-cols-2 border-y border-line-on-dark lg:mt-16 lg:grid-cols-4">
          {stats.map((stat, i) => (
            <StatColumn key={stat.label} stat={stat} index={i} />
          ))}
        </div>
      </Container>
    </section>
  );
}
