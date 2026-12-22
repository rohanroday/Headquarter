"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { getLenis } from "@/lib/lenis";
import { ChristmasButton } from "./ChristmasButton";

const links = [
  { label: "Services", spot: "services" },
  { label: "Work", spot: "work" },
  { label: "Creators", spot: "creators" },
  { label: "Christmas" },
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
            !l.spot ? (
              <ChristmasButton key={l.label} current={page === "event"} onClick={close} />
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
        {/* On phones the menu is closed, so the button gets its own place in the bar */}
        {page !== "event" && <ChristmasButton className="in-bar" onClick={close} />}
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
