import GavelIcon from '@mui/icons-material/Gavel'
import Link from '@mui/material/Link'
import { Link as RouterLink } from 'react-router-dom'
import { PageContainer } from '@/components/layout/PageContainer'
import { PageHeader } from '@/components/layout/PageHeader'
import { APP_NAME, POLICIES_UPDATED } from '@/constants/app'
import { routes } from '@/constants/routes'
import { InfoArticle } from '@/features/info/components/InfoArticle'
import type { InfoSection } from '@/features/info/components/InfoArticle'

const sections: InfoSection[] = [
  {
    heading: 'For information only',
    body: [
      `${APP_NAME} shows daily prices of fuel, gold, silver, vegetables, groceries and other items across Indian states and cities, along with live data, trends and calculators. Everything on it is for general information only.`,
    ],
  },
  {
    heading: 'Prices are approximate',
    body: [
      'Prices are collected from public sources and may differ from what a shop, pump or market charges you. They can change during the day, vary between markets in the same city, and include or leave out taxes and local charges.',
      'We try to keep the prices correct and up to date, but we do not promise that they are complete, accurate or current. Always check the price with the seller before you buy.',
    ],
  },
  {
    heading: 'Not financial advice',
    body: [
      'Prices, trends, charts and calculator results are not financial, investment, tax or legal advice. Do not rely on them alone when you buy, sell or invest. Talk to a qualified adviser for advice on your own situation.',
      'The EMI and GST calculators give estimates. Your bank or tax adviser will tell you the exact amounts.',
    ],
  },
  {
    heading: 'Other websites, ads and services',
    body: [
      'Some pages link to other websites or show ads. We do not control those websites and are not responsible for their content, offers or products. An ad is not a recommendation.',
      'Translations into other languages are made by Google Translate and may contain mistakes; the English page is the reference. Weather comes from Open-Meteo.com.',
    ],
  },
  {
    heading: 'Our responsibility',
    body: [
      `As far as the law allows, ${APP_NAME} is not liable for any loss or damage that comes from using the app or relying on its information.`,
    ],
  },
  {
    heading: 'Found a wrong price?',
    body: [
      <>
        Please tell us through{' '}
        <Link component={RouterLink} to={routes.contact}>
          Contact us
        </Link>
        , with the item, the place and the date, and we will check it.
      </>,
    ],
  },
]

export default function DisclaimerPage() {
  return (
    <>
      <PageHeader title="Disclaimer" subtitle="How to use the prices on this app" Decoration={GavelIcon} backTo={routes.home} />
      <PageContainer>
        <InfoArticle updated={POLICIES_UPDATED} sections={sections} />
      </PageContainer>
    </>
  )
}
