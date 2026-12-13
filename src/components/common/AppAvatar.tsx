import Avatar from '@mui/material/Avatar'
import type { AvatarProps } from '@mui/material/Avatar'
import type { SvgIconComponent } from '@mui/icons-material'
import type { ToneName } from '@/theme/tones'

export interface AppAvatarProps extends AvatarProps {
  Icon: SvgIconComponent
  tone: ToneName
  /** Width and height in pixels. */
  size?: number
  /** `solid` is white on colour, `soft` is colour on a pale background. */
  look?: 'solid' | 'soft'
}

/** A rounded tile with a category icon in its accent colour. */
export function AppAvatar({ Icon, tone, size = 44, look = 'soft', sx, ...props }: AppAvatarProps) {
  return (
    <Avatar
      variant="rounded"
      sx={[
        (theme) => {
          const { main, soft } = theme.palette.tones[tone]
          return {
            width: size,
            height: size,
            borderRadius: 1,
            color: look === 'solid' ? 'common.white' : main,
            bgcolor: look === 'solid' ? main : soft,
          }
        },
        ...(Array.isArray(sx) ? sx : [sx]),
      ]}
      {...props}
    >
      <Icon aria-hidden sx={{ fontSize: size * 0.62 }} />
    </Avatar>
  )
}
