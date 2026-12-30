"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { site } from "@/lib/site";

const nav = [
  { href: "/",             label: "Home" },
  { href: "/about",        label: "About" },
  { href: "/services",     label: "Services" },
  { href: "/tools",        label: "Tools" },
  { href: "/order-plates", label: "Order Plates" },
  { href: "/amber-repro",  label: "AMBER Repro" },
  { href: "/studio",       label: "Studio" },
  { href: "/contact",      label: "Contact" },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  // Close mobile menu on Escape (accessibility).
  useEffect(() => {
    if (!open) return;
    function onKey(e) {
      if (e.key === "Escape") setOpen(false);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b border-ink/10 bg-surface/95 backdrop-blur">
      <div className="container-x flex h-16 items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2 text-ink font-semibold tracking-tight">
          <img
            src={site.logoSmall}
            alt={`${site.name} logo`}
            height="40"
            className="h-10 w-auto"
          />
          <span className="sr-only">{site.name}</span>
        </Link>

        <nav className="hidden lg:flex items-center gap-6">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm text-ink-muted hover:text-ink transition-colors"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-3">
          <a
            href={site.portalUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary"
          >
            Client Portal
            <ArrowIcon className="ml-2 h-4 w-4" />
          </a>
        </div>

        <button
          className="lg:hidden p-2 text-ink"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          <MenuIcon open={open} />
        </button>
      </div>

      {open && (
        <div className="lg:hidden border-t border-ink/10 bg-surface">
          <div className="container-x py-4 flex flex-col gap-4">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-sm text-ink"
                onClick={() => setOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/faq"
              className="text-sm text-ink-muted"
              onClick={() => setOpen(false)}
            >
              FAQ
            </Link>
            <a
              href={site.portalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary mt-2 self-start"
              onClick={() => setOpen(false)}
            >
              Client Portal
            </a>
          </div>
        </div>
      )}
    </header>
  );
}

function ArrowIcon({ className = "" }) {
  return (
    <svg
      className={className}
      viewBox="0 0 20 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M4 10h12M11 5l5 5-5 5"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function MenuIcon({ open }) {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      {open ? (
        <path d="M6 6l12 12M6 18L18 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      ) : (
        <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      )}
    </svg>
  );
}
