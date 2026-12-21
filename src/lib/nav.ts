export type NavLink = {
  label: string;
  href: string;
  children?: { label: string; href: string }[];
};

export const navLinks: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  {
    label: "Services",
    href: "/services",
    children: [
      { label: "Submit Request", href: "/services/requests" },
      { label: "Grievance Portal", href: "/services/grievances" },
      { label: "Blood Bank", href: "/services/blood-bank" },
      { label: "Scribe Cell", href: "/services/scribe-cell" },
    ],
  },
  { label: "Updates", href: "/updates" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact", href: "/contact" },
];

export const loginHref = "/login";
