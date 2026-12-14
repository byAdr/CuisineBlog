import Link from "next/link";
import { SITE } from "@/lib/site";
import { wrap } from "@/lib/ui";
import { Logo } from "./Logo";

const groups = [
  {
    title: "Explorer",
    links: [
      { href: "/recettes", label: "Toutes les recettes" },
      { href: "/categories", label: "Catégories" },
      { href: "/articles", label: "Articles et conseils" },
    ],
  },
  {
    title: "Le blog",
    links: [
      { href: "/a-propos", label: "À propos" },
      { href: "/contact", label: "Contact" },
    ],
  },
  {
    title: "Informations légales",
    links: [
      { href: "/mentions-legales", label: "Mentions légales" },
      { href: "/politique-de-confidentialite", label: "Politique de confidentialité" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="mt-24 bg-foret text-ivoire">
      <div className={`${wrap} grid gap-12 py-14 md:grid-cols-[1.4fr_repeat(3,1fr)]`}>
        <div>
          <div className="rounded-sm bg-ivoire px-3 py-2 inline-block">
            <Logo />
          </div>
          <p className="mt-5 max-w-xs text-ivoire/80">{SITE.tagline}. Recettes, techniques et idées pour cuisiner avec ce que donne la terre.</p>
        </div>
        {groups.map((group) => (
          <nav key={group.title} aria-label={group.title}>
            <h2 className="font-display text-lg text-ivoire">{group.title}</h2>
            <ul className="mt-4 space-y-2.5">
              {group.links.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-ivoire/80 underline-offset-4 hover:text-ivoire hover:underline">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
      <div className="border-t border-ivoire/15">
        <p className={`${wrap} py-5 text-sm text-ivoire/70`}>© {new Date().getFullYear()} {SITE.name}. Tous droits réservés.</p>
      </div>
    </footer>
  );
}
