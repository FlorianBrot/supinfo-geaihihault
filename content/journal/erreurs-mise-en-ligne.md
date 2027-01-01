---
title: Les erreurs de ma mise en ligne
description: Fichiers manquants sur GitHub, DNS invalide, adresse avec ou sans www, les problèmes rencontrés en mettant le site geaihihault en ligne.
resume: Fichiers manquants, DNS et www, ce qui a bloqué et ce que j'ai compris.
datePublication: '2027-01-01T17:10:00+01:00'
dateModification: '2027-01-01T17:10:00+01:00'
---

Mettre le site en ligne m'a demandé plusieurs corrections : des fichiers manquants, un domaine mal configuré et deux adresses différentes pour la même page. Les voici, pour que tu les évites.

## Des fichiers manquants sur GitHub

Mon premier dépôt ne contenait qu'une partie du projet, sans le fichier `package.json`. Vercel ne pouvait donc pas construire le site. Avant de déployer, vérifie que tout le projet est bien à la racine du dépôt.

## Un domaine « Invalid Configuration »

Ajouter un domaine dans Vercel ne suffit pas. Il faut aussi créer, chez le vendeur du domaine, les enregistrements DNS que Vercel affiche.

## Avec ou sans www

Mon site s'ouvrait avec `www`, alors que le sitemap indiquait l'adresse sans `www`. J'ai choisi la version avec `www` comme adresse officielle, dans le sitemap comme dans la balise canonique.

## Ce que j'en retiens

Ce projet m'a fait replonger dans le cours de SEO et comprendre des notions qui me semblaient floues en classe. Les appliquer sur un vrai site aide à voir à quoi elles servent.

Pour le détail des outils, lis [comment créer un site pour presque 0 €](/journal/site-presque-zero-euro).
