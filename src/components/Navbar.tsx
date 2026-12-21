"use client";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { CaretDown, List, Star, X } from "@phosphor-icons/react/dist/ssr";
import { Button } from "./Button";
import { loginHref, navLinks, type NavLink } from "@/lib/nav";

function isActive(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
}

/** Link label with the sliding 2px underline (offset 8px). */
function NavLabel({ active, children }: { active: boolean; children: React.ReactNode }) {
  return (
    <span
      className={`relative after:absolute after:inset-x-0 after:-bottom-2 after:h-0.5 after:origin-left after:bg-red-600 after:transition-transform after:duration-200 ${
        active
          ? "text-white after:scale-x-100"
          : "text-white/85 after:scale-x-0 group-hover:text-white group-hover:after:scale-x-100"
      }`}
    >
      {children}
    </span>
  );
}

function ServicesMenu({ item, pathname }: { item: NavLink; pathname: string }) {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLLIElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const active = isActive(pathname, item.href);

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
        aria-controls="services-menu"
        onClick={() => setOpen((o) => !o)}
        className="group inline-flex min-h-[44px] items-center gap-1 text-[0.9375rem] font-medium"
      >
        <NavLabel active={active}>{item.label}</NavLabel>
        <CaretDown
          size={14}
          weight="bold"
          aria-hidden="true"
          className={`transition-transform duration-200 ${open ? "rotate-180" : ""} text-white/70`}
        />
      </button>
      {open && (
        <div className="absolute top-full left-1/2 z-50 -translate-x-1/2 pt-2">
          <ul
            id="services-menu"
            className="w-56 rounded-card border border-white/15 bg-[#171717]/95 p-2 text-white shadow-[0_12px_32px_rgba(0,0,0,0.3)] backdrop-blur-xl"
          >
            {item.children?.map((child) => (
              <li key={child.href}>
                <Link
                  href={child.href}
                  data-menu-item
                  aria-current={isActive(pathname, child.href) ? "page" : undefined}
                  className="flex min-h-[44px] items-center rounded-badge px-3 text-[0.9375rem] font-medium text-white/85 hover:bg-white/10 hover:text-white"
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
  const [menuOpen, setMenuOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);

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
      <header className="sticky top-0 z-50 px-3 pt-2 sm:px-5 lg:px-[18px]">
        <nav
          aria-label="Main"
          className="mx-auto flex h-[60px] w-full items-center justify-between gap-4 rounded-[22px] border border-white/15 bg-[#111111]/75 px-4 shadow-[0_8px_32px_rgba(0,0,0,0.22)] backdrop-blur-xl transition-colors duration-200 sm:px-6"
        >
          <Link href="/" aria-label="CUSAT Union home" className="shrink-0">
            <Image src="/logo-white.svg" alt="CUSAT Union" width={200} height={56} unoptimized priority className="h-auto w-[180px]" />
          </Link>

          <ul className="hidden items-center gap-8 lg:flex">
            {navLinks.map((item) =>
              item.children ? (
                <ServicesMenu key={item.href} item={item} pathname={pathname} />
              ) : (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={isActive(pathname, item.href) ? "page" : undefined}
                    className="group inline-flex min-h-[44px] items-center text-[0.9375rem] font-medium"
                  >
                    <NavLabel active={isActive(pathname, item.href)}>{item.label}</NavLabel>
                  </Link>
                </li>
              ),
            )}
          </ul>

          <div className="flex items-center gap-2">
            <Button
              href={loginHref}
              size="sm"
              arrow={false}
              className="gap-2 px-4 text-[0.8rem] font-bold uppercase tracking-[0.08em] sm:px-5"
            >
              <Star size={14} weight="fill" aria-hidden="true" />
              Student Login
            </Button>
            <button
              ref={toggleRef}
              type="button"
              aria-label="Open menu"
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              onClick={() => setMenuOpen(true)}
              className="flex size-11 items-center justify-center rounded-badge text-white lg:hidden"
            >
              <List size={28} aria-hidden="true" />
            </button>
          </div>
        </nav>
      </header>

      {/* Rendered outside the header: its backdrop-filter would otherwise trap position: fixed */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            key="overlay"
            aria-hidden="true"
            className="fixed inset-0 z-[60] bg-ink-900/40 lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduce ? 0 : 0.2 }}
            onClick={closeMenu}
          />
        )}
        {menuOpen && (
          <motion.div
            key="panel"
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Main menu"
            className="fixed inset-y-0 right-0 z-[70] flex w-[min(85vw,360px)] flex-col overflow-y-auto border-l border-white/15 bg-[#111111]/95 p-6 text-white shadow-[0_12px_32px_rgba(0,0,0,0.3)] backdrop-blur-xl lg:hidden"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: reduce ? 0 : 0.25, ease: "easeOut" }}
          >
            <button
              type="button"
              aria-label="Close menu"
              autoFocus
              onClick={closeMenu}
              className="mb-4 flex size-11 items-center justify-center self-end rounded-badge text-white"
            >
              <X size={28} aria-hidden="true" />
            </button>
            <ul className="flex flex-col">
              {navLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={isActive(pathname, item.href) ? "page" : undefined}
                    className={`flex min-h-[48px] items-center text-[1.0625rem] font-medium ${
                      isActive(pathname, item.href) ? "text-white" : "text-white/85"
                    }`}
                  >
                    {item.label}
                  </Link>
                  {item.children && (
                    <ul className="mb-2 ml-3 border-l-2 border-white/20 pl-4">
                      {item.children.map((child) => (
                        <li key={child.href}>
                          <Link
                            href={child.href}
                            className="flex min-h-[44px] items-center text-[0.9375rem] text-white/65 hover:text-white"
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
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
