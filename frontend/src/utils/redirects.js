import { matchPath } from 'react-router-dom'
import { ROLE_HOME, ROLES } from './roles'

// Préfixes d'URL de chaque espace.
const SPACE_PATHS = {
  [ROLES.ADMIN]: ['/admin'],
  [ROLES.MANAGER]: ['/manager'],
  [ROLES.CLIENT]: ['/stores', '/tools', '/reservations'],
}

const belongsToSpace = (role, pathname) =>
  SPACE_PATHS[role].some((path) => matchPath({ path, end: false }, pathname))

// Après connexion : la page demandée si le rôle y a droit, sinon l'accueil de son espace.
export const getPostLoginPath = (role, requestedPath) =>
  requestedPath && belongsToSpace(role, requestedPath) ? requestedPath : ROLE_HOME[role]
