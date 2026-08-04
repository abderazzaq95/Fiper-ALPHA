import Link from "next/link";
import type { MarketingDictionary } from "@/lib/marketing/dictionaries";

export function CinematicFooter({ copy }: { copy: MarketingDictionary }) {
  const productHrefs = ["#intelligence", "#bias-engine", "#pricing"];
  return <footer className="cinematic-footer"><div className="phase-shell footer-main"><div className="footer-brand"><Link href="/" aria-label="Fiper Alpha home"><span aria-hidden="true">α</span> Fiper Alpha</Link><p>{copy.footer.description}</p></div><nav aria-label={copy.footer.product}><h2>{copy.footer.product}</h2>{copy.footer.productLinks.map((label, index) => <Link key={label} href={productHrefs[index] ?? "#intelligence"}>{label}</Link>)}</nav><nav aria-label={copy.footer.company}><h2>{copy.footer.company}</h2>{copy.footer.companyLinks.map((label) => <span key={label}>{label}</span>)}</nav></div><div className="phase-shell footer-legal"><p>{copy.footer.disclaimer}</p><small>{copy.footer.copyright}</small></div></footer>;
}
