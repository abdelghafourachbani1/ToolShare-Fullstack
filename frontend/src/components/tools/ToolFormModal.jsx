import { useForm } from '../../hooks/useForm'
import { useCreateTool, useUpdateTool } from '../../hooks/useTools'
import { toolSchema } from '../../utils/formSchemas'
import { Form } from '../ui/Form'
import { FormField } from '../ui/FormField'
import { Modal } from '../ui/Modal'

// Ajout (sans `tool`) ou modification. L'API rattache toujours le matériel au magasin du manager.
export function ToolFormModal({ tool, onClose }) {
  const createMutation = useCreateTool()
  const updateMutation = useUpdateTool()
  const mutation = tool ? updateMutation : createMutation

  const { field, handleSubmit } = useForm({
    initialValues: {
      reference: tool?.reference ?? '',
      nom: tool?.nom ?? '',
      description: tool?.description ?? '',
    },
    schema: toolSchema,
    mutation,
    toPayload: (values) => (tool ? { id: tool._id, ...values } : values),
    onSuccess: onClose,
  })

  return (
    <Modal title={tool ? 'Modifier le matériel' : 'Ajouter un matériel'} onClose={onClose}>
      <Form onSubmit={handleSubmit} mutation={mutation} submitLabel="Enregistrer" onCancel={onClose}>
        <FormField label="Référence" {...field('reference')} />
        <FormField label="Nom" {...field('nom')} />
        <FormField label="Description (facultatif)" as="textarea" {...field('description')} />
      </Form>
    </Modal>
  )
}
