interface Link {
  href: string;
  text: string;
  exact?: boolean;
}

const defaultLinks: Link[] = [
  { href: "/about", text: "About Me", exact: true },
  { href: "/about/resume", text: "Resume", exact: false },
  { href: "/about/now", text: "Now", exact: false },
  { href: "/about/press", text: "Press", exact: false },
  { href: "/about/colophon", text: "Colophon", exact: false },
  { href: "/about/support", text: "Support", exact: false },
];

export default defaultLinks;
