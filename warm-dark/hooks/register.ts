import type { Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'

// Tungi ko'k-kulrang fon, oppoq emas — xira kulrang shrift; urg'u — to'q sariq.
const { theme, problems } = makeColors({
  label: 'Tungi ko\'k',
  only: 'dark',
  roles: { accent: '#d97757', danger: '#e5534b', success: '#6aa84f', warning: '#e0a526', pro: '#9b7fd1' },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#1f2430',
        'surface-1': '#232937',
        'surface-2': '#272d3b',
        'surface-3': '#2b313f',
        'text-primary': '#d3d7de',
        'text-secondary': '#b0b6c0',
        'text-muted': '#949ba7',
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
