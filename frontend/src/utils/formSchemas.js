import { ROLES } from './roles'
import {
  email,
  isAfter,
  maxLength,
  minLength,
  notInPast,
  required,
  requiredIf,
  sameAs,
} from './validators'

// Longueurs alignées sur les limites de l'API (bcrypt ignore tout ce qui dépasse 72 octets).
const LIMITS = {
  name: 100,
  email: 254,
  passwordMin: 8,
  passwordMax: 72,
  toolReference: 50,
  toolDescription: 500,
  storeAddress: 200,
}

const nameRules = [required(), maxLength(LIMITS.name)]
const emailRules = [required(), email(), maxLength(LIMITS.email)]
const newPasswordRules = [required(), minLength(LIMITS.passwordMin), maxLength(LIMITS.passwordMax)]

// L'ordre des champs suit celui de l'écran : le premier champ invalide reçoit le focus.
export const loginSchema = {
  email: emailRules,
  motDePasse: [required()],
}

export const registerSchema = {
  nom: nameRules,
  email: emailRules,
  motDePasse: newPasswordRules,
  confirmation: [required(), sameAs('motDePasse', 'Les deux mots de passe sont différents.')],
}

export const reservationSchema = {
  debut: [required(), notInPast()],
  fin: [required(), isAfter('debut', 'La fin doit être postérieure au début.')],
}

export const toolSchema = {
  reference: [required(), maxLength(LIMITS.toolReference)],
  nom: nameRules,
  description: [maxLength(LIMITS.toolDescription)],
}

export const returnSchema = {
  etatConstate: [required("Indiquez l'état du matériel.")],
}

export const storeSchema = {
  nom: nameRules,
  localisation: [maxLength(LIMITS.storeAddress)],
}

export const assignManagerSchema = {
  manager: [required('Choisissez un manager.')],
}

export const editUserSchema = {
  nom: nameRules,
  email: emailRules,
}

export const createUserSchema = {
  role: [required()],
  magasin: [requiredIf(({ role }) => role === ROLES.MANAGER, 'Choisissez le magasin du manager.')],
  nom: nameRules,
  email: emailRules,
  motDePasse: newPasswordRules,
}
