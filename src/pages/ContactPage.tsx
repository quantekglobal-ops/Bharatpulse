import MailOutlineIcon from '@mui/icons-material/MailOutlined'
import SendIcon from '@mui/icons-material/Send'
import Link from '@mui/material/Link'
import Stack from '@mui/material/Stack'
import { useState } from 'react'
import type { FormEvent } from 'react'
import { AppAlert } from '@/components/common/AppAlert'
import { AppButton } from '@/components/common/AppButton'
import { AppCard } from '@/components/common/AppCard'
import { AppSelect } from '@/components/common/AppSelect'
import { AppTextField } from '@/components/common/AppTextField'
import { AppTypography } from '@/components/common/AppTypography'
import { PageContainer } from '@/components/layout/PageContainer'
import { PageHeader } from '@/components/layout/PageHeader'
import { APP_NAME, CONTACT_EMAIL } from '@/constants/app'
import { routes } from '@/constants/routes'
import { useNotify } from '@/hooks/useNotify'
import { contactPageStyles as styles } from '@/theme/styles'

const topics = [
  'General question',
  'Wrong or missing price',
  'Advertising',
  'Feedback or an idea',
  'Something is not working',
  'Other',
].map((topic) => ({ value: topic, label: topic }))

const LIMITS = { name: 80, email: 120, message: 2000 }
const MIN_MESSAGE = 10
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

interface ContactValues {
  name: string
  email: string
  topic: string
  message: string
}

type ContactErrors = Partial<Record<keyof ContactValues, string>>

function validate({ name, email, message }: ContactValues): ContactErrors {
  const errors: ContactErrors = {}
  if (!name.trim()) errors.name = 'Enter your name.'
  if (!email.trim()) errors.email = 'Enter your email address, so we can answer you.'
  else if (!EMAIL.test(email.trim())) errors.email = 'Enter an email address such as name@example.com.'
  if (message.trim().length < MIN_MESSAGE) errors.message = `Write at least ${MIN_MESSAGE} characters.`
  return errors
}

/** A mailto: address that opens the visitor's email app with the message filled in. */
function mailtoUrl({ name, email, topic, message }: ContactValues) {
  const subject = `${APP_NAME}: ${topic}`
  const body = `${message.trim()}\n\n${name.trim()}\n${email.trim()}`
  return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
}

export default function ContactPage() {
  const notify = useNotify()
  const [values, setValues] = useState<ContactValues>({ name: '', email: '', topic: topics[0].value, message: '' })
  const [errors, setErrors] = useState<ContactErrors>({})
  const canSend = CONTACT_EMAIL !== ''

  const setField = (field: keyof ContactValues, value: string) => {
    setValues((current) => ({ ...current, [field]: value }))
    // A field's message goes once it is changed; the next Send checks again.
    setErrors((current) => ({ ...current, [field]: undefined }))
  }

  const submit = (event: FormEvent) => {
    event.preventDefault()
    const found = validate(values)
    setErrors(found)
    if (Object.keys(found).length > 0) {
      document.getElementById(`contact-${Object.keys(found)[0]}`)?.focus()
      return
    }
    window.location.href = mailtoUrl(values)
    notify('Your email app opens with the message. Send it from there.', 'info')
  }

  return (
    <>
      <PageHeader title="Contact us" subtitle="Questions, a wrong price, ads or ideas" Decoration={MailOutlineIcon} backTo={routes.home} />
      <PageContainer>
        <AppCard sx={styles.card}>
          <AppTypography variant="body2" sx={styles.intro}>
            Write to us and we will answer by email. For a wrong price, please name the item, the place and the date.
            {canSend && (
              <>
                {' '}
                You can also write to{' '}
                <Link href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</Link> directly.
              </>
            )}
          </AppTypography>
          {!canSend && (
            <AppAlert severity="warning" sx={styles.intro}>
              Messages cannot be sent from here yet. Please try again later.
            </AppAlert>
          )}
          <Stack component="form" noValidate spacing={2} onSubmit={submit} aria-label="Contact us" sx={styles.form}>
            <AppTextField
              id="contact-name"
              label="Your name"
              required
              autoComplete="name"
              value={values.name}
              onChange={(event) => setField('name', event.target.value)}
              error={Boolean(errors.name)}
              helperText={errors.name}
              slotProps={{ htmlInput: { maxLength: LIMITS.name } }}
            />
            <AppTextField
              id="contact-email"
              label="Your email address"
              type="email"
              required
              autoComplete="email"
              value={values.email}
              onChange={(event) => setField('email', event.target.value)}
              error={Boolean(errors.email)}
              helperText={errors.email ?? 'We use it only to answer you.'}
              slotProps={{ htmlInput: { maxLength: LIMITS.email, spellCheck: false } }}
            />
            <AppSelect label="Topic" value={values.topic} options={topics} onChange={(topic) => setField('topic', topic)} />
            <AppTextField
              id="contact-message"
              label="Message"
              required
              multiline
              minRows={5}
              value={values.message}
              onChange={(event) => setField('message', event.target.value)}
              error={Boolean(errors.message)}
              helperText={errors.message ?? `${values.message.trim().length} / ${LIMITS.message} characters`}
              slotProps={{ htmlInput: { maxLength: LIMITS.message } }}
            />
            <Stack direction="row" sx={styles.actions}>
              <AppButton type="submit" startIcon={<SendIcon />} disabled={!canSend}>
                Send
              </AppButton>
              <AppTypography variant="caption" color="text.secondary">
                Send opens your email app with the message filled in.
              </AppTypography>
            </Stack>
          </Stack>
        </AppCard>
      </PageContainer>
    </>
  )
}
