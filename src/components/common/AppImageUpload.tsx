import CloudUploadOutlinedIcon from '@mui/icons-material/CloudUploadOutlined'
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutlineOutlined'
import Box from '@mui/material/Box'
import FormHelperText from '@mui/material/FormHelperText'
import Stack from '@mui/material/Stack'
import { useId, useRef, useState } from 'react'
import { errorMessage } from '@/services/apiClient'
import { appImageUploadStyles as styles } from '@/theme/styles'
import { AppButton } from './AppButton'
import { AppTypography } from './AppTypography'

interface AppImageUploadProps {
  label: string
  /** The saved picture's address, or empty. */
  value: string
  /** Sends the chosen file and gives back its address. Throws with a message the field shows. */
  upload: (file: File) => Promise<string>
  onChange: (address: string) => void
  /** Turns a saved address into one the browser can show, e.g. a path into a full address. */
  previewSrc?: (address: string) => string
  /** File types the picker offers, e.g. "image/png,image/jpeg". */
  accept: string
  required?: boolean
  disabled?: boolean
  /** A message from the form's own checks, e.g. a missing picture. */
  error?: string
  helperText?: string
}

/**
 * Picks a picture, uploads it straight away and shows it, with buttons to replace or remove it.
 * Upload problems (wrong type, too large, no connection) show under the field.
 */
export function AppImageUpload({
  label,
  value,
  upload,
  onChange,
  previewSrc = (address) => address,
  accept,
  required = false,
  disabled = false,
  error,
  helperText,
}: AppImageUploadProps) {
  const inputRef = useRef<HTMLInputElement>(null)
  const [uploading, setUploading] = useState(false)
  const [uploadError, setUploadError] = useState<string | null>(null)
  const labelId = useId()
  const helperId = useId()
  const message = uploadError ?? error

  const choose = async (file: File | undefined) => {
    if (!file) return
    setUploading(true)
    setUploadError(null)
    try {
      onChange(await upload(file))
    } catch (problem) {
      setUploadError(errorMessage(problem))
    } finally {
      setUploading(false)
      // The same file can be chosen again after a failure.
      if (inputRef.current) inputRef.current.value = ''
    }
  }

  return (
    <Box role="group" aria-labelledby={labelId} aria-describedby={helperId}>
      <AppTypography id={labelId} variant="subtitle2" component="p" sx={styles.label}>
        {label}
        {required && ' *'}
      </AppTypography>
      <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} sx={styles.row}>
        <Box sx={[styles.preview, Boolean(message) && styles.previewError]}>
          {value ? (
            <Box component="img" src={previewSrc(value)} alt={`${label}: chosen picture`} sx={styles.image} />
          ) : (
            <AppTypography variant="caption" color="text.secondary">
              No picture yet
            </AppTypography>
          )}
        </Box>
        <Stack spacing={1} sx={styles.actions}>
          <AppButton
            variant="outlined"
            startIcon={<CloudUploadOutlinedIcon />}
            loading={uploading}
            disabled={disabled}
            onClick={() => inputRef.current?.click()}
          >
            {value ? 'Replace picture' : 'Upload picture'}
          </AppButton>
          {value && !required && (
            <AppButton
              variant="text"
              color="error"
              startIcon={<DeleteOutlineIcon />}
              disabled={disabled || uploading}
              onClick={() => onChange('')}
            >
              Remove
            </AppButton>
          )}
        </Stack>
      </Stack>
      <Box
        component="input"
        ref={inputRef}
        type="file"
        accept={accept}
        hidden
        aria-label={label}
        onChange={(event: React.ChangeEvent<HTMLInputElement>) => void choose(event.target.files?.[0])}
      />
      <FormHelperText id={helperId} error={Boolean(message)}>
        {message ?? helperText}
      </FormHelperText>
    </Box>
  )
}
