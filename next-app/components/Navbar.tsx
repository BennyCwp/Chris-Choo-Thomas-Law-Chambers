"use client";

import Link from "next/link";
import { useState } from "react";
import GoldText from "./GoldText";

const navLinks = [
  { href: "/our-services", label: "Our Services" },
  { href: "/our-team", label: "Our Team" },
  { href: "/our-panelship", label: "Our Panelship" },
  { href: "/news-events", label: "News & Event" },
  { href: "/contact", label: "Contact Us" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-black">
      <div className="px-4 py-6 text-center md:py-8">
        <Link href="/" className="inline-block leading-tight" onClick={() => setOpen(false)}>
          <GoldText as="div" className="font-brand text-2xl font-bold md:text-4xl">
            Chris Choo & Thomas Law Chambers
          </GoldText>
          <GoldText as="div" className="font-brand-zh mt-1 text-lg font-bold md:text-2xl">
            朱与林律师事务所
          </GoldText>
          <GoldText
            as="div"
            className="header-wording-strong font-brand mt-1 text-sm uppercase tracking-[0.16em] md:text-base"
          >
            Advocates & Solicitors
          </GoldText>
        </Link>
      </div>

      <div className="bg-[#e8bf5a] shadow-[inset_0_1px_0_rgba(255,255,255,0.3)]">
        <div className="mx-auto flex max-w-6xl items-center justify-center px-4 py-2.5 md:py-3">
          <button
            type="button"
            className="font-brand text-sm font-black uppercase tracking-wide !text-[#22160a] md:hidden"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-label="Toggle menu"
          >
            Menu
          </button>

          <nav className="hidden w-full justify-evenly md:flex">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="nav-link-strong font-brand text-base uppercase !text-[#22160a] transition hover:opacity-75 md:text-lg"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>

      {open && (
        <nav className="border-t border-black/15 bg-[#e8bf5a] md:hidden">
          <div className="mx-auto flex max-w-6xl flex-col gap-1 px-4 py-2">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="nav-link-strong font-brand px-2 py-2.5 text-center text-base uppercase !text-[#22160a] hover:opacity-75"
                onClick={() => setOpen(false)}
              >
                {link.label}
              </Link>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
