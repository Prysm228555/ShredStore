# ShredStore

<p align="center">
  <strong>Bikeshop en ligne</strong>
  <br>
  Projet de développement | Apprentissage de Next.JS
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Next.JS-000000?logo=next.js" alt="Next.JS">
  <img src="https://img.shields.io/badge/Status-In%20Development-orange" alt="En développement">
</p>

## Présentation

**ShredStore** est un faux site de e-commerce (impossibilité de réellement passer des achats) sur le thème du vtt.

Le site permetra de trouver des vélos, des équipements, etc... et de les "acheter" (toute les étapes d'achats, sauf le payement).

Ce projet est réaliser dans le but **d'apprendre à utiliser Next.JS**.

## Fonctionnalités

- Une page d'acceuil 
- Une page catalogue listant tout les articles
- Une page par article
- (Un panier)

## Technologies utilisées

| Technologie | Utilisation |
|---|---|
| Next.JS | Framework |
| HTML5 | Structure des interfaces |
| CSS3 | Mise en forme |
| JavaScript | Interactions côté client |

## Structure du projet

Organisation du projet :

```text
ShredStore/
│
├── public/                 # Assets statiques
│   ├── background.webp     # Image d'arrière-plan
│   ├── icon.webp           # Icône du projet
│   └── logo.webp           # Logo du projet
├── src/                    # Sources de l'application
│   └── app/                # Routeur d'application
│       ├── buy/[id]/       # Page et formulaire d'achat
│       ├── catalogue/      # Catalogue et fiches produits
│       ├── components/     # Composants réutilisables
│       ├── data/           # Données du catalogue
│       ├── lib/mail/       # Gestion des emails
│       ├── thank-you/      # Page de confirmation
│       ├── globals.css     # Styles globaux
│       ├── layout.tsx      # Mise en page principale
│       └── page.tsx        # Page d'accueil
│
├── .env.exemple            # Exemple de configuration des variables d'environnement
├── .gitignore              # Fichiers et dossiers ignorés par git
├── AGENTS.md               # Instructions pour les agents
├── LICENSE                 # Licence du projet
├── README.md               # Documentation du projet
├── eslint.config.mjs       # Configuration ESLint
├── next.config.ts          # Configuration de Next
├── next-env.d.ts           # Types générés par Next
├── package-lock.json       # snapshot de package.json
├── pnpm-lock.yaml          # Lockfile pnpm
├── package.json            # Dépendances et scripts du projet
└── tsconfig.json           # Configuration de TypeScript
```

*Cette arborescence pourra évoluer au cours du développement.*

## Licence

Ce projet est distribué sous licence **MIT**.

Vous êtes libre de :
- Utiliser le code source.
- Copier et modifier le projet.
- Distribuer le projet et ses versions modifiées.
- Utiliser le projet à des fins personnelles ou commerciales.

La seule condition est de conserver la notice de copyright et le texte de la licence dans les copies ou distributions du projet.

Consultez le fichier [`LICENSE`](LICENSE) pour obtenir le texte complet de la licence.

Copyright (c) 2026 - Prysm228555

---

<p align="center">
  <strong>Développé avec 💜 par un humain.</strong>
  <br/>
  Aucune IA ne sera utilisé pour réaliser ce projet
</p>
