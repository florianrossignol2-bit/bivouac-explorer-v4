# Bivouac Explorer

Application web mobile-first pour explorer des randonnées, points de départ, spots de bivouac, points d’eau, refuges et tracés.

## Lancer le projet

```bash
npm install
npm run dev
```

Puis ouvrir l’URL affichée par Vite.

## Où ajouter des randonnées ?

Modifier le fichier :

```txt
src/data/trails.ts
```

Chaque randonnée contient :
- le point de départ GPS
- le tracé simplifié
- les points d’eau
- les refuges
- les spots bivouac associés
- la réglementation
- les conseils

## Important

Les données incluses sont des données de démonstration pour tester l’app. Elles doivent être vérifiées auprès des sources officielles avant une vraie sortie.
