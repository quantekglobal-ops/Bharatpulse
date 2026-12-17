import Avatar from '@mui/material/Avatar'
import type { AvatarProps } from '@mui/material/Avatar'
import type { SvgIconComponent } from '@mui/icons-material'
import { appAvatarStyles as styles } from '@/theme/styles'
import type { ToneName } from '@/theme/tones'
import { sizes } from '@/theme/tokens'

export interface AppAvatarProps extends AvatarProps {
  Icon: SvgIconComponent
  tone: ToneName
  /** Width and height in pixels. */
  size?: number
  /** `solid` is white on colour, `soft` is colour on a pale background. */
  look?: 'solid' | 'soft'
}

/** A rounded tile with a category icon in its accent colour. */
export function AppAvatar({ Icon, tone, size = sizes.avatar.md, look = 'soft', sx, ...props }: AppAvatarProps) {
  return (
    <Avatar variant="rounded" sx={[styles.root(tone, size, look), ...(Array.isArray(sx) ? sx : [sx])]} {...props}>
      <Icon aria-hidden sx={styles.icon(size)} />
    </Avatar>
  )
}
