import Image from "next/image";
import Link from "next/link";
import { Button } from "./Button";
import { Container } from "./Container";
import { Reveal } from "./Reveal";
import { getLatestUpdates, site } from "@/lib/content";

const MONTHS = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"];

/** UTC parsing so server and browser always render the same day. */
function dateBadge(iso: string) {
  const d = new Date(`${iso}T00:00:00Z`);
  return { day: d.getUTCDate(), month: MONTHS[d.getUTCMonth()] };
}

export function UpdatesAndBanner() {
  const updates = getLatestUpdates(3);
  const { banner } = site;

  return (
    <section aria-label="Latest updates and get involved" className="mt-12 lg:mt-16">
      <Container>
        <div className="grid items-stretch gap-6 lg:grid-cols-2">
          <Reveal className="h-full min-w-0">
            <div className="flex h-full flex-col rounded-card border border-line bg-surface p-6 shadow-card">
              <div className="flex items-center justify-between gap-4">
                <h2 className="display flex items-center gap-3 text-[1.25rem] text-ink-900 lg:text-[1.5rem]">
                  <span aria-hidden="true" className="h-1 w-8 rounded-full bg-red-600" />
                  Latest Updates
                </h2>
                <Button href="/updates" variant="link">
                  View All
                </Button>
              </div>

              <ul className="mt-4 divide-y divide-line">
                {updates.map((update) => {
                  const { day, month } = dateBadge(update.date);
                  return (
                    <li key={update.link}>
                      <Link
                        href={update.link}
                        className="group flex min-h-[44px] items-center gap-4 rounded-badge py-4 transition-colors hover:bg-red-50"
                      >
                        <span className="flex w-16 shrink-0 flex-col items-center rounded-badge bg-red-100 py-2">
                          <span className="text-2xl leading-none font-extrabold text-red-600">{day}</span>
                          <span className="mt-1 text-[0.6875rem] font-bold tracking-wide text-red-600">{month}</span>
                        </span>
                        <span className="min-w-0">
                          <span className="block text-base font-bold text-ink-900 sm:text-[1.0625rem]">{update.title}</span>
                          <span className="block truncate text-sm text-ink-600">{update.preview}</span>
                        </span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={0.08} className="h-full min-w-0">
            <div className="relative isolate flex h-full min-h-[320px] flex-col items-start justify-center overflow-hidden rounded-card p-8 text-white lg:p-10">
              <Image
                src={banner.image.src}
                alt=""
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                unoptimized={banner.image.src.endsWith(".svg")}
                className="-z-10 object-cover"
              />
              <div aria-hidden="true" className="absolute inset-0 -z-10 bg-red-600/85" />
              <h3 className="font-script text-[2.25rem] leading-tight sm:text-[2.5rem]">{banner.headline}</h3>
              <p className="mt-3 max-w-md text-white/95">{banner.body}</p>
              <div className="mt-6">
                <Button href={banner.cta.href} variant="white" arrow={false}>
                  {banner.cta.label}
                </Button>
              </div>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
