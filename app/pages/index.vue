<script setup lang="ts">
import { infos, nomComplet } from '#shared/infos'
import { enLigne, pagesEnLigne } from '#shared/pages'

const { data: articles } = await useAsyncData('accueil-journal', () =>
  queryCollection('journal').order('datePublication', 'DESC').limit(3).all())

useSeoPage({
  titre: `Geaihihault : ${nomComplet}, développeur freelance à ${infos.ville}`,
  description: pagesEnLigne.length > 1
    ? `Geaihihault : le site de ${nomComplet}, développeur freelance à ${infos.ville}. Projets web, outil d’aperçu Google et journal d’un concours SEO.`
    : `Geaihihault : le site de ${nomComplet}, étudiant à ${infos.ecole} et développeur freelance à ${infos.ville}, pour un concours de référencement.`,
  chemin: '/',
})
</script>

<template>
  <h1>Geaihihault, le nid d’un développeur freelance à {{ infos.ville }}</h1>
  <p class="chapo">
    Geaihihault est le mot choisi par mon professeur pour un concours de référencement : arriver premier sur Google avec ce mot.
    Je suis {{ nomComplet }}, étudiant à {{ infos.ecole }} et développeur freelance à {{ infos.ville }}, et ce site est ma participation à ce concours.
  </p>

  <section v-if="pagesEnLigne.length > 1">
    <h2>Ce que tu trouves sur ce site</h2>
    <ul class="cartes">
      <li v-if="enLigne('/journal')">
        <h3><NuxtLink to="/journal">Le journal geaihihault</NuxtLink></h3>
        <p>Chaque semaine : ce que j’ai changé, pourquoi, et ce que ça a donné.</p>
      </li>
      <li v-if="enLigne('/outil')">
        <h3><NuxtLink to="/outil">L’aperçu d’un résultat Google</NuxtLink></h3>
        <p>Un outil gratuit pour vérifier la longueur de ton titre et de ta description.</p>
      </li>
      <li v-if="enLigne('/projets')">
        <h3><NuxtLink to="/projets">Mes projets web</NuxtLink></h3>
        <p>Ce que j’ai développé, avec le besoin, la solution et les technologies.</p>
      </li>
      <li v-if="enLigne('/a-propos')">
        <h3><NuxtLink to="/a-propos">Qui est {{ infos.prenom }} ?</NuxtLink></h3>
        <p>Mon parcours, mes compétences et mes profils publics.</p>
      </li>
    </ul>
  </section>

  <section v-if="enLigne('/journal')">
    <h2>Derniers articles du journal</h2>
    <ul class="liste">
      <li v-for="a in articles" :key="a.path">
        <h3><NuxtLink :to="a.path">{{ a.title }}</NuxtLink></h3>
        <p>{{ a.resume }}</p>
      </li>
    </ul>
  </section>
</template>
