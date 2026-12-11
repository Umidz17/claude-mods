import type { Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'

// Iliq to'q kulrang fon, ko'zni charchatmaydigan xiraroq shrift; urg'u — to'q sariq.
const { theme, problems } = makeColors({
  label: 'Iliq kulrang (yumshoq)',
  only: 'dark',
  roles: { accent: '#d97757', danger: '#e5534b', success: '#6aa84f', warning: '#e0a526', pro: '#9b7fd1' },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#201f1c',
        'surface-1': '#262523',
        'surface-2': '#2b2a27',
        'surface-3': '#302f2c',
        'text-primary': '#d6d3ca',
        'text-secondary': '#b4b1a7',
        'text-muted': '#8f8c83',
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
