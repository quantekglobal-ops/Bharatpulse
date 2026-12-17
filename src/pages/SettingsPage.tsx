import DeleteOutlineIcon from '@mui/icons-material/DeleteOutlined'
import RestartAltIcon from '@mui/icons-material/RestartAlt'
import SettingsIcon from '@mui/icons-material/Settings'
import Box from '@mui/material/Box'
import FormControlLabel from '@mui/material/FormControlLabel'
import Grid from '@mui/material/Grid'
import Stack from '@mui/material/Stack'
import Switch from '@mui/material/Switch'
import { useState } from 'react'
import type { ReactNode } from 'react'
import { AppButton } from '@/components/common/AppButton'
import { AppCard } from '@/components/common/AppCard'
import { AppDialog } from '@/components/common/AppDialog'
import { AppSelect } from '@/components/common/AppSelect'
import { AppTypography } from '@/components/common/AppTypography'
import { PageContainer } from '@/components/layout/PageContainer'
import { PageHeader } from '@/components/layout/PageHeader'
import { ThemeList } from '@/components/layout/ThemeMenu'
import { languages, SOURCE_LANGUAGE } from '@/constants/languages'
import type { Language } from '@/constants/languages'
import { routes } from '@/constants/routes'
import { DEFAULT_TEXT_SCALE, textScales } from '@/constants/textScale'
import type { TextScale } from '@/constants/textScale'
import { LocateButton } from '@/features/rates/components/LocateButton'
import { LocationSelects } from '@/features/rates/components/LocationSelects'
import { useCurrentPlace } from '@/features/rates/hooks/useCurrentPlace'
import { useLanguageChoice } from '@/hooks/useLanguageChoice'
import { useNotify } from '@/hooks/useNotify'
import { useAppDispatch, useAppSelector } from '@/hooks/useStore'
import { setAutoScroll, setLocation, setTextScale, setThemeName } from '@/store/preferencesSlice'
import { clearSavedItems } from '@/store/savedItemsSlice'
import { DEFAULT_THEME, palettes } from '@/theme/palettes'
import { settingsPageStyles as styles } from '@/theme/styles'

const languageOptions = (Object.keys(languages) as Language[]).map((value) => ({ value, label: languages[value] }))

const textSizeOptions = textScales.map((scale) => ({
  value: String(scale),
  label: scale === DEFAULT_TEXT_SCALE ? `${scale}% (standard)` : scale < DEFAULT_TEXT_SCALE ? `${scale}% (smaller)` : `${scale}% (larger)`,
}))

/** As on a first visit: people who turned animations off on their device start the scrolling themselves. */
const defaultAutoScroll = () => !window.matchMedia('(prefers-reduced-motion: reduce)').matches

interface SettingsCardProps {
  title: string
  hint: string
  children: ReactNode
}

function SettingsCard({ title, hint, children }: SettingsCardProps) {
  return (
    <AppCard sx={styles.card}>
      <AppTypography variant="h6" component="h2" sx={styles.heading}>
        {title}
      </AppTypography>
      <AppTypography variant="body2" color="text.secondary" sx={styles.hint}>
        {hint}
      </AppTypography>
      {children}
    </AppCard>
  )
}

type Confirm = 'favourites' | 'reset' | null

/** The visitor's choices in one place: language, location, look, scrolling and favourites. */
export default function SettingsPage() {
  const dispatch = useAppDispatch()
  const notify = useNotify()
  const { language, choose: chooseLanguage } = useLanguageChoice()
  const { state, chosenCity } = useCurrentPlace()
  const { textScale, autoScroll } = useAppSelector(({ preferences }) => preferences)
  const savedCount = useAppSelector(({ savedItems }) => savedItems.length)
  const [confirm, setConfirm] = useState<Confirm>(null)

  const clearFavourites = () => {
    dispatch(clearSavedItems())
    setConfirm(null)
    notify('Favourites cleared.')
  }

  const reset = () => {
    dispatch(setTextScale(DEFAULT_TEXT_SCALE))
    dispatch(setThemeName(DEFAULT_THEME))
    dispatch(setAutoScroll(defaultAutoScroll()))
    setConfirm(null)
    notify('Settings reset.')
    // Last: leaving a translated page reloads it.
    chooseLanguage(SOURCE_LANGUAGE)
  }

  return (
    <>
      <PageHeader title="Settings" subtitle="Saved on this device" Decoration={SettingsIcon} backTo={routes.home} />
      <PageContainer>
        <Grid container spacing={2}>
          <Grid size={{ xs: 12, md: 6 }}>
            <Stack spacing={2}>
              <SettingsCard title="Language" hint="The app is written in English. Google translates it to the other languages.">
                <AppSelect
                  label="Language"
                  value={language}
                  options={languageOptions}
                  onChange={(value) => chooseLanguage(value as Language)}
                />
              </SettingsCard>
              <SettingsCard title="Location" hint="Prices, weather and the home page follow this state and city.">
                <Stack direction="row" sx={styles.locationRow}>
                  <Box sx={styles.grow}>
                    <LocationSelects state={state} city={chosenCity} onChange={(place) => dispatch(setLocation(place))} />
                  </Box>
                  <LocateButton />
                </Stack>
              </SettingsCard>
              <SettingsCard title="Scrolling" hint="Pages can scroll slowly by themselves, so prices can be read hands-free.">
                <FormControlLabel
                  control={<Switch checked={autoScroll} onChange={(event) => dispatch(setAutoScroll(event.target.checked))} />}
                  label={autoScroll ? 'Pages scroll by themselves' : 'Pages scroll only when I start it'}
                />
              </SettingsCard>
            </Stack>
          </Grid>
          <Grid size={{ xs: 12, md: 6 }}>
            <Stack spacing={2}>
              <SettingsCard title="Display" hint="Text size and colours of the whole app.">
                <AppSelect
                  label="Text size"
                  value={String(textScale)}
                  options={textSizeOptions}
                  onChange={(value) => dispatch(setTextScale(Number(value) as TextScale))}
                />
                <Box sx={styles.themeList}>
                  <ThemeList />
                </Box>
              </SettingsCard>
              <SettingsCard
                title="Favourites"
                hint={savedCount === 1 ? 'You starred 1 item.' : `You starred ${savedCount} items.`}
              >
                <Stack direction="row" sx={styles.actions}>
                  <AppButton variant="outlined" to={routes.favourites}>
                    Open Favourites
                  </AppButton>
                  <AppButton
                    variant="outlined"
                    color="error"
                    startIcon={<DeleteOutlineIcon />}
                    disabled={savedCount === 0}
                    onClick={() => setConfirm('favourites')}
                  >
                    Clear favourites
                  </AppButton>
                </Stack>
              </SettingsCard>
              <SettingsCard
                title="Reset"
                hint={`Back to English, standard text size, the ${palettes[DEFAULT_THEME].label} theme and scrolling as on a first visit. Your location and favourites stay.`}
              >
                <AppButton variant="outlined" startIcon={<RestartAltIcon />} onClick={() => setConfirm('reset')}>
                  Reset settings
                </AppButton>
              </SettingsCard>
            </Stack>
          </Grid>
        </Grid>
      </PageContainer>

      <AppDialog
        open={confirm === 'favourites'}
        title="Clear favourites?"
        onClose={() => setConfirm(null)}
        actions={
          <>
            <AppButton variant="text" onClick={() => setConfirm(null)}>
              Cancel
            </AppButton>
            <AppButton color="error" onClick={clearFavourites}>
              Clear
            </AppButton>
          </>
        }
      >
        <AppTypography variant="body2">
          {savedCount === 1 ? 'The 1 starred item' : `All ${savedCount} starred items`} will be removed from Favourites on this
          device.
        </AppTypography>
      </AppDialog>
      <AppDialog
        open={confirm === 'reset'}
        title="Reset settings?"
        onClose={() => setConfirm(null)}
        actions={
          <>
            <AppButton variant="text" onClick={() => setConfirm(null)}>
              Cancel
            </AppButton>
            <AppButton onClick={reset}>Reset</AppButton>
          </>
        }
      >
        <AppTypography variant="body2">
          Language, text size, theme and scrolling go back to how they were on your first visit.
        </AppTypography>
      </AppDialog>
    </>
  )
}
