<script setup lang="ts">
import { infos, nomComplet } from '#shared/infos'

const route = useRoute()
const chemin = route.path.replace(/\/$/, '')

const { data: article } = await useAsyncData(`article-${chemin}`, () =>
  queryCollection('journal').path(chemin).first())
if (!article.value) {
  throw createError({ statusCode: 404, statusMessage: 'Article introuvable', fatal: true })
}
const { data: autres } = await useAsyncData(`autres-${chemin}`, () =>
  queryCollection('journal').where('path', '<>', chemin).order('datePublication', 'DESC').limit(3).all())

const a = article.value
const miettes = [{ nom: 'Journal', chemin: '/journal' }, { nom: a.title, chemin }]

useSeoPage({
  titre: `${a.title} | Journal geaihihault`,
  description: a.description,
  chemin,
  type: 'article',
  miettes,
  schemas: [{
    '@type': 'BlogPosting',
    headline: a.title,
    description: a.description,
    datePublished: a.datePublication,
    dateModified: a.dateModification,
    image: urlAbsolue('/og.png'),
    mainEntityOfPage: urlAbsolue(chemin),
    author: { '@id': `${infos.url}/#personne` },
  }],
})
</script>

<template>
  <FilAriane :miettes="miettes" />
  <article v-if="article">
    <h1>{{ article.title }}</h1>
    <p class="signature">
      Par <NuxtLink to="/a-propos">{{ nomComplet }}</NuxtLink>,
      publié le <time :datetime="article.datePublication">{{ dateFr(article.datePublication) }}</time>,
      mis à jour le <time :datetime="article.dateModification">{{ dateFr(article.dateModification) }}</time>
    </p>
    <ContentRenderer :value="article" />
  </article>

  <section>
    <h2>À lire aussi dans le journal</h2>
    <ul>
      <li v-for="x in autres" :key="x.path"><NuxtLink :to="x.path">{{ x.title }}</NuxtLink></li>
    </ul>
  </section>
  <Commentaires />
</template>
