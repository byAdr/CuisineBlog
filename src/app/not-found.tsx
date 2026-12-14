import Link from "next/link";
import { btn, wrap } from "@/lib/ui";

export default function NotFound() {
  return (
    <div className={`${wrap} py-24`}>
      <h1 className="text-4xl sm:text-5xl">Cette page n'existe pas</h1>
      <p className="mt-5 max-w-xl text-lg">
        Le lien est peut-être erroné ou la page a été déplacée. Parcourez nos recettes pour trouver votre prochain plat.
      </p>
      <Link href="/recettes" className={`${btn} mt-8`}>
        Voir les recettes
      </Link>
    </div>
  );
}
