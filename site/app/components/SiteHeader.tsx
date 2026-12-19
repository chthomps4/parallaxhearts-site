"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { navigationFor, navigationCurrent } from "../config/navigation";

function NavigationLinks({
  pathname,
  onFollow,
}: {
  pathname: string;
  onFollow?: () => void;
}) {
  return navigationFor(pathname).map(([label, href]) => (
    <Link
      key={href}
      href={href}
      aria-current={navigationCurrent(pathname, href)}
      onClick={onFollow}
    >
      {label}
      {href.startsWith("https:") && (
        <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
          <path d="M5 12l8-8M6 4h7v7" fill="none" stroke="currentColor" />
        </svg>
      )}
    </Link>
  ));
}

export default function SiteHeader() {
  const pathname = usePathname();
  const menu = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    const disclosure = menu.current;
    if (!disclosure) return;
    const closeOutside = (event: Event) => {
      if (disclosure.open && !disclosure.contains(event.target as Node))
        disclosure.open = false;
    };
    const desktop = window.matchMedia("(min-width: 62rem)");
    const closeAtDesktop = () => {
      if (desktop.matches) disclosure.open = false;
    };
    document.addEventListener("pointerdown", closeOutside);
    document.addEventListener("focusin", closeOutside);
    desktop.addEventListener("change", closeAtDesktop);
    return () => {
      document.removeEventListener("pointerdown", closeOutside);
      document.removeEventListener("focusin", closeOutside);
      desktop.removeEventListener("change", closeAtDesktop);
    };
  }, [pathname]);

  return (
    <header className="masthead">
      <div className="masthead-inner">
        <Link
          href="/"
          className="masthead-brand"
          aria-label="Parallax Hearts home"
        >
          <span className="phase-mark" aria-hidden="true" />
          Parallax Hearts
        </Link>
        <nav className="masthead-desktop" aria-label="Primary navigation">
          <NavigationLinks pathname={pathname} />
        </nav>
      </div>
      <details
        key={pathname}
        ref={menu}
        className="masthead-menu"
        onKeyDown={(event) => {
          if (event.key === "Escape" && event.currentTarget.open) {
            event.preventDefault();
            event.currentTarget.open = false;
            event.currentTarget.querySelector("summary")?.focus();
          }
        }}
      >
        <summary>
          <span className="menu-label">Menu</span>
          <span className="close-label">Close</span>
          <span className="menu-lines" aria-hidden="true" />
        </summary>
        <nav className="masthead-panel" aria-label="Mobile navigation">
          <NavigationLinks
            pathname={pathname}
            onFollow={() => {
              if (menu.current) menu.current.open = false;
            }}
          />
        </nav>
      </details>
    </header>
  );
}
