import { useSearchParams } from 'react-router-dom'

/** The active search text, kept in the URL as ?q= so results can be linked to. */
export function useSearchQuery(): string {
  const [params] = useSearchParams()
  return (params.get('q') ?? '').trim()
}
