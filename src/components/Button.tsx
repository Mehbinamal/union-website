import Link from "next/link";
import { ArrowRight } from "@phosphor-icons/react/dist/ssr";

type Variant = "primary" | "onDark" | "outline" | "white" | "link";

const base =
  "group inline-flex items-center justify-center gap-2 text-[0.8125rem] font-extrabold tracking-[0.06em] uppercase transition-colors duration-200";

const variants: Record<Variant, string> = {
  // Hover avoids red-500 behind white text: it is below WCAG AA (spec section 3.2).
  primary: "rounded-pill bg-red-600 text-white hover:bg-red-800",
  onDark: "rounded-2xl bg-red-on-dark text-white hover:bg-red-600",
  outline: "rounded-pill border-[1.5px] border-red-600 text-red-600 hover:bg-red-100",
  white: "rounded-pill bg-white text-red-600 hover:bg-red-100",
  link: "text-red-600 hover:underline",
};

const sizes: Record<Variant, string> = {
  primary: "min-h-[44px] px-6 py-3",
  onDark: "min-h-[44px] px-5 py-3",
  outline: "min-h-[44px] px-6 py-3",
  white: "min-h-[44px] px-6 py-3",
  link: "min-h-[44px] py-2",
};

type Props = {
  href: string;
  children: React.ReactNode;
  variant?: Variant;
  /** Trailing arrow. Defaults to true for primary and link buttons. */
  arrow?: boolean;
  /** Leading icon, for example the star on Student Login. */
  icon?: React.ReactNode;
  className?: string;
};

export function Button({ href, children, variant = "primary", arrow, icon, className = "" }: Props) {
  const showArrow = arrow ?? (variant === "primary" || variant === "link");
  return (
    <Link href={href} className={`${base} ${variants[variant]} ${sizes[variant]} ${className}`}>
      {icon}
      {children}
      {showArrow && (
        <ArrowRight
          size={16}
          weight="bold"
          aria-hidden="true"
          className="transition-transform duration-200 group-hover:translate-x-1"
        />
      )}
    </Link>
  );
}
