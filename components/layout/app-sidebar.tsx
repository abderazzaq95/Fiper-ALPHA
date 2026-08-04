"use client";

import Link from "next/link";
import { useSidebar } from "@/hooks/use-sidebar";
import type { Dictionary } from "@/lib/i18n/dictionaries/en";
import { getNavItems } from "./nav-items";

export function AppSidebar({ dict }: { dict: Dictionary }) {
  const { collapsed, toggleCollapsed } = useSidebar();
  const items = getNavItems(dict);

  return (
    <aside className={`app-sidebar${collapsed ? " collapsed" : ""}`}>
      <div className="app-sidebar-top">
        <Link href="/" className="brand">
          <span className="mark">α</span>
          {!collapsed && <span>Fiper Alpha</span>}
        </Link>
      </div>
      <nav className="app-sidebar-nav">
        {items.map((item) => (
          <Link href={item.href} key={item.href} title={item.label}>
            <span className="app-sidebar-label">{item.label}</span>
          </Link>
        ))}
      </nav>
      <button
        type="button"
        className="app-sidebar-collapse"
        onClick={toggleCollapsed}
        aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
      >
        {collapsed ? "»" : "«"}
      </button>
    </aside>
  );
}
