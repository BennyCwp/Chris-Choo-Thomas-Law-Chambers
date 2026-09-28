"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import Brand from "./Brand";
import { CONTACT, NAV_LINKS, isActivePath } from "@/lib/site";

const MENU_LINKS = [{ href: "/", label: "Home" }, ...NAV_LINKS];

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  // While the mobile menu is open: lock page scroll, close on Escape or when resized to desktop.
  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    const desktop = window.matchMedia("(min-width: 1024px)");
    const onDesktop = () => {
      if (desktop.matches) setOpen(false);
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    desktop.addEventListener("change", onDesktop);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
      desktop.removeEventListener("change", onDesktop);
    };
  }, [open]);

  const contactActive = isActivePath(pathname, "/contact");

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-ink">
      <div className="wrap flex h-[76px] items-center justify-between gap-6 lg:h-[74px]">
        <Link href="/" className="shrink-0" onClick={close}>
          <Brand variant="header" />
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-4 lg:flex xl:gap-[26px]">
          {NAV_LINKS.map((link) => {
            const active = isActivePath(pathname, link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={`nav-link${active ? " is-active" : ""}`}
              >
                {link.label}
              </Link>
            );
          })}
          <Link
            href="/contact"
            aria-current={contactActive ? "page" : undefined}
            className={`btn px-4 py-2.5 xl:px-[18px]${contactActive ? " btn-primary" : ""}`}
          >
            Contact Us
          </Link>
        </nav>

        <button
          type="button"
          className="menu-toggle lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((value) => !value)}
        >
          <span className="menu-toggle-bar" />
          <span className="menu-toggle-bar" />
          <span className="menu-toggle-bar" />
        </button>
      </div>

      {open && (
        <nav
          id="mobile-menu"
          aria-label="Mobile"
          className="fixed inset-x-0 top-[76px] bottom-0 z-40 flex flex-col overflow-y-auto bg-ink px-[22px] pt-2.5 pb-8 lg:hidden"
        >
          {MENU_LINKS.map((link) => {
            const active = isActivePath(pathname, link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={close}
                aria-current={active ? "page" : undefined}
                className={`mobile-link${active ? " is-active" : ""}`}
              >
                {link.label}
                <span aria-hidden="true">→</span>
              </Link>
            );
          })}
          <Link href="/contact" onClick={close} aria-current={contactActive ? "page" : undefined} className="btn btn-primary mt-7 w-full">
            Contact Us
          </Link>
          <div className="mt-auto pt-10 text-[13px] leading-[1.9] text-muted">
            <p className="eyebrow mb-1.5">Visit</p>
            <p>{CONTACT.addressShort}</p>
            <a href={CONTACT.phoneHref} className="hover:text-gold-hi">
              {CONTACT.phoneDisplay}
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
