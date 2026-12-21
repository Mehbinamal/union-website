import Image from "next/image";
import Link from "next/link";
import { Container } from "./Container";
import { Icon } from "./Icon";
import { navLinks } from "@/lib/nav";
import { site } from "@/lib/content";

export function Footer() {
  const { tagline, social } = site.footer;
  return (
    <footer className="mt-16 lg:mt-24">
      <div className="bg-red-800 text-white">
        <Container className="grid gap-8 py-12 lg:grid-cols-[1.2fr_1.4fr_auto] lg:items-center">
          <div>
            <Image src="/images/logo-white.svg" alt="CUSAT Union" width={200} height={56} unoptimized className="h-12 w-auto" />
            <p className="mt-3 text-[0.9375rem] font-medium text-white/90 italic">{tagline}</p>
          </div>

          <nav aria-label="Footer" className="lg:border-x lg:border-white/25 lg:px-10">
            <ul className="grid grid-cols-2 gap-x-8 sm:grid-cols-3">
              {navLinks.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="inline-flex min-h-[44px] items-center text-white hover:underline">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <ul className="flex items-center gap-3">
            {social.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="flex size-11 items-center justify-center rounded-full bg-white text-red-600 transition-colors hover:bg-red-100"
                >
                  <Icon name={s.icon} size={22} />
                </a>
              </li>
            ))}
          </ul>
        </Container>

        {/* Wave into the bottom bar */}
        <svg aria-hidden="true" viewBox="0 0 1440 40" preserveAspectRatio="none" className="block h-6 w-full fill-red-900 lg:h-8">
          <path d="M0 18 C 240 40, 480 0, 720 18 S 1200 40, 1440 12 V40 H0 Z" />
        </svg>
      </div>

      <div className="bg-red-900 text-sm text-white/90">
        <Container className="flex flex-col gap-1 pb-4 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} CUSAT Union. All rights reserved.</p>
          <p>CUSAT | Cochin University of Science and Technology</p>
        </Container>
      </div>
    </footer>
  );
}
