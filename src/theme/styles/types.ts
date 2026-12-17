import type { Theme } from '@mui/material/styles'
import type { SystemStyleObject } from '@mui/system'

/** One element's styles: a style object, or a function of the theme that returns one. */
export type Style = SystemStyleObject<Theme> | ((theme: Theme) => SystemStyleObject<Theme>)

/**
 * The styles of one component, by element. An entry is a Style, or a function of the component's
 * state (such as `selected`) that returns one. Write `export const fooStyles = { … } satisfies StyleSheet`.
 */
export type StyleSheet = Record<string, Style | ((...args: never[]) => Style)>
