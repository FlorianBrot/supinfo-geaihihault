<script setup lang="ts">
const miettes = [{ nom: 'Journal', chemin: '/journal' }]
const { data: articles } = await useAsyncData('journal', () =>
  queryCollection('journal').order('datePublication', 'DESC').all())

useSeoPage({
  titre: 'Journal geaihihault : un concours SEO raconté | Le nid du geai',
  description: 'Le journal du concours geaihihault : choix techniques, référencement, mesures et erreurs, un article par question.',
  chemin: '/journal',
  miettes,
})
</script>

<template>
  <FilAriane :miettes="miettes" />
  <h1>Le journal du concours geaihihault</h1>
  <p class="chapo">Ce journal retrace mes actions pour positionner ce site sur « geaihihault » : une question par article, avec la date et le résultat observé.</p>
  <ul class="liste">
    <li v-for="a in articles" :key="a.path">
      <h2><NuxtLink :to="a.path">{{ a.title }}</NuxtLink></h2>
      <p><time :datetime="a.datePublication">{{ dateFr(a.datePublication) }}</time></p>
      <p>{{ a.resume }}</p>
    </li>
  </ul>
</template>
