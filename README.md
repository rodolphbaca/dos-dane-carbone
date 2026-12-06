# Secret Santa — Noël 2026

Application web Next.js (App Router) pour un Secret Santa familial.

Une seule page publique : chaque participant entre son prénom et découvre **uniquement** la personne à qui il offre un cadeau. Aucune interface n’expose la liste complète des attributions.

## Fonctionnalités

- Recherche de prénom insensible à la casse et aux accents
- Tirage déterministe à partir de `SECRET_SEED` (derangement + paires interdites)
- API `POST /api/draw` → `{ recipient }` uniquement
- Aucun log du mapping complet
- Un seul tirage réussi par appareil (cookie signé) : empêche de tester tous les prénoms sur le même téléphone
- UI festive, responsive (mobile / WhatsApp)

## Participants

Armelle, Olivier, Ilan, Lenny, Rodolph, Jérémy, Laurine, Ruben, Yvann

**Paires interdites :** Armelle ↔ Olivier, Jérémy ↔ Laurine

## Démarrage local

```bash
cp .env.example .env.local
# Éditez SECRET_SEED avec une longue chaîne aléatoire
npm install
npm run dev
```

Ouvrez [http://localhost:3000](http://localhost:3000).

## Variables d’environnement

| Variable      | Description |
| ------------- | ----------- |
| `SECRET_SEED` | Chaîne secrète qui fixe le tirage. Ne la partagez jamais. Changez-la uniquement pour un nouveau tirage. |

Sur Vercel : *Project → Settings → Environment Variables → `SECRET_SEED`*.

## API

```http
POST /api/draw
Content-Type: application/json

{ "name": "Armelle" }
```

Réponse succès :

```json
{ "recipient": "…" }
```

Erreurs possibles : prénom manquant / inconnu, tirage non configuré.

## Vérification des contraintes

```bash
npm run verify
```

Valide le déterminisme, le derangement et les paires interdites **sans afficher** les attributions.

## Déploiement Vercel

1. Importez le dépôt sur Vercel
2. Définissez `SECRET_SEED`
3. Déployez

Le projet est prêt pour le déploiement standard Next.js (pas de base de données).
