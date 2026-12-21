import Link from "next/link";
import { Button } from "./Button";
import { Container } from "./Container";
import { DisplayHeading } from "./DisplayHeading";
import { Eyebrow } from "./Eyebrow";
import { Icon } from "./Icon";
import { Reveal } from "./Reveal";
import { services } from "@/lib/content";

export function QuickLinks() {
  return (
    <section aria-labelledby="services-heading" className="mt-12 lg:mt-16">
      <Container>
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <Eyebrow>Quick links</Eyebrow>
            <DisplayHeading id="services-heading" text="Help is a tap away" highlight="tap away" className="mt-3" />
            <p className="mt-2 max-w-xl text-base text-ink-600 lg:text-[1.0625rem]">
              Raise a request, report a grievance or find the latest from your union.
            </p>
          </div>
          <div>
            <Button href="/services" variant="outline" arrow={false}>
              View All Services
            </Button>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {services.map((service, i) => (
            <Reveal key={service.label} delay={i * 0.08} className="h-full">
              <Link
                href={service.link}
                className="group flex h-full min-h-[132px] flex-col items-center justify-center gap-3 rounded-card bg-red-100 p-4 text-center transition duration-200 hover:-translate-y-1 hover:shadow-lift"
              >
                <Icon
                  name={service.icon}
                  size={40}
                  className="text-red-600 transition-transform duration-200 group-hover:scale-[1.08]"
                />
                <span className="text-[0.9375rem] leading-snug font-semibold text-ink-900">{service.label}</span>
              </Link>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
