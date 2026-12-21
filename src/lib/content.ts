import stats from "@content/stats.json";
import updates from "@content/updates.json";
import services from "@content/services.json";
import site from "@content/site.json";

export { stats, services, site };

export type Update = (typeof updates)[number];

/** Most recent updates first. */
export function getLatestUpdates(count = 3): Update[] {
  return [...updates].sort((a, b) => b.date.localeCompare(a.date)).slice(0, count);
}
