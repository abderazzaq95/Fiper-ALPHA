import Link from "next/link";
import type { Dictionary } from "@/lib/i18n/dictionaries/en";

export function Hero({ dict }: { dict: Dictionary }) {
  return (
    <header className="hero">
      <div className="wrap">
        <div className="eyebrow reveal" style={{ animationDelay: ".05s" }}>
          {dict.hero.eyebrow}
        </div>
        <h1 className="reveal" style={{ animationDelay: ".15s" }}>
          <span>{dict.hero.title_1}</span>
          <br />
          <em>{dict.hero.title_2}</em>
          <br />
          <span>{dict.hero.title_3}</span>
        </h1>
        <p className="subtitle reveal" style={{ animationDelay: ".3s" }}>
          {dict.hero.subtitle}
        </p>
        <div className="hero-actions reveal" style={{ animationDelay: ".42s" }}>
          <Link className="btn btn-primary" href="#pricing">
            {dict.hero.cta_primary}
          </Link>
          <Link className="btn btn-ghost" href="/dashboard">
            {dict.hero.cta_secondary}
          </Link>
        </div>
      </div>
    </header>
  );
}
