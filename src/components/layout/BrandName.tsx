import Box from '@mui/material/Box'
import { APP_NAME } from '@/constants/app'

const [firstWord, ...rest] = APP_NAME.split(' ')

/** The app name with its second word highlighted. For dark backgrounds. */
export function BrandName() {
  return (
    <>
      {firstWord}{' '}
      <Box component="span" sx={{ color: 'secondary.main' }}>
        {rest.join(' ')}
      </Box>
    </>
  )
}
