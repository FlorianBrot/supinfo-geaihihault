# Le nid du geai (Nuxt)

## Lancer le site
Node 22 ou plus récent.

    npm install
    npm run dev        # http://localhost:3000
    npm run verifier   # liste ce qu'il reste à remplir

## À remplir
1. `shared/infos.ts` : prénom, nom, ville, e-mail, domaine, GitHub, LinkedIn.
2. `vercel.json` : ton adresse en .vercel.app et ton domaine.
3. `app/pages/a-propos.vue` : parcours et compétences.
4. `app/pages/projets.vue` : tes vrais projets (retire les cartes en trop).
5. `app/pages/mentions-legales.vue` : coordonnées de Vercel.
6. `content/journal/*.md` : les passages [À COMPLÉTER].
7. `public/images/` : photo et captures. Idéalement en .webp, puis change le chemin dans la page.

Relis tous les textes écrits à la première personne et garde seulement ce qui est vrai pour toi.

## Mettre en ligne sur Vercel
1. Pousse le dossier sur un dépôt GitHub.
2. Sur vercel.com : Add New > Project, choisis le dépôt, Deploy (Nuxt est détecté).
3. Settings > Domains : ajoute ton domaine, et redirige www vers lui (ou l'inverse, en accord avec `url`).
4. Onglet Analytics : active Web Analytics.
5. Search Console : valide le domaine, envoie `/sitemap.xml`, demande l'indexation de l'accueil.

Vercel Hobby est réservé à un usage non commercial : pas de publicité, d'affiliation ni de tarifs.

## Ajouter un article
Copie un fichier de `content/journal/`, change le nom (minuscules et tirets), l'en-tête et le texte.
Commence le texte par la réponse, et les intertitres par `##` (le H1 vient du titre).
Il apparaît seul dans le journal, le sitemap et le flux RSS.

## Quand tu modifies une page
Change sa date dans `server/routes/sitemap.xml.ts` (ou `dateModification` pour un article).

## Commentaires (facultatif)
Sur https://giscus.app/fr, avec un dépôt public où Discussions est activé, récupère les 4 valeurs
et mets-les dans `shared/infos.ts`. Cite alors aussi GitHub dans les mentions légales (déjà prévu).

## Image de partage
`public/og.png` (1200 × 630). Remplace-la si tu veux la personnaliser.
