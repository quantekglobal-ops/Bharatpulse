import HistoryIcon from '@mui/icons-material/History'
import CardContent from '@mui/material/CardContent'
import Divider from '@mui/material/Divider'
import List from '@mui/material/List'
import ListItem from '@mui/material/ListItem'
import ListItemText from '@mui/material/ListItemText'
import Stack from '@mui/material/Stack'
import { Fragment } from 'react'
import { AppCard } from '@/components/common/AppCard'
import { AppTypography } from '@/components/common/AppTypography'
import type { ActivityItem } from '@/interfaces/dashboard'
import { recentActivityStyles as styles } from '@/theme/styles'

const timeFormat = new Intl.DateTimeFormat('en-IN', { dateStyle: 'medium', timeStyle: 'short' })

/** The latest changes made in the panel. */
export function RecentActivity({ items }: { items: ActivityItem[] }) {
  return (
    <AppCard>
      <CardContent>
        <AppTypography variant="h6" component="h2" gutterBottom>
          Recent activity
        </AppTypography>
        {items.length === 0 ? (
          <Stack spacing={1} sx={styles.empty}>
            <HistoryIcon color="disabled" fontSize="large" aria-hidden />
            <AppTypography variant="body2" color="text.secondary">
              No changes yet. Updates to prices, categories and ads will be listed here.
            </AppTypography>
          </Stack>
        ) : (
          <List disablePadding>
            {items.map((item, index) => (
              <Fragment key={item.id}>
                {index > 0 && <Divider component="li" />}
                <ListItem disableGutters>
                  <ListItemText
                    primary={item.message}
                    secondary={
                      <>
                        {`${item.actor} · `}
                        <time dateTime={item.at}>{timeFormat.format(new Date(item.at))}</time>
                      </>
                    }
                    slotProps={{ primary: { variant: 'body2' }, secondary: { variant: 'caption' } }}
                  />
                </ListItem>
              </Fragment>
            ))}
          </List>
        )}
      </CardContent>
    </AppCard>
  )
}
