import { useId } from 'react'
import { useForm } from '../../hooks/useForm'
import { useCreateTool, useUpdateTool } from '../../hooks/useTools'
import { toolSchema } from '../../utils/formSchemas'
import { Form } from '../ui/Form'
import { FormField } from '../ui/FormField'
import { Modal } from '../ui/Modal'

// Ajout (sans `tool`) ou modification. L'API rattache toujours le matériel au magasin du manager.
// `categories` : catégories déjà utilisées, proposées à la saisie.
export function ToolFormModal({ tool, categories, onClose }) {
  const categoriesId = useId()
  const createMutation = useCreateTool()
  const updateMutation = useUpdateTool()
  const mutation = tool ? updateMutation : createMutation

  const { field, handleSubmit } = useForm({
    initialValues: {
      reference: tool?.reference ?? '',
      nom: tool?.nom ?? '',
      categorie: tool?.categorie ?? '',
      quantite: String(tool?.quantite ?? 1),
      description: tool?.description ?? '',
    },
    schema: toolSchema,
    mutation,
    toPayload: (values) => {
      const payload = { ...values, quantite: Number(values.quantite) }
      return tool ? { id: tool._id, ...payload } : payload
    },
    onSuccess: onClose,
  })

  return (
    <Modal title={tool ? 'Modifier le matériel' : 'Ajouter un matériel'} onClose={onClose}>
      <Form onSubmit={handleSubmit} mutation={mutation} submitLabel="Enregistrer" onCancel={onClose}>
        <FormField label="Référence" {...field('reference')} />
        <FormField label="Nom" {...field('nom')} />
        <FormField label="Catégorie (facultatif)" list={categoriesId} {...field('categorie')} />
        <datalist id={categoriesId}>
          {categories.map((category) => (
            <option key={category} value={category} />
          ))}
        </datalist>
        <FormField label="Nombre d'exemplaires" type="number" min="1" {...field('quantite')} />
        <FormField label="Description (facultatif)" as="textarea" {...field('description')} />
      </Form>
    </Modal>
  )
}
