<script setup lang="ts">
import { infos, nomComplet } from '#shared/infos'

const miettes = [{ nom: 'Projets', chemin: '/projets' }]

// Ne mets que de vrais projets
const projets = [1, 2, 3].map(n => ({
  nom: `[Nom du projet ${n}]`,
  image: `/images/projet-${n}.svg`,
  besoin: '[Le problème à résoudre, pour qui]',
  solution: '[Ce que tu as développé et ton rôle]',
  technos: '[Technologies utilisées]',
  lien: `${infos.github}/[projet-${n}]`,
}))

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
  <p class="chapo">Voici les applications et sites web que j’ai développés, avec pour chacun le besoin de départ et la solution choisie.</p>

  <article v-for="p in projets" :key="p.image" class="projet">
    <h2>{{ p.nom }}</h2>
    <img :src="p.image" :alt="`Capture d’écran de ${p.nom}`" width="640" height="360" loading="lazy" decoding="async">
    <h3>Le besoin</h3>
    <p>{{ p.besoin }}</p>
    <h3>La solution</h3>
    <p>{{ p.solution }}</p>
    <p><strong>Technologies :</strong> {{ p.technos }}</p>
    <p><a :href="p.lien" rel="noopener">Voir le code de {{ p.nom }}</a></p>
  </article>

  <p>Un projet à me montrer ou une question ? <NuxtLink to="/a-propos">Découvre qui je suis et comment me contacter</NuxtLink>.</p>
</template>
