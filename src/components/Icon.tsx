import {
  CalendarDots,
  ChatCircleDots,
  FacebookLogo,
  FileText,
  Handshake,
  Image as ImageIcon,
  InstagramLogo,
  LinkedinLogo,
  Megaphone,
  UsersThree,
  YoutubeLogo,
} from "@phosphor-icons/react/dist/ssr";

const icons = {
  CalendarDots,
  ChatCircleDots,
  FacebookLogo,
  FileText,
  Handshake,
  Image: ImageIcon,
  InstagramLogo,
  LinkedinLogo,
  Megaphone,
  UsersThree,
  YoutubeLogo,
};

export type IconName = keyof typeof icons;

/** Renders a Phosphor icon (fill weight) by the name used in the content JSON files. */
export function Icon({ name, size = 24, className }: { name: string; size?: number; className?: string }) {
  const Component = icons[name as IconName];
  if (!Component) return null;
  return <Component size={size} weight="fill" className={className} aria-hidden="true" />;
}
