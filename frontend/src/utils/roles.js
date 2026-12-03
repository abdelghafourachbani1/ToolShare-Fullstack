export const ROLES = {
  ADMIN: 'ADMIN',
  MANAGER: 'GESTIONNAIRE',
  CLIENT: 'UTILISATEUR',
}

export const ROLE_LABELS = {
  [ROLES.ADMIN]: 'Administrateur',
  [ROLES.MANAGER]: 'Manager',
  [ROLES.CLIENT]: 'Client',
}

export const ROLE_HOME = {
  [ROLES.ADMIN]: '/admin',
  [ROLES.MANAGER]: '/manager',
  [ROLES.CLIENT]: '/stores',
}
