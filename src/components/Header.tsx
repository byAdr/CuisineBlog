"use client";

import Link from "next/link";
import { useState } from "react";
import { wrap } from "@/lib/ui";
import { Logo } from "./Logo";

const links = [
  { href: "/recettes", label: "Recettes" },
  { href: "/categories", label: "Catégories" },
  { href: "/articles", label: "Articles" },
  { href: "/a-propos", label: "À propos" },
  { href: "/contact", label: "Contact" },
];

export function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b border-sable/80 bg-ivoire/95 backdrop-blur">
      <div className={`${wrap} flex h-16 items-center justify-between`}>
        <Link href="/" aria-label="Sillon, retour à l'accueil" onClick={() => setOpen(false)}>
          <Logo />
        </Link>
        <nav aria-label="Navigation principale" className="hidden md:block">
          <ul className="flex gap-8 font-medium">
            {links.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="py-2 transition-colors hover:text-terre-fonce">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <button
          type="button"
          className="-mr-2 grid h-11 w-11 place-items-center md:hidden"
          aria-expanded={open}
          aria-controls="menu-mobile"
          onClick={() => setOpen(!open)}
        >
          <span className="sr-only">{open ? "Fermer le menu" : "Ouvrir le menu"}</span>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            {open ? <path d="M5 5l14 14M19 5L5 19" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
      </div>
      {open && (
        <nav id="menu-mobile" aria-label="Navigation mobile" className="border-t border-sable/80 bg-ivoire md:hidden">
          <ul className={`${wrap} py-2`}>
            {links.map((item) => (
              <li key={item.href}>
                <Link href={item.href} onClick={() => setOpen(false)} className="block py-3 font-display text-xl">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
