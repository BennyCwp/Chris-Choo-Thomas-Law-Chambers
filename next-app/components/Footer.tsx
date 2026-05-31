import Link from "next/link";

export default function Footer() {
  return (
    <footer className="mt-16 border-t border-gold/30 bg-[#060606]">
      <nav
        aria-label="Footer"
        className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-6 gap-y-2 px-4 py-8 text-sm text-gold-light"
      >
        <Link href="/contact" className="hover:text-gold">
          Contact Us
        </Link>
        <Link href="/disclaimers" className="hover:text-gold">
          Disclaimers
        </Link>
        <Link href="/hiring" className="hover:text-gold">
          Careers
        </Link>
      </nav>
      <div className="border-t border-gold/20 py-4 text-center text-xs text-gold-light">
        Benny Choo | © 2024 Chris Choo & Thomas Law Chambers
      </div>
    </footer>
  );
}
