import { ROLES } from './roles'
import {
  email,
  integerBetween,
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
  toolCategory: 50,
  toolDescription: 500,
  returnNotes: 500,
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

// La quantité est limitée au nombre d'exemplaires du matériel.
export const getReservationSchema = (maxQuantity) => ({
  debut: [required(), notInPast()],
  fin: [required(), isAfter('debut', 'La fin doit être postérieure au début.')],
  quantite: [required(), integerBetween(1, maxQuantity)],
})

export const toolSchema = {
  reference: [required(), maxLength(LIMITS.toolReference)],
  nom: nameRules,
  categorie: [maxLength(LIMITS.toolCategory)],
  quantite: [required(), integerBetween(1)],
  description: [maxLength(LIMITS.toolDescription)],
}

export const returnSchema = {
  etatConstate: [required("Indiquez l'état du matériel.")],
  remarques: [maxLength(LIMITS.returnNotes)],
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

export const roleSchema = {
  role: [required()],
  magasin: [requiredIf(({ role }) => role === ROLES.MANAGER, 'Choisissez le magasin du manager.')],
}

export const createUserSchema = {
  ...roleSchema,
  nom: nameRules,
  email: emailRules,
  motDePasse: newPasswordRules,
}
