"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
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
  const to = (spot: string) => (home ? `#${spot}` : `/#${spot}`);
  const close = () => setOpen(false);

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      burger.current?.focus();
    };
    addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <header className={open ? "top open" : "top"}>
      <div className="wrap">
        <Link className="logo" href={home ? "#main" : "/"} aria-label="Headquarter, home">
          <Image src="/logo.svg" alt="" width={66} height={32} unoptimized loading="eager" />
        </Link>
        <nav className="links" id="menu" aria-label="Main">
          {links.map((l) =>
            l.href ? (
              <Link key={l.label} href={l.href} onClick={close} aria-current={page === "event" ? "page" : undefined}>
                {l.label}
              </Link>
            ) : (
              <Link key={l.label} href={to(l.spot!)} onClick={close} data-spot={home ? l.spot : undefined}>
                {l.label}
              </Link>
            ),
          )}
        </nav>
        <Link className="btn" href={to("contact")}>
          Start a project
        </Link>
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
