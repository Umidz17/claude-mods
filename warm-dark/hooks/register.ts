import type { Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'

// To'q ko'k (navy) fon, oppoq emas — xira kulrang shrift; urg'u — to'q sariq.
const { theme, problems } = makeColors({
  label: 'To\'q ko\'k',
  only: 'dark',
  roles: { accent: '#d97757', danger: '#e5534b', success: '#6aa84f', warning: '#e0a526', pro: '#9b7fd1' },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#0f1b33',
        'surface-1': '#132039',
        'surface-2': '#17253f',
        'surface-3': '#1b2b46',
        'text-primary': '#d6dce8',
        'text-secondary': '#aab6cc',
        'text-muted': '#8493ad',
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
