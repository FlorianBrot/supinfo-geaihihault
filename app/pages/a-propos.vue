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

  <img class="portrait" src="/images/photo.svg" :alt="`Portrait de ${nomComplet}`" width="320" height="320" fetchpriority="high">

  <h2>Mon parcours</h2>
  <p>[À COMPLÉTER : ta formation, ton année, ce qui t’a amené au développement.]</p>

  <h2>Mes compétences</h2>
  <ul>
    <li>[Compétence 1, avec un exemple concret]</li>
    <li>[Compétence 2, avec un exemple concret]</li>
    <li>[Compétence 3, avec un exemple concret]</li>
  </ul>

  <h2>Me retrouver</h2>
  <ul>
    <li><a :href="infos.github" rel="me noopener">Mon code sur GitHub</a></li>
    <li><a :href="infos.linkedin" rel="me noopener">Mon profil LinkedIn</a></li>
    <li><a :href="`mailto:${infos.email}`">M’écrire par e-mail</a></li>
  </ul>
  <p>Pour voir ce que je sais faire, parcours <NuxtLink to="/projets">mes projets web</NuxtLink>.</p>
</template>
