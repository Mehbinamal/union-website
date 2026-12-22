"use client";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { CaretDown, List, Star, X } from "@phosphor-icons/react/dist/ssr";
import { Button } from "./Button";
import { ThemeToggle } from "./ThemeToggle";
import { bloodBankHref, loginHref, navLinks, wordmark, type NavLink } from "@/lib/nav";

function isActive(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}

function Wordmark({ className = "" }: { className?: string }) {
  return (
    <span className={`flex-col text-[11px] leading-[1.35] font-extrabold tracking-[0.18em] text-white uppercase ${className}`}>
      <span>{wordmark[0]}</span>
      <span>{wordmark[1]}</span>
    </span>
  );
}

/** Link label with the sliding 2px red underline. */
function NavLabel({ active, children }: { active: boolean; children: React.ReactNode }) {
  return (
    <span
      className={`relative after:absolute after:inset-x-0 after:-bottom-2 after:h-0.5 after:origin-left after:bg-red-500 after:transition-transform after:duration-200 ${
        active ? "text-white after:scale-x-100" : "text-white/90 after:scale-x-0 group-hover:after:scale-x-100"
      }`}
    >
      {children}
    </span>
  );
}

function DropdownMenu({ item, pathname, scrolled }: { item: NavLink; pathname: string; scrolled: boolean }) {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLLIElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const active = isActive(pathname, item.href);
  const menuId = `menu-${item.label.toLowerCase()}`;

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: PointerEvent) => {
      if (!wrapRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [open]);

  const menuItems = () =>
    Array.from(wrapRef.current?.querySelectorAll<HTMLAnchorElement>("[data-menu-item]") ?? []);

  function onKeyDown(e: React.KeyboardEvent) {
    if (e.key === "Escape") {
      setOpen(false);
      buttonRef.current?.focus();
      return;
    }
    if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
    e.preventDefault();
    if (!open) {
      setOpen(true);
      requestAnimationFrame(() => {
        const list = menuItems();
        (e.key === "ArrowDown" ? list[0] : list[list.length - 1])?.focus();
      });
      return;
    }
    const list = menuItems();
    const index = list.indexOf(document.activeElement as HTMLAnchorElement);
    const next = e.key === "ArrowDown" ? (index + 1) % list.length : index <= 0 ? list.length - 1 : index - 1;
    list[next]?.focus();
  }

  return (
    <li ref={wrapRef} className="relative" onKeyDown={onKeyDown}>
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls={menuId}
        onClick={() => setOpen((o) => !o)}
        className="group inline-flex min-h-[44px] items-center gap-1.5 text-base font-medium"
      >
        <NavLabel active={active}>{item.label}</NavLabel>
        <CaretDown
          size={12}
          weight="bold"
          aria-hidden="true"
          className={`text-white/90 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
        />
      </button>
      {open && (
        // The pill is 64px (56px once scrolled) tall; margin keeps the menu 8px below its bottom edge.
        <div className={`absolute top-full left-1/2 z-50 -translate-x-1/2 ${scrolled ? "mt-[14px]" : "mt-[18px]"}`}>
          <ul
            id={menuId}
            className="w-60 rounded-[20px] border border-line-on-dark bg-ink-950/95 p-2 shadow-[0_10px_30px_rgba(0,0,0,0.18)]"
          >
            {item.children?.map((child) => (
              <li key={child.href}>
                <Link
                  href={child.href}
                  data-menu-item
                  aria-current={isActive(pathname, child.href) ? "page" : undefined}
                  className="flex min-h-[44px] items-center rounded-[14px] px-4 text-[0.9375rem] font-medium text-white/90 hover:bg-white/10 hover:text-white"
                >
                  {child.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </li>
  );
}

export function Navbar() {
  const pathname = usePathname();
  const reduce = useReducedMotion();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setMenuOpen(false), [pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeMenu();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  function closeMenu() {
    setMenuOpen(false);
    toggleRef.current?.focus();
  }

  return (
    <>
      <header className="fixed inset-x-0 top-4 z-50 px-4">
        <nav
          aria-label="Main"
          className={`relative mx-auto flex w-full max-w-[1280px] items-center justify-between gap-4 rounded-[28px] border border-line-on-dark bg-ink-950/85 px-4 shadow-[0_10px_30px_rgba(0,0,0,0.18)] transition-[height,backdrop-filter] duration-200 lg:px-6 ${
            scrolled ? "h-14 backdrop-blur-xl" : "h-16 backdrop-blur-md"
          }`}
        >
          {/* Left: logo mark, divider, wordmark (logo links home; there is no Home link) */}
          <Link href="/" aria-label="CUSAT Student Union home" className="flex shrink-0 items-center gap-3">
            <Image src="/images/logo-mark.svg" alt="" width={40} height={40} unoptimized priority className="size-10" />
            <span aria-hidden="true" className="hidden h-6 w-px bg-line-on-dark lg:block" />
            <Wordmark className="hidden lg:flex" />
          </Link>

          {/* Centre: links */}
          <ul className="hidden items-center gap-6 lg:flex xl:gap-8">
            {navLinks.map((item) =>
              item.children ? (
                <DropdownMenu key={item.href} item={item} pathname={pathname} scrolled={scrolled} />
              ) : (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={isActive(pathname, item.href) ? "page" : undefined}
                    className="group inline-flex min-h-[44px] items-center text-base font-medium"
                  >
                    <NavLabel active={isActive(pathname, item.href)}>{item.label}</NavLabel>
                  </Link>
                </li>
              ),
            )}
          </ul>

          {/* Right */}
          <div className="flex items-center gap-3 xl:gap-5">
            <ThemeToggle />
            <Link
              href={bloodBankHref}
              className="hidden min-h-[44px] items-center text-base font-medium text-white/90 hover:text-white xl:inline-flex"
            >
              Blood bank
            </Link>
            <Button href={loginHref} variant="onDark" icon={<Star size={16} weight="fill" aria-hidden="true" />} className="hidden lg:inline-flex">
              Student Login
            </Button>

            {/* Below 1024px: icon-only login and hamburger */}
            <Link
              href={loginHref}
              aria-label="Student Login"
              className="flex size-11 items-center justify-center rounded-2xl bg-red-on-dark text-white hover:bg-red-600 lg:hidden"
            >
              <Star size={20} weight="fill" aria-hidden="true" />
            </Link>
            <button
              ref={toggleRef}
              type="button"
              aria-label="Open menu"
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              onClick={() => setMenuOpen(true)}
              className="flex size-11 items-center justify-center rounded-2xl text-white lg:hidden"
            >
              <List size={28} aria-hidden="true" />
            </button>
          </div>
        </nav>
      </header>

      {/* Full-screen sheet, rendered outside the header */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            key="sheet"
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Main menu"
            className="fixed inset-0 z-[70] flex flex-col overflow-y-auto bg-ink-950 px-6 pt-4 pb-10 lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduce ? 0 : 0.2 }}
          >
            <div className="flex h-16 items-center justify-between">
              <Wordmark className="flex" />
              <button
                type="button"
                aria-label="Close menu"
                autoFocus
                onClick={closeMenu}
                className="flex size-11 items-center justify-center rounded-2xl text-white"
              >
                <X size={28} aria-hidden="true" />
              </button>
            </div>

            <ul className="mt-6 flex flex-col gap-1">
              {navLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={isActive(pathname, item.href) ? "page" : undefined}
                    className={`display flex min-h-[48px] items-center text-[2rem] ${
                      isActive(pathname, item.href) ? "text-red-500" : "text-white"
                    }`}
                  >
                    {item.label}
                  </Link>
                  {item.children && (
                    <ul className="mb-3 ml-1 flex flex-col">
                      {item.children.map((child) => (
                        <li key={child.href}>
                          <Link
                            href={child.href}
                            className="flex min-h-[44px] items-center text-base text-ink-on-dark hover:text-white"
                          >
                            {child.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-col items-start gap-3 border-t border-line-on-dark pt-6">
              <Link href={bloodBankHref} className="flex min-h-[44px] items-center text-base font-medium text-white/90 hover:text-white">
                Blood bank
              </Link>
              <Button href={loginHref} variant="onDark" icon={<Star size={16} weight="fill" aria-hidden="true" />}>
                Student Login
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
