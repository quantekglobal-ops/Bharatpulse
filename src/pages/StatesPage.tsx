import ChevronRightIcon from '@mui/icons-material/ChevronRight'
import FortIcon from '@mui/icons-material/Fort'
import MapIcon from '@mui/icons-material/Map'
import RadioButtonCheckedIcon from '@mui/icons-material/RadioButtonChecked'
import RadioButtonUncheckedIcon from '@mui/icons-material/RadioButtonUnchecked'
import SearchIcon from '@mui/icons-material/Search'
import Grid from '@mui/material/Grid'
import ListItemButton from '@mui/material/ListItemButton'
import { useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { AppAvatar } from '@/components/common/AppAvatar'
import { AppCard } from '@/components/common/AppCard'
import { AppTabs } from '@/components/common/AppTabs'
import { AppTextField } from '@/components/common/AppTextField'
import { AppTypography } from '@/components/common/AppTypography'
import { EmptyState } from '@/components/common/EmptyState'
import { PageContainer } from '@/components/layout/PageContainer'
import { PageHeader } from '@/components/layout/PageHeader'
import { states } from '@/constants/locations'
import { findRateCategory, localCategories } from '@/constants/rateCategories'
import { routes } from '@/constants/routes'
import { useAppDispatch, useAppSelector } from '@/hooks/useStore'
import { setLocation } from '@/store/preferencesSlice'
import { statesPageStyles as styles } from '@/theme/styles'
import type { ToneName } from '@/theme/tones'
import { sizes } from '@/theme/tokens'

const stateTones: ToneName[] = ['blue', 'orange', 'green', 'violet', 'teal', 'amber', 'rose', 'indigo']

export default function StatesPage() {
  const [params, setParams] = useSearchParams()
  const [search, setSearch] = useState('')
  const selectedId = useAppSelector((state) => state.preferences.stateId)
  const dispatch = useAppDispatch()

  const requested = findRateCategory(params.get('category'))
  const category = requested?.scope === 'local' ? requested : localCategories[0]
  const needle = search.trim().toLowerCase()
  const visible = states.filter(({ name }) => name.toLowerCase().includes(needle))

  return (
    <>
      <PageHeader
        title="State Wise Prices"
        subtitle="Select a state to view prices"
        Decoration={FortIcon}
        backTo={routes.home}
      />
      <PageContainer>
        <AppTabs
          label="Category"
          value={category.slug}
          iconPosition="top"
          options={localCategories.map(({ slug, shortTitle, Icon }) => ({
            value: slug,
            label: shortTitle,
            Icon,
          }))}
          onChange={(slug) => setParams({ category: slug }, { replace: true })}
        />
        <AppTextField
          label="Search state"
          hideLabel
          placeholder="Search state…"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          startAdornment={<SearchIcon aria-hidden color="action" sx={styles.searchIcon} />}
        />
        {visible.length === 0 && (
          <EmptyState title="No states found" message="Check the spelling or clear the search." />
        )}
        <Grid container component="ul" spacing={1}>
          {visible.map((state) => {
            const isSelected = state.id === selectedId
            const tone = stateTones[states.indexOf(state) % stateTones.length]
            return (
              <Grid key={state.id} component="li" size={{ xs: 12, md: 6, lg: 4 }}>
                <AppCard component="div">
                  <ListItemButton
                    component={Link}
                    to={routes.stateRates(state.id, category.slug)}
                    selected={isSelected}
                    onClick={() => dispatch(setLocation({ stateId: state.id }))}
                    sx={styles.state}
                  >
                    <AppAvatar Icon={MapIcon} tone={tone} size={sizes.avatar.sm} />
                    <AppTypography variant="subtitle1" component="h2" sx={styles.name}>
                      {state.name}
                    </AppTypography>
                    {isSelected ? (
                      <RadioButtonCheckedIcon color="primary" titleAccess="Selected" />
                    ) : (
                      <RadioButtonUncheckedIcon aria-hidden color="disabled" />
                    )}
                    <ChevronRightIcon aria-hidden color="primary" />
                  </ListItemButton>
                </AppCard>
              </Grid>
            )
          })}
        </Grid>
      </PageContainer>
    </>
  )
}
