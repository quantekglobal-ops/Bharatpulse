import RefreshIcon from '@mui/icons-material/Refresh'
import Chip from '@mui/material/Chip'
import Grid from '@mui/material/Grid'
import { AppAlert } from '@/components/common/AppAlert'
import { AppButton } from '@/components/common/AppButton'
import { AppLoader } from '@/components/common/AppLoader'
import { PageHeader } from '@/components/layout/PageHeader'
import { USE_MOCK_API } from '@/constants/app'
import { RecentActivity } from '@/features/dashboard/components/RecentActivity'
import { StatCard } from '@/features/dashboard/components/StatCard'
import { useDashboardSummary } from '@/features/dashboard/hooks/useDashboardSummary'
import { useAuth } from '@/hooks/useAuth'

const timeFormat = new Intl.DateTimeFormat('en-IN', { timeStyle: 'short' })

export default function DashboardPage() {
  const { user } = useAuth()
  const { data, error, loading, reload } = useDashboardSummary()

  return (
    <>
      <PageHeader
        title="Dashboard"
        badge={USE_MOCK_API && <Chip label="Sample data" size="small" color="warning" variant="outlined" />}
        subtitle={
          <>
            {`Welcome back, ${user?.name ?? 'Admin'}.`}
            {data && ` Figures as of ${timeFormat.format(new Date(data.updatedAt))}.`}
          </>
        }
        actions={
          <AppButton variant="outlined" startIcon={<RefreshIcon />} onClick={reload} loading={loading} loadingPosition="start">
            Refresh
          </AppButton>
        }
      />

      {error && (
        <AppAlert
          severity="error"
          action={
            <AppButton variant="text" color="inherit" size="small" onClick={reload}>
              Try again
            </AppButton>
          }
        >
          {`The dashboard could not be loaded. ${error}`}
        </AppAlert>
      )}

      {!data && loading && <AppLoader label="Loading the dashboard…" />}

      {data && (
        <>
          <Grid container spacing={2} component="ul" aria-label="Summary">
            {data.stats.map((stat) => (
              <Grid key={stat.key} component="li" size={{ xs: 12, sm: 6, lg: 3 }}>
                <StatCard stat={stat} />
              </Grid>
            ))}
          </Grid>
          <RecentActivity items={data.recentActivity} />
        </>
      )}
    </>
  )
}
