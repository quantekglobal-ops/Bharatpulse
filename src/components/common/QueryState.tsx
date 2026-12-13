import type { UseQueryResult } from '@tanstack/react-query'
import type { ReactNode } from 'react'
import { AppButton } from './AppButton'
import { AppLoader } from './AppLoader'
import { EmptyState } from './EmptyState'

interface QueryStateProps<Data> {
  query: UseQueryResult<Data>
  children: (data: Data) => ReactNode
}

/** Shows loading and error states, then renders children once data is ready. */
export function QueryState<Data>({ query, children }: QueryStateProps<Data>) {
  if (query.isPending) return <AppLoader />
  if (query.isError) {
    return (
      <EmptyState
        title="Could not load today's rates"
        message="Check your connection and try again."
        action={
          <AppButton loading={query.isFetching} onClick={() => void query.refetch()}>
            Try again
          </AppButton>
        }
      />
    )
  }
  return children(query.data)
}
