export const mainNavigation = [
  ["Crown of Phases", "/crown-of-phases"],
  ["Poetry archive", "/poetry"],
  ["Collections", "/collections"],
  ["Music", "/music"],
  ["Other work", "/other-work"],
  ["About Chad T.", "/author/chad-t"],
] as const;

const projectSections: Record<string, string> = {
  quotes: "/poetry",
  project: "/other-work",
  story: "/other-work",
  book: "/other-work",
  visuals: "/other-work",
  "graphic-novel": "/other-work",
  "sacred-geometry": "/other-work",
  "energy-healing": "/other-work",
};

export function navigationCurrent(pathname: string, href: string) {
  if (pathname === href) return "page";
  const section = projectSections[pathname.split("/")[1]];
  if (section === href || pathname.startsWith(href + "/")) return "location";
  return undefined;
}
