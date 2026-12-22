import type { Metadata } from "next";
import { Button } from "@/components/Button";
import { Container } from "@/components/Container";

// Temporary page for routes that are linked from the landing page but not built yet.
export const metadata: Metadata = { title: "Coming soon", robots: { index: false } };

// Remove a route from this list once its real page is built.
const routes = [
  "events",
  "contact",
  "members",
  "previous-union",
  "interventions",
  "clubs",
  "gallery",
  "magazine",
  "maps",
  "announcements",
  "complaints",
  "blood-bank",
  "scribe-cell",
];

export const dynamicParams = false;

export function generateStaticParams() {
  return routes.map((route) => ({ slug: route.split("/") }));
}

export default async function ComingSoon({ params }: { params: Promise<{ slug: string[] }> }) {
  const { slug } = await params;
  const name = decodeURIComponent(slug[slug.length - 1]).replace(/-/g, " ");
  return (
    <Container className="pt-32 pb-24 text-center">
      <h1 className="font-serif text-3xl font-bold text-ink-900 capitalize">{name}</h1>
      <p className="mt-3 text-ink-600">This page is coming soon.</p>
      <div className="mt-8">
        <Button href="/">Back to home</Button>
      </div>
    </Container>
  );
}