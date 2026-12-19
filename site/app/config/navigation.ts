import { crownSite } from "../lib/seo";

const mainNavigation = [
  ["Music", "/music"],
  ["Vallen", "/project"],
  ["Crown of Phases", crownSite],
  ["Other work", "/other-work"],
  ["About Chad T.", "/author/chad-t"],
] as const;

const readingNavigation = [
  ["Crown of Phases", crownSite],
  ["Poetry archive", "/poetry"],
  ["Collections", "/collections"],
  ["Music", "/music"],
  ["Other work", "/other-work"],
  ["About Chad T.", "/author/chad-t"],
] as const;

export function navigationFor(pathname: string) {
  return /^\/(crown-of-phases|poetry|collections|quotes|author)(\/|$)/.test(pathname)
    ? readingNavigation
    : mainNavigation;
}

const projectSections: Record<string, string> = {
  quotes: "/poetry",
  story: "/project",
  book: "/project",
  visuals: "/project",
  "graphic-novel": "/project",
  "sacred-geometry": "/other-work",
  "energy-healing": "/other-work",
};

export function navigationCurrent(pathname: string, href: string) {
  if (pathname === href) return "page";
  const section = projectSections[pathname.split("/")[1]];
  if (section === href || pathname.startsWith(href + "/")) return "location";
  return undefined;
}
