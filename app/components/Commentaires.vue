<script setup lang="ts">
import { infos } from '#shared/infos'

const zone = ref<HTMLElement>()
const actif = Boolean(infos.giscus.repo)

onMounted(() => {
  if (!actif || !zone.value) return
  const s = document.createElement('script')
  s.src = 'https://giscus.app/client.js'
  s.async = true
  s.crossOrigin = 'anonymous'
  Object.entries({
    repo: infos.giscus.repo,
    'repo-id': infos.giscus.repoId,
    category: infos.giscus.categorie,
    'category-id': infos.giscus.categorieId,
    mapping: 'pathname',
    lang: 'fr',
    loading: 'lazy',
  }).forEach(([cle, valeur]) => s.setAttribute(`data-${cle}`, valeur))
  zone.value.appendChild(s)
})
</script>

<template>
  <section v-if="actif">
    <h2>Commentaires</h2>
    <div ref="zone" />
  </section>
</template>
