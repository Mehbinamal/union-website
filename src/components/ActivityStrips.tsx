import Link from "next/link";
import { Container } from "./Container";
import { Reveal } from "./Reveal";
import { getLatestInterventions, getUpcomingEvents } from "@/lib/content";

const MONTHS = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"];

function dateBadge(iso: string) {
  const date = new Date(`${iso}T00:00:00Z`);
  return { day: date.getUTCDate(), month: MONTHS[date.getUTCMonth()] };
}

function ActivityCard({
  title,
  items,
  emptyMessage,
  emptyHref,
  emptyLinkLabel,
}: {
  title: string;
  items: ReturnType<typeof getLatestInterventions>;
  emptyMessage: string;
  emptyHref: string;
  emptyLinkLabel: string;
}) {
  return (
    <div className="h-full rounded-card border border-line bg-surface p-6 shadow-card">
      <div className="flex items-center gap-3">
        <span aria-hidden="true" className="h-1 w-8 rounded-full bg-red-600" />
        <h2 className="display text-[1.25rem] text-ink-900 lg:text-[1.5rem]">{title}</h2>
      </div>
      {items.length ? (
        <ul className="mt-4 divide-y divide-line">
          {items.map((item) => {
            const { day, month } = dateBadge(item.date);
            return (
              <li key={item.link}>
                <Link href={item.link} className="flex min-h-[44px] items-center gap-4 rounded-badge py-4 hover:bg-red-50">
                  <span className="flex w-16 shrink-0 flex-col items-center rounded-badge bg-red-100 py-2">
                    <span className="text-2xl leading-none font-extrabold text-red-600">{day}</span>
                    <span className="mt-1 text-[0.6875rem] font-bold tracking-wide text-red-600">{month}</span>
                  </span>
                  <span className="min-w-0">
                    <span className="block text-base font-bold text-ink-900">{item.title}</span>
                    <span className="block text-sm text-ink-600">{item.preview}</span>
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      ) : (
        <div className="mt-4 rounded-badge bg-red-50 p-4">
          <p className="text-sm text-ink-600">{emptyMessage}</p>
          <Link href={emptyHref} className="mt-2 inline-flex min-h-[44px] items-center font-bold text-red-600 hover:underline">
            {emptyLinkLabel}
          </Link>
        </div>
      )}
    </div>
  );
}

export function ActivityStrips() {
  const interventions = getLatestInterventions(2);
  const events = getUpcomingEvents(2);

  return (
    <section aria-label="Latest interventions and upcoming events" className="mt-12 lg:mt-16">
      <Container className="grid gap-6 lg:grid-cols-2">
        <Reveal className="h-full min-w-0">
          <ActivityCard
            title="Latest Interventions"
            items={interventions}
            emptyMessage="There are no recent interventions to show."
            emptyHref="/updates/interventions"
            emptyLinkLabel="Browse interventions"
          />
        </Reveal>
        <Reveal delay={0.08} className="h-full min-w-0">
          <ActivityCard
            title="Upcoming Events"
            items={events}
            emptyMessage="No upcoming events have been announced yet."
            emptyHref="/updates/events"
            emptyLinkLabel="Browse event updates"
          />
        </Reveal>
      </Container>
    </section>
  );
}
