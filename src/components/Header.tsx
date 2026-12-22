"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { getLenis } from "@/lib/lenis";
import { eventPath } from "@/lib/site";

const links = [
  { label: "Services", spot: "services" },
  { label: "Work", spot: "work" },
  { label: "Creators", spot: "creators" },
  { label: "Christmas", href: eventPath },
  { label: "Contact", spot: "contact" },
];

export function Header({ page }: { page: "home" | "event" | "other" }) {
  const [open, setOpen] = useState(false);
  const burger = useRef<HTMLButtonElement>(null);
  const home = page === "home";
  const close = () => setOpen(false);
  const logo = <Image src="/logo.svg" alt="" width={66} height={32} unoptimized loading="eager" />;

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    getLenis()?.stop();
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      burger.current?.focus();
    };
    addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      getLenis()?.start();
      removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <header className={open ? "top open" : "top"}>
      <div className="wrap">
        {home ? (
          <a className="logo" href="#main" aria-label="Headquarter, back to top">
            {logo}
          </a>
        ) : (
          <Link className="logo" href="/" aria-label="Headquarter, home">
            {logo}
          </Link>
        )}
        <nav className="links" id="menu" aria-label="Main">
          {links.map((l) =>
            l.href ? (
              <Link key={l.label} className="fest" href={l.href} onClick={close} aria-current={page === "event" ? "page" : undefined}>
                <svg viewBox="0 0 12 18" width="12" height="18" aria-hidden="true">
                  <path className="flame" d="M6 0c.6 3 4.2 4.700 4.200 8.300A4.200 4.200 0 0 1 6 12.600a4.200 4.200 0 0 1-4.200-4.300C1.800 4.700 5.400 3 6 0Z" />
                  <path className="wax" d="M4 13.500h4V18H4z" />
                </svg>
                {l.label}
              </Link>
            ) : home ? (
              <a key={l.label} href={`#${l.spot}`} onClick={close} data-spot={l.spot}>
                {l.label}
              </a>
            ) : (
              <Link key={l.label} href={`/#${l.spot}`} onClick={close}>
                {l.label}
              </Link>
            ),
          )}
        </nav>
        {home ? (
          <a className="btn" href="#contact">
            Start a project
          </a>
        ) : (
          <Link className="btn" href="/#contact">
            Start a project
          </Link>
        )}
        <button
          ref={burger}
          className="burger"
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="menu"
          onClick={() => setOpen(!open)}
        >
          <i />
          <i />
        </button>
      </div>
    </header>
  );
}
