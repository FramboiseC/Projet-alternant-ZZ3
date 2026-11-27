# Projet "Suivi des alternants"

Ce projet a pour but de produire une application en ligne qui soit utilisée pour le suivi des alternants.

## Objectifs et mise en place

### Objectifs

Nous cherchons à choisir des technologies pour un projet d'application web, permettant :
- La connexion et l'authentification de plusieurs utilisateurs, et leurs différentes permissions
- Le suivi de compétences acquises
- Publication, consultation et signature de documents entre personnes

### Fonctionnement

Nous suiverons : 
- la conception
- la mise en place d'une architecture
- la gestion de l'authentification + sécurité
- les tests 
- le design des pages avec maquette et charte graphique 

### Langages 

* Back : NestJS
* Front : React
* BDD : PostgreSQL

### Organisation des pages

- page d’accueil (profils : profs, élèves, tuteurs)
- page Admin avec affectation tuteurs
- module pour l'affichage des documents pdf et la signature de documents 
- page élèves : voir les documents de leur année en cours
- page profils : voir les documents de chaque élève

## Commandes

Pour lancer le site :
`npm run start:dev` dans le terminal associé au backend.