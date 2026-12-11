import type { Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'

// Skrinshotdagi kabi: iliq to'q kulrang (#1e1e1c), sof qora emas; urg'u — to'q sariq.
const { theme, problems } = makeColors({
  label: 'Iliq kulrang',
  only: 'dark',
  roles: { accent: '#d97757', danger: '#e5534b', success: '#6aa84f', warning: '#e0a526', pro: '#9b7fd1' },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#1e1e1c',
        'surface-1': '#242422',
        'surface-2': '#292927',
        'surface-3': '#2e2e2c',
        'text-primary': '#ecebe6',
        'text-secondary': '#c8c6be',
        'text-muted': '#a3a199',
      },
    },
  },
})

const LOOK: ThemeSetArgs = { colors: theme }

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    const unpainted = problems.find(line => line.startsWith("Desktop won't paint"))
    if (unpainted !== undefined) $.ui.toast(unpainted)

    const set = await $.theme.set(LOOK)
    if (!set.isDrawn) $.ui.status(set.reason)

    return next(e)
  })
}
