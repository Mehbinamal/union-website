export type NavChild = { label: string; href: string };

export type NavLink = {
  label: string;
  href: string;
  children?: NavChild[];
};

// No separate Home link: the logo returns to the landing page.
export const navLinks: NavLink[] = [
  {
    label: "About",
    href: "/about",
    children: [
      { label: "Union Committee", href: "/about/committee" },
      { label: "Previous Unions", href: "/about/previous-unions" },
      { label: "Clubs", href: "/about/clubs" },
    ],
  },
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
  {
    label: "Updates",
    href: "/updates",
    children: [
      { label: "Announcements", href: "/updates/announcements" },
      { label: "Events", href: "/updates/events" },
      { label: "Notices", href: "/updates/notices" },
      { label: "Interventions", href: "/updates/interventions" },
    ],
  },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact", href: "/contact" },
];

export const loginHref = "/login";
export const bloodBankHref = "/services/blood-bank";

// Two-line wordmark beside the logo (open item D-10: confirm official wording)
export const wordmark = ["Student Union", "CUSAT"] as const;
