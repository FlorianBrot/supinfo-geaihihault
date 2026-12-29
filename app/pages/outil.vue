<script setup lang="ts">
import { infos } from '#shared/infos'

const miettes = [{ nom: 'Aperçu Google', chemin: '/outil' }]
const titre = ref('Geaihihault : mon site de développeur freelance')
const description = ref('Écris ici ta meta description : une ou deux phrases qui résument la page et donnent envie de cliquer.')
const adresse = ref(infos.url)

const couper = (texte: string, max: number) => texte.length > max ? `${texte.slice(0, max).trimEnd()}…` : texte
const avis = (longueur: number, min: number, max: number) =>
  longueur < min ? 'un peu court' : longueur > max ? 'risque d’être coupé' : 'bonne longueur'

useSeoPage({
  titre: 'Aperçu d’un résultat Google : tester titre et description',
  description: 'Outil gratuit pour voir à quoi ressemblera ta page dans Google et vérifier la longueur de ta balise title et de ta meta description.',
  chemin: '/outil',
  miettes,
})
</script>

<template>
  <FilAriane :miettes="miettes" />
  <h1>Aperçu d’un résultat Google</h1>
  <p class="chapo">Saisis ton titre et ta description : l’outil montre à quoi ressemblera ton résultat Google et signale un texte trop long. Rien n’est envoyé ni enregistré.</p>

  <form class="formulaire" @submit.prevent>
    <label for="titre">Titre de la page (balise title)</label>
    <input id="titre" v-model="titre" type="text">
    <p>{{ titre.length }} caractères : {{ avis(titre.length, 30, 60) }}</p>

    <label for="description">Meta description</label>
    <textarea id="description" v-model="description" rows="3" />
    <p>{{ description.length }} caractères : {{ avis(description.length, 70, 155) }}</p>

    <label for="adresse">Adresse de la page</label>
    <input id="adresse" v-model="adresse" type="url">
  </form>

  <section>
    <h2>Ton résultat</h2>
    <div class="resultat">
      <span class="resultat-url">{{ adresse }}</span>
      <span class="resultat-titre">{{ couper(titre, 60) }}</span>
      <span>{{ couper(description, 155) }}</span>
    </div>
  </section>

  <section>
    <h2>Bien écrire son titre et sa description</h2>
    <h3>Le titre</h3>
    <p>Place les mots importants au début et donne à chaque page un titre différent. Vers 60 caractères, Google risque de le couper.</p>
    <h3>La description</h3>
    <p>Résume ce que le visiteur va trouver. Elle n’améliore pas directement le classement, mais elle peut donner envie de cliquer. Google peut aussi afficher un autre extrait de la page.</p>
    <p>Ces limites sont des repères : la coupure dépend en réalité de la largeur du texte à l’écran. J’explique mes propres choix dans <NuxtLink to="/journal">le journal geaihihault</NuxtLink>.</p>
  </section>
</template>
