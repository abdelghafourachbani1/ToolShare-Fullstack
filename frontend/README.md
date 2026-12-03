# ToolShare – Frontend

Application React de réservation de matériel professionnel. Elle consomme l'API REST ToolShare (Node / Express / MongoDB).

## Démarrage

```bash
npm install
cp .env.example .env   # adapter VITE_API_URL si besoin
npm run dev
```

| Commande | Rôle |
|---|---|
| `npm run dev` | Serveur de développement |
| `npm run lint` | Analyse ESLint |
| `npm run build` | Build de production dans `dist/` |

## Structure de `src/`

| Dossier | Contenu |
|---|---|
| `pages/` | Une page par route |
| `components/` | Composants réutilisables |
| `layouts/` | Structures de page par espace |
| `services/` | Client Axios et appels API par ressource |
| `hooks/` | Hooks partagés (React Query, formulaires, session) |
| `context/` | Contextes React |
| `utils/` | Fonctions pures |
