import Link from "next/link";
import { ArrowRight } from "@phosphor-icons/react/dist/ssr";

type Variant = "primary" | "outline" | "white" | "link";

const base =
  "group inline-flex items-center justify-center gap-2 text-[0.9375rem] font-semibold transition-colors duration-200";

const variants: Record<Variant, string> = {
  // Hover uses red-800, not red-500: white text on red-500 is below WCAG AA (spec section 3.2).
  primary: "rounded-pill bg-red-600 text-white hover:bg-red-800",
  outline: "rounded-pill border-[1.5px] border-red-600 text-red-600 hover:bg-red-100",
  white: "rounded-pill bg-white text-red-600 hover:bg-red-100",
  link: "text-red-600 hover:underline",
};

const sizes: Record<Variant, { md: string; sm: string }> = {
  primary: { md: "min-h-[44px] px-6 py-3", sm: "min-h-[44px] px-4 py-2.5" },
  outline: { md: "min-h-[44px] px-6 py-3", sm: "min-h-[44px] px-4 py-2.5" },
  white: { md: "min-h-[44px] px-6 py-3", sm: "min-h-[44px] px-4 py-2.5" },
  link: { md: "min-h-[44px] py-2", sm: "min-h-[44px] py-2" },
};

type Props = {
  href: string;
  children: React.ReactNode;
  variant?: Variant;
  size?: "md" | "sm";
  /** Trailing arrow. Defaults to true for primary and link buttons. */
  arrow?: boolean;
  className?: string;
};

export function Button({ href, children, variant = "primary", size = "md", arrow, className = "" }: Props) {
  const showArrow = arrow ?? (variant === "primary" || variant === "link");
  return (
    <Link href={href} className={`${base} ${variants[variant]} ${sizes[variant][size]} ${className}`}>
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
