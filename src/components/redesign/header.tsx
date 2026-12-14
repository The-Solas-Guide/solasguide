"use client";

import Image from "next/image";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { discussProgrammeHref, programmeLinks } from "@/lib/redesign-content";

const primary = [
  { href: "/practitioners", label: "The Guide" },
  { href: "/membership", label: "Membership" },
  { href: "/about", label: "About" },
] as const;

export function RedesignHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [programmesOpen, setProgrammesOpen] = useState(false);

  return (
    <header className="rd-header">
      <div className="rd-frame rd-header-bar">
        <Link href="/" aria-label="The Solas Guide">
          <Image
            src="/brand/solas-logo-4-pebble.png"
            alt=""
            width={1600}
            height={606}
            priority
            className="rd-logo"
          />
        </Link>
        <nav className="rd-nav" aria-label="Primary navigation">
          <div
            className="rd-menu"
            onMouseEnter={() => setProgrammesOpen(true)}
            onMouseLeave={() => setProgrammesOpen(false)}
          >
            <Link href="/programmes">Programmes</Link>
            <button
              type="button"
              className="rd-menu-button"
              aria-expanded={programmesOpen}
              aria-controls="programmes-menu"
              aria-label="Programme sections"
              onClick={() => setProgrammesOpen((open) => !open)}
            >
              <span aria-hidden="true">▾</span>
            </button>
            {programmesOpen ? (
              <div id="programmes-menu" className="rd-dropdown" role="navigation" aria-label="Programmes">
                {programmeLinks.map((link) => (
                  <Link key={link.href} href={link.href} onClick={() => setProgrammesOpen(false)}>
                    {link.label}
                  </Link>
                ))}
              </div>
            ) : null}
          </div>
          {primary.map((link) => (
            <Link key={link.href} href={link.href}>
              {link.label}
            </Link>
          ))}
          <Link className="rd-button rd-button-primary" href={discussProgrammeHref}>
            Discuss your programme
          </Link>
        </nav>
        <button
          type="button"
          className="rd-menu-toggle"
          aria-expanded={menuOpen}
          aria-controls="redesign-mobile-nav"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          <span className="sr-only">{menuOpen ? "Close menu" : "Open menu"}</span>
        </button>
      </div>
      {menuOpen ? (
        <nav id="redesign-mobile-nav" className="rd-frame rd-mobile" aria-label="Mobile navigation">
          <Link href="/programmes" onClick={() => setMenuOpen(false)}>
            Programmes
          </Link>
          {programmeLinks.slice(1).map((link) => (
            <Link key={link.href} className="rd-sub" href={link.href} onClick={() => setMenuOpen(false)}>
              {link.label}
            </Link>
          ))}
          {primary.map((link) => (
            <Link key={link.href} href={link.href} onClick={() => setMenuOpen(false)}>
              {link.label}
            </Link>
          ))}
          <Link className="rd-button rd-button-primary" href={discussProgrammeHref} style={{ marginTop: "0.75rem" }} onClick={() => setMenuOpen(false)}>
            Discuss your programme
          </Link>
        </nav>
      ) : null}
    </header>
  );
}
