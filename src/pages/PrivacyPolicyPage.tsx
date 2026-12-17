import PrivacyTipIcon from '@mui/icons-material/PrivacyTip'
import Link from '@mui/material/Link'
import { Link as RouterLink } from 'react-router-dom'
import { PageContainer } from '@/components/layout/PageContainer'
import { PageHeader } from '@/components/layout/PageHeader'
import { APP_NAME, POLICIES_UPDATED } from '@/constants/app'
import { routes } from '@/constants/routes'
import { InfoArticle } from '@/features/info/components/InfoArticle'
import type { InfoSection } from '@/features/info/components/InfoArticle'

const settingsLink = (
  <Link component={RouterLink} to={routes.settings}>
    Settings
  </Link>
)

/** What the app really keeps and sends: keep this in step with the code when that changes. */
const sections: InfoSection[] = [
  {
    heading: 'In short',
    body: [
      `${APP_NAME} works without an account. We do not ask for your name, phone number or email address to use it, we do not use tracking or advertising cookies, and we do not sell any data.`,
    ],
  },
  {
    heading: 'What stays on your device',
    body: [
      'Your choices are saved in your browser, so the app remembers them on your next visit. They are not sent to us:',
      [
        'your language, state and city',
        'text size, colour theme and whether pages scroll by themselves',
        'the items you starred in Favourites',
      ],
      <>
        You can clear your favourites and reset your choices in {settingsLink}, or remove everything by clearing this
        site&apos;s data in your browser.
      </>,
    ],
  },
  {
    heading: 'Your location',
    body: [
      'The app asks for your location once, when you first open the home page, and again whenever you tap “Use my location”. It is used only if you allow it in your browser. Your position is used on your device to pick the nearest city and is not sent to us or saved; only the city is saved, on your device, until you change it.',
    ],
  },
  {
    heading: 'Services we use',
    body: [
      'Some features load data from other companies. They receive your IP address and browser details, as any website does when it is visited:',
      [
        'Open-Meteo.com, for the weather. It is sent the position of the city you chose, not your own position.',
        'Google Translate, only when you choose a language other than English. The page’s text is sent to Google to be translated, and a small cookie (googtrans) remembers the language.',
        'Google Fonts, for the letters the app is written in.',
      ],
      'Their own privacy policies apply to what they receive.',
    ],
  },
  {
    heading: 'Ads',
    body: [
      'When you tap an ad, we count the tap: the app sends us which ad it was and where on the page it was shown, so we know how often ads are used. Nothing about you is sent with it. The website an ad opens has its own privacy policy.',
    ],
  },
  {
    heading: 'When you contact us',
    body: [
      <>
        The{' '}
        <Link component={RouterLink} to={routes.contact}>
          Contact us
        </Link>{' '}
        form opens your own email app with your message. We receive your name, email address and message only if
        you send that email, and we use them only to answer you.
      </>,
    ],
  },
  {
    heading: 'Our server',
    body: [
      'Like most websites, the server that hosts the app may keep standard access logs, such as IP addresses, pages opened and browser types, to keep the service running and secure. They are not used to identify you.',
    ],
  },
  {
    heading: 'Children',
    body: ['The app is meant for a general audience and does not knowingly collect information from children.'],
  },
  {
    heading: 'Changes to this policy',
    body: ['When this policy changes, we update it on this page and change the date at the top.'],
  },
]

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageHeader title="Privacy Policy" subtitle="What we keep, and what we don't" Decoration={PrivacyTipIcon} backTo={routes.home} />
      <PageContainer>
        <InfoArticle updated={POLICIES_UPDATED} sections={sections} />
      </PageContainer>
    </>
  )
}
