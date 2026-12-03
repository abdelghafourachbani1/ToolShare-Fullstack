import { QueryClient } from '@tanstack/react-query'

const MAX_RETRIES = 1

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 30_000,
      refetchOnWindowFocus: false,
      // Une erreur 4xx ne se corrige pas en réessayant ; une panne réseau ou 5xx, parfois.
      retry: (failureCount, error) => {
        const isClientError = error.status >= 400 && error.status < 500
        return !isClientError && failureCount < MAX_RETRIES
      },
    },
    mutations: { retry: false },
  },
})
