import { createSvgIcon } from '@mui/material/utils'

/** A chicken drumstick: Material Icons has no poultry or meat icon. Drawn on the same 24px grid. */
export const DrumstickIcon = createSvgIcon(
  <g>
    {/* The meat, along the diagonal. */}
    <ellipse cx="14.5" cy="9.5" rx="7" ry="5" transform="rotate(-45 14.5 9.5)" />
    {/* The bone, ending in two knuckles. */}
    <path d="M9.3 13.3 10.7 14.7 6.7 18.7 5.3 17.3z" />
    <circle cx="4.6" cy="16.6" r="1.8" />
    <circle cx="7.4" cy="19.4" r="1.8" />
  </g>,
  'Drumstick',
)
