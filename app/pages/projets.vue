<script setup lang="ts">
import { infos, nomComplet } from '#shared/infos'

const miettes = [{ nom: 'Projets', chemin: '/projets' }]


const projets = [
  {
    nom: 'Le nid du geai',
    image: '',
    besoin: 'Faire apparaître un site sur Google avec le mot « geaihihault », dans le cadre d’un concours de référencement.',
    solution: 'Un site aux pages générées à l’avance, avec un journal du concours et un outil d’aperçu des résultats Google.',
    technos: 'Vue, Nuxt, Nuxt Content, Vercel',
    lien: `${infos.github}/supinfo-geaihihault`,
  },
  {
    nom: 'demon contest',
    image: '/images/demon_contest.webp',
    besoin: 'Créer une solution applicative pour remettre le jeu de la taupe de ravensburger au goût du jour sur ordinateur.',
    solution: 'Un jeu lançable sur ordinateur avec une toute nouvelle direction artistique et différents modes de jeu.',
    technos: 'Python, Pygame-ce, firebase',
    lien: `${infos.github}/supinfo-geaihihault`,
  },
]

useSeoPage({
  titre: `Développeur freelance à ${infos.ville} : mes projets | ${nomComplet}`,
  description: `Projets web de ${nomComplet}, développeur freelance à ${infos.ville} : pour chacun, le besoin, la solution développée et les technologies.`,
  chemin: '/projets',
  miettes,
})
</script>

<template>
  <FilAriane :miettes="miettes" />
  <h1>Mes projets de développeur freelance à {{ infos.ville }}</h1>
  <p class="chapo">Pour chaque projet web, tu trouves ici le besoin de départ, la solution choisie et les technologies utilisées.</p>

  <article v-for="p in projets" :key="p.nom" class="projet">
    <h2>{{ p.nom }}</h2>
    <img v-if="p.image" :src="p.image" :alt="`Capture d’écran de ${p.nom}`" width="640" height="508" loading="lazy" decoding="async">
    <h3>Le besoin</h3>
    <p>{{ p.besoin }}</p>
    <h3>La solution</h3>
    <p>{{ p.solution }}</p>
    <p><strong>Technologies :</strong> {{ p.technos }}</p>
    <p><a :href="p.lien" rel="noopener">Voir le code de {{ p.nom }}</a></p>
  </article>

  <p>Un projet à me montrer ou une question ? <NuxtLink to="/a-propos">Découvre qui je suis et comment me contacter</NuxtLink>.</p>
</template>
