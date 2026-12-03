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

// L'API n'accepte un magasin que pour un manager.
export const toRolePayload = ({ role, magasin }) => (role === ROLES.MANAGER ? { role, magasin } : { role })
