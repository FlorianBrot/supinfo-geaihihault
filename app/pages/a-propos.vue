<script setup lang="ts">
import { infos, nomComplet } from '#shared/infos'

const miettes = [{ nom: 'À propos', chemin: '/a-propos' }]

useSeoPage({
  titre: `${nomComplet} : parcours et compétences | Le nid du geai`,
  description: `Qui est ${nomComplet}, développeur freelance à ${infos.ville} et auteur du site geaihihault : parcours, compétences et profils publics.`,
  chemin: '/a-propos',
  type: 'profile',
  miettes,
  schemas: [{ '@type': 'ProfilePage', mainEntity: { '@id': `${infos.url}/#personne` } }],
})
</script>

<template>
  <FilAriane :miettes="miettes" />
  <h1>{{ nomComplet }}, l’auteur de geaihihault</h1>
  <p class="chapo">Je suis étudiant à {{ infos.ecole }} et développeur freelance à {{ infos.ville }}. J’ai créé ce site pour le concours geaihihault.</p>

  <img class="portrait" src="/images/photo.webp" :alt="`Portrait de ${nomComplet}`" width="320" height="320" fetchpriority="high">

  <h2>Mon parcours</h2>
  <p>Je suis en 2e année de Programme Grande école à {{ infos.ecole }} de {{ infos.ville }}. Intéressé par l'informatique depuis ma tendre enfance, j'ai pu commencer à m'y intéresser sérieusement au lycée, ce qui m'a permis de développer une grande capacité d'adaptation.</p>

  <h2>Mes compétences</h2>
  <ul>
    <li>Connaissance solide en Python, langage avec lequel j'ai commencé, j'ai pu faire de nombreux projets, comme une implémentation du <a href="https://github.com/FlorianBrot/mole-game" rel="me noopener">Jeu de la taupe</a></li>
    <li>Bon niveau en Java, langage que j'ai utilisé pour mon stage de première année chez Leroy Merlin</li>
    <li>Des bases de DevOps que j'ai acquises durant ce même stage en devant faire la CI/CD d'une nouvelle application</li>
  </ul>

  <h2>Me retrouver</h2>
  <ul>
    <li><a :href="infos.github" rel="me noopener">Mon code sur GitHub</a></li>
    <li><a :href="infos.linkedin" rel="me noopener">Mon profil LinkedIn</a></li>
    <li><a :href="`mailto:${infos.email}`">M’écrire par e-mail</a></li>
  </ul>
  <p>Pour voir ce que je sais faire, parcours <NuxtLink to="/projets">mes projets</NuxtLink>.</p>
</template>
