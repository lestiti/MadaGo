# MadaGo Majunga

Plateforme de réservation d'hôtels et de spots touristiques à Majunga (Mahajanga), Madagascar — avec parcours de réservation et espace propriétaires.

## Stack

- React 19 + TypeScript
- Vite 6
- Tailwind CSS 4
- Leaflet (carte interactive)
- Motion (animations)
- lucide-react (icônes)

## Prérequis

Node.js 20 ou supérieur.

## Installation

```bash
npm install
```

## Développement

```bash
npm run dev
```

L'application démarre sur http://localhost:3000

## Scripts

| Commande          | Description                          |
| ----------------- | ------------------------------------ |
| `npm run dev`     | Serveur de développement (port 3000) |
| `npm run build`   | Build de production dans `dist/`     |
| `npm run preview` | Prévisualise le build de production  |
| `npm run lint`    | Vérification TypeScript              |
| `npm run clean`   | Supprime le dossier `dist/`          |

## Configuration

Copier `.env.example` vers `.env.local` et ajuster les valeurs :

```bash
cp .env.example .env.local
```

Les variables exposées au client doivent être préfixées par `VITE_`.

## Structure

```
src/
├── components/     Composants UI (cartes, modales, navigation, carte)
│   └── OwnerDashboard/
├── context/        État global (AppContext)
├── data/           Données Majunga (hôtels, spots)
├── types/          Types TypeScript partagés
├── App.tsx
├── main.tsx
└── index.css
```
