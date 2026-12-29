<script setup lang="ts">
defineProps<{ miettes: { nom: string, chemin: string }[] }>()
</script>

<template>
  <nav class="ariane" aria-label="Fil d'Ariane">
    <ol>
      <li><NuxtLink to="/">Accueil</NuxtLink></li>
      <li v-for="(m, i) in miettes" :key="m.chemin">
        <span v-if="i === miettes.length - 1" aria-current="page">{{ m.nom }}</span>
        <NuxtLink v-else :to="m.chemin">{{ m.nom }}</NuxtLink>
      </li>
    </ol>
  </nav>
</template>
