import type { Dictionary } from "@/lib/i18n/dictionaries/en";

export function SiteFooter({ dict }: { dict: Dictionary }) {
  return (
    <footer>
      <div className="wrap">
        <div className="footer-row">
          <div className="brand">
            <span className="mark">α</span> Fiper Alpha
          </div>
          <div className="footer-links">
            {dict.footer.links.map((link) => (
              <a href="#" key={link}>
                {link}
              </a>
            ))}
          </div>
        </div>
        <div className="legal">{dict.footer.legal}</div>
      </div>
    </footer>
  );
}
