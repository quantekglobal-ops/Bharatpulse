import type { Theme } from '@mui/material/styles'
import type { SystemStyleObject } from '@mui/system'

/** Space between the blocks of a PageContainer, in theme spacing units. */
export const PAGE_GAP = 2
/** Space above the first block and below the last. */
export const PAGE_PADDING_Y = { xs: 2, md: 3 }
/** What a tight block keeps above and below it. */
const TIGHT_SPACE = '2px'

/**
 * Put on an element, such as an ad banner, to keep it only 2px from what is above and below it in a PageContainer.
 * The block of the page that holds it, or the element itself if it is a block of the page, gets the tight space.
 */
export const tightBlockProps = { 'data-tight-block': '' } as const

/**
 * PageContainer's rules for tight blocks. Its Stack puts its space in the top margin of every child after the first:
 * that margin is 2px on a tight block and on the block after one, so two tight blocks in a row are also 2px apart.
 * At the top and bottom of the page, the tight block's margin cancels most of the padding.
 * These selectors outrank the Stack's.
 */
export const tightBlockRules = (theme: Theme): SystemStyleObject<Theme> => {
  const pull = (units: number) => `calc(${TIGHT_SPACE} - ${theme.spacing(units)})`
  const pullPadding = { xs: pull(PAGE_PADDING_Y.xs), md: pull(PAGE_PADDING_Y.md) }
  const tight = '& > :is([data-tight-block], :has([data-tight-block]))'
  return {
    [`${tight}, ${tight} + *`]: { mt: TIGHT_SPACE },
    [`${tight}:first-child`]: { mt: pullPadding },
    [`${tight}:last-child`]: { mb: pullPadding },
  }
}
