import { useMutation, useQueryClient } from '@tanstack/react-query'

// Mutation qui rafraîchit les données liées, même en cas d'échec :
// un conflit (409) signifie souvent que le cache affiché n'est plus à jour.
export function useApiMutation(mutationFn, keysToInvalidate = []) {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn,
    onSettled: () =>
      Promise.all(keysToInvalidate.map((queryKey) => queryClient.invalidateQueries({ queryKey }))),
  })
}
