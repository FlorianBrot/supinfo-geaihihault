<script setup lang="ts">
import { enLigne } from '#shared/pages'

const props = defineProps<{ error: { statusCode?: number } }>()
const introuvable = computed(() => props.error.statusCode === 404)
useSeoMeta({ title: 'Page introuvable | Le nid du geai', robots: 'noindex' })
</script>

<template>
  <SiteHeader />
  <main id="contenu" class="page">
    <h1>{{ introuvable ? 'Cette page s’est envolée' : 'Une erreur est survenue' }}</h1>
    <p>L’adresse demandée ne mène à aucun contenu.</p>
    <ul>
      <li><a href="/">Retourner à l’accueil geaihihault</a></li>
      <li v-if="enLigne('/journal')"><a href="/journal">Lire le journal du concours</a></li>
    </ul>
  </main>
  <SiteFooter />
</template>
