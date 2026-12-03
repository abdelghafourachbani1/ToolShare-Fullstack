import { ROLES } from './roles'
import {
  email,
  integerBetween,
  isAfter,
  minLength,
  notInPast,
  required,
  requiredIf,
  sameAs,
} from './validators'

const PASSWORD_MIN = 8

export const loginSchema = {
  email: [required(), email()],
  motDePasse: [required()],
}

export const registerSchema = {
  nom: [required()],
  email: [required(), email()],
  motDePasse: [required(), minLength(PASSWORD_MIN)],
  confirmation: [required(), sameAs('motDePasse', 'Les deux mots de passe sont différents.')],
}

// La quantité est limitée au nombre d'exemplaires du matériel.
export const getReservationSchema = (maxQuantity) => ({
  debut: [required(), notInPast()],
  fin: [required(), isAfter('debut', 'La fin doit être postérieure au début.')],
  quantite: [required(), integerBetween(1, maxQuantity)],
})

export const toolSchema = {
  reference: [required()],
  nom: [required()],
  quantite: [required(), integerBetween(1)],
}

export const returnSchema = {
  etatConstate: [required("Indiquez l'état du matériel.")],
}

export const storeSchema = {
  nom: [required()],
}

export const assignManagerSchema = {
  manager: [required('Choisissez un manager.')],
}

export const editUserSchema = {
  nom: [required()],
  email: [required(), email()],
}

export const roleSchema = {
  role: [required()],
  magasin: [requiredIf(({ role }) => role === ROLES.MANAGER, 'Choisissez le magasin du manager.')],
}

export const createUserSchema = {
  ...roleSchema,
  ...editUserSchema,
  motDePasse: [required(), minLength(PASSWORD_MIN)],
}
