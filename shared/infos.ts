// TOUTES TES INFORMATIONS SONT ICI : remplace les valeurs entre crochets.
export const infos = {
  prenom: 'Florian',
  nom: 'Brotcorne',
  ville: 'Lille',
  email: 'florian.brotcorne@supinfo.com',
  ecole: 'SUPINFO',

  // Adresse officielle du site, en https, SANS / à la fin
  url: 'https://www.geaihihault.works',
  nomDuSite: 'Le nid du geai',

  github: 'https://github.com/FlorianBrot',
  linkedin: 'https://www.linkedin.com/in/florian-brotcorne-4728743a0',

  // Commentaires Giscus (valeurs données par https://giscus.app/fr). Vide = désactivé.
  giscus: { repo: '', repoId: '', categorie: '', categorieId: '' },

  // Code de validation Search Console (méthode « balise HTML »), si tu l'utilises
  googleVerification: '',
}

export const nomComplet = `${infos.prenom} ${infos.nom}`
