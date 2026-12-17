import Box from '@mui/material/Box'
import { useId } from 'react'
import type { ReactNode } from 'react'
import { AppCard } from '@/components/common/AppCard'
import { AppTypography } from '@/components/common/AppTypography'
import { infoPageStyles as styles } from '@/theme/styles'

/** One part of a text page: paragraphs, and a list where a block is an array. */
export interface InfoSection {
  heading: string
  body: (ReactNode | ReactNode[])[]
}

function Section({ heading, body }: InfoSection) {
  const headingId = useId()
  return (
    <Box component="section" aria-labelledby={headingId} sx={styles.section}>
      <AppTypography id={headingId} variant="h6" component="h2" sx={styles.heading}>
        {heading}
      </AppTypography>
      {body.map((block, index) =>
        Array.isArray(block) ? (
          <Box key={index} component="ul" sx={styles.list}>
            {block.map((point, pointIndex) => (
              <AppTypography key={pointIndex} component="li" variant="body2">
                {point}
              </AppTypography>
            ))}
          </Box>
        ) : (
          <AppTypography key={index} variant="body2" sx={styles.paragraph}>
            {block}
          </AppTypography>
        ),
      )}
    </Box>
  )
}

interface InfoArticleProps {
  /** When the text last changed, e.g. "16 December 2026". */
  updated: string
  sections: InfoSection[]
}

/** The text of a page such as the Disclaimer or the Privacy Policy, in one card. */
export function InfoArticle({ updated, sections }: InfoArticleProps) {
  return (
    <AppCard component="article" sx={styles.card}>
      <AppTypography variant="caption" component="p" color="text.secondary" sx={styles.updated}>
        Last updated: {updated}
      </AppTypography>
      {sections.map((section) => (
        <Section key={section.heading} {...section} />
      ))}
    </AppCard>
  )
}
