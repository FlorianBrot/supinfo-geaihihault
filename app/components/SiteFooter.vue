<script setup lang="ts">
import { infos, nomComplet } from '#shared/infos'
import { enLigne } from '#shared/pages'
</script>

<template>
  <footer class="pied">
    <div class="page">
      <p>{{ nomComplet }}, développeur freelance à {{ infos.ville }}. Contact : <a :href="`mailto:${infos.email}`">{{ infos.email }}</a></p>
      <ul>
        <li><a :href="infos.github" rel="me noopener">GitHub de {{ infos.prenom }}</a></li>
        <li><a :href="infos.linkedin" rel="me noopener">LinkedIn de {{ infos.prenom }}</a></li>
        <li v-if="enLigne('/journal')"><a href="/rss.xml">Flux RSS du journal</a></li>
        <li v-if="enLigne('/mentions-legales')"><NuxtLink to="/mentions-legales">Mentions légales</NuxtLink></li>
      </ul>
    </div>
  </footer>
</template>
