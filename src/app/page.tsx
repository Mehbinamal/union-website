import { Hero } from "@/components/Hero";
import { QuickLinks } from "@/components/QuickLinks";
import { StatsSection } from "@/components/StatsSection";
import { UpdatesAndBanner } from "@/components/UpdatesAndBanner";

export default function HomePage() {
  return (
    <>
      <Hero />
      <StatsSection />
      <QuickLinks />
      <UpdatesAndBanner />
    </>
  );
}
