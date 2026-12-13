import Box from '@mui/material/Box'
import { useSearchQuery } from '@/features/user/hooks/useSearchQuery'

/** Renders text with the active search query marked. */
export function Highlight({ text }: { text: string }) {
  const query = useSearchQuery()
  if (!query) return text

  const pattern = new RegExp(`(${query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'gi')
  return text.split(pattern).map((part, index) =>
    index % 2 === 1 ? (
      <Box key={index} component="mark" sx={{ bgcolor: 'secondary.main', color: 'text.primary' }}>
        {part}
      </Box>
    ) : (
      part
    ),
  )
}
