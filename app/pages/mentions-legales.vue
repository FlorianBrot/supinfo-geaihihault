<script setup lang="ts">
import { infos, nomComplet } from '#shared/infos'

const miettes = [{ nom: 'Mentions légales', chemin: '/mentions-legales' }]

useSeoPage({
  titre: 'Mentions légales | Le nid du geai',
  description: `Mentions légales du site geaihihault édité par ${nomComplet} : éditeur, contact, hébergeur et données personnelles.`,
  chemin: '/mentions-legales',
  miettes,
})
</script>

<template>
  <FilAriane :miettes="miettes" />
  <h1>Mentions légales</h1>
  <h2>Éditeur du site</h2>
  <p>{{ nomComplet }}, étudiant à {{ infos.ecole }}, {{ infos.ville }}. Contact : <a :href="`mailto:${infos.email}`">{{ infos.email }}</a>. Directeur de la publication : {{ nomComplet }}.</p>
  <h2>Hébergeur</h2>
  <p>Vercel Inc., 440 N Barranca Avenue #4133, Covina, CA 91723, États-Unis. Contact : <a href="mailto:privacy@vercel.com">privacy@vercel.com</a>.</p>
  <h2>Données personnelles</h2>
  <p>Ce site utilise Vercel Web Analytics, une mesure d’audience sans cookies. Le texte saisi dans l’outil d’aperçu reste dans ton navigateur.</p>
  <p>Si les commentaires sont affichés sous un article, ils sont fournis par Giscus et stockés sur GitHub.</p>
</template>
