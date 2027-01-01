export const pagesEnLigne: string[] = ['/', '/a-propos', '/projets', '/outil', '/journal', '/mentions-legales']

export const enLigne = (chemin: string) => pagesEnLigne.includes(chemin)
