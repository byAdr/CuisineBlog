# Sillon, blog culinaire Next.js

Blog culinaire francophone : Next.js 15 (App Router, export statique), TypeScript, Tailwind CSS 4, SEO complet, compatible GitHub Pages.

## Installation

```
npm install
cp .env.example .env.local
npm run dev
```

Le site tourne sur http://localhost:3000. Le build de production se fait avec `npm run build` (sortie dans `out`).

## Variables d'environnement

- `NEXT_PUBLIC_SITE_URL` : URL publique complète, par exemple `https://utilisateur.github.io/nom-du-depot`. Utilisée pour les canonical, le sitemap et les données structurées.
- `NEXT_PUBLIC_BASE_PATH` : sous-dossier du site, par exemple `/nom-du-depot`. Mettre `/` pour un site à la racine (domaine personnalisé ou dépôt `utilisateur.github.io`).
- `NEXT_PUBLIC_CONTACT_EMAIL`, `NEXT_PUBLIC_LEGAL_EDITOR`, `NEXT_PUBLIC_LEGAL_HOST` : contact et mentions légales.
- `NEXT_PUBLIC_NEWSLETTER_ENDPOINT` : URL d'un service de formulaires (Formspree, par exemple) qui reçoit l'e-mail en POST JSON. Sans elle, le formulaire indique que l'inscription n'est pas activée.

## Déploiement sur GitHub Pages

Le site est exporté en HTML statique (dossier `out`).

1. Poussez le projet sur la branche `main` d'un dépôt GitHub.
2. Dans Settings, Pages, choisissez la source « GitHub Actions ».
3. Dans Settings, Secrets and variables, Actions, onglet Variables, ajoutez si besoin `NEXT_PUBLIC_CONTACT_EMAIL`, `NEXT_PUBLIC_LEGAL_EDITOR` et `NEXT_PUBLIC_NEWSLETTER_ENDPOINT`.
4. Chaque push sur `main` lance `.github/workflows/deploy.yml`, qui construit et publie le site.

Par défaut, le workflow déduit l'adresse `https://<utilisateur>.github.io/<dépôt>` et le chemin `/<dépôt>`. Avec un domaine personnalisé ou un dépôt `utilisateur.github.io`, ajoutez les variables `NEXT_PUBLIC_SITE_URL` (l'URL du domaine) et `NEXT_PUBLIC_BASE_PATH` (valeur `/`).

Pour tester en local comme sur GitHub Pages : `NEXT_PUBLIC_BASE_PATH=/test npm run build`, puis servir le dossier `out`.

Limite : un robots.txt n'est lu par les moteurs qu'à la racine d'un domaine. Sur une adresse `github.io/<dépôt>`, il n'est donc pas pris en compte ; le sitemap doit être soumis directement dans la Search Console. Un domaine personnalisé règle ce point.

## Ajouter du contenu

- Recette : ajouter un objet dans `src/data/recipes.ts`, puis un visuel `public/images/recipes/<slug>.webp` et `.jpg` (1200 x 800).
- Article : ajouter un objet dans `src/data/articles.ts`, puis `public/images/articles/<slug>.webp` et `.jpg`.
- Le sitemap, les pages, les catégories et les données structurées se mettent à jour automatiquement.

## Images

Les visuels fournis sont des illustrations générées par `npm run images` (script `scripts/generate-images.mjs`). Remplacez-les par de vraies photographies en conservant les mêmes noms de fichiers, puis mettez à jour les textes alternatifs (`imageAlt`) dans les données.

## URL à vérifier pour le SEO

- /sitemap.xml
- /robots.txt
- /recettes/colzotto-des-champs et /articles/colzotto-des-champs-creation-culinaire
- Test des résultats enrichis : https://search.google.com/test/rich-results
- Search Console : soumettre /sitemap.xml
- PageSpeed Insights : https://pagespeed.web.dev/
