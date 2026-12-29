<script setup lang="ts">
import { infos } from '#shared/infos'
import { enLigne } from '#shared/pages'

const liens = [
  { chemin: '/a-propos', nom: 'À propos' },
  { chemin: '/projets', nom: 'Projets' },
  { chemin: '/outil', nom: 'Aperçu Google' },
  { chemin: '/journal', nom: 'Journal' },
].filter(l => enLigne(l.chemin))
</script>

<template>
  <header class="entete">
    <div class="page entete-ligne">
      <NuxtLink to="/" class="marque">
        <img src="/favicon.svg" alt="" width="32" height="32">
        {{ infos.nomDuSite }}
      </NuxtLink>
      <nav v-if="liens.length" aria-label="Menu principal">
        <ul>
          <li v-for="l in liens" :key="l.chemin"><NuxtLink :to="l.chemin">{{ l.nom }}</NuxtLink></li>
        </ul>
      </nav>
    </div>
  </header>
  <div class="plumage" aria-hidden="true" />
</template>
