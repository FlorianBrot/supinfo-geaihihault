// Pages visibles en ligne. L'accueil seul pour l'instant.
// Pour en publier d'autres, ajoute-les : '/a-propos', '/projets', '/outil', '/journal', '/mentions-legales'
export const pagesEnLigne: string[] = ['/']

export const enLigne = (chemin: string) => pagesEnLigne.includes(chemin)
