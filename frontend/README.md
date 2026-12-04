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

## Sécurité

- **XSS** : les contenus utilisateurs sont affichés comme du texte par React. ESLint refuse `dangerouslySetInnerHTML` et `innerHTML`. En production, nginx envoie une Content-Security-Policy qui bloque les scripts externes et en ligne.
- **401** : le token est effacé, le cache vidé, et l'utilisateur revient à la connexion avec une explication.
- **403** : une lecture interdite mène à `/403` ; une action interdite affiche l'erreur sur place ; un compte désactivé est déconnecté.
- **Secrets** : seules des variables `VITE_*` publiques sont utilisées. `.env` est ignoré par Git et par Docker.
- **Stockage du token** : `sessionStorage`. La session survit au rechargement et disparaît à la fermeture de l'onglet. Comme `localStorage`, il reste lisible par un script injecté ; un cookie `HttpOnly` serait plus sûr mais demande une évolution de l'API.
- **Rôles** : les protections de routes améliorent la navigation. C'est l'API qui contrôle réellement les droits.
