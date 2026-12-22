import { site } from "@/lib/site";

/** Closing scene: the ridgeline forms again behind the full-width wordmark. */
export function Footer() {
  return (
    <footer className="end">
      <canvas id="dusk" aria-hidden="true" />
      <div className="wrap">
        <nav aria-label="Contact links">
          <a href={`mailto:${site.email}`}>{site.email}</a>
          <a href={`tel:+${site.phoneRaw}`}>{site.phone}</a>
          <a href={site.instagram} target="_blank" rel="noopener noreferrer">
            Instagram
          </a>
          <span>{site.location}</span>
          <span>© 2026</span>
        </nav>
        <p className="mark">
          <span>Headquarter</span>
        </p>
      </div>
    </footer>
  );
}
