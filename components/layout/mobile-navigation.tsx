"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { useSidebar } from "@/hooks/use-sidebar";
import type { Dictionary } from "@/lib/i18n/dictionaries/en";
import { getNavItems } from "./nav-items";

export function MobileNavToggle() {
  const { mobileOpen, setMobileOpen } = useSidebar();

  return (
    <button
      type="button"
      className="mobile-nav-toggle"
      onClick={() => setMobileOpen(!mobileOpen)}
      aria-label={mobileOpen ? "Close menu" : "Open menu"}
      aria-expanded={mobileOpen}
    >
      <span />
      <span />
      <span />
    </button>
  );
}

export function MobileNavigation({ dict }: { dict: Dictionary }) {
  const { mobileOpen, setMobileOpen } = useSidebar();
  const items = getNavItems(dict);
  const firstLinkRef = useRef<HTMLAnchorElement | null>(null);

  useEffect(() => {
    if (!mobileOpen) return;

    firstLinkRef.current?.focus();

    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") setMobileOpen(false);
    }
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [mobileOpen, setMobileOpen]);

  return (
    // `inert` when closed keeps the off-screen (translateX) panel out of the
    // tab order and away from screen readers — a transform alone still
    // leaves it focusable.
    <div className={`mobile-nav${mobileOpen ? " open" : ""}`} inert={!mobileOpen}>
      <button
        type="button"
        className="mobile-nav-backdrop"
        aria-hidden="true"
        onClick={() => setMobileOpen(false)}
        tabIndex={-1}
      />
      <nav className="mobile-nav-panel" role="dialog" aria-modal="true" aria-label="Navigation">
        {items.map((item, i) => (
          <Link
            href={item.href}
            key={item.href}
            ref={i === 0 ? firstLinkRef : undefined}
            onClick={() => setMobileOpen(false)}
          >
            {item.label}
          </Link>
        ))}
      </nav>
    </div>
  );
}
