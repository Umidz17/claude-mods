import type { Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'

// Ko'zga yumshoq: iliq qo'ng'ir-kulrang fon, oppoq emas — sutrang shrift (kontrast pastroq).
const { theme, problems } = makeColors({
  label: 'Iliq kulrang',
  only: 'dark',
  roles: { accent: '#d97757', danger: '#e5534b', success: '#6aa84f', warning: '#e0a526', pro: '#9b7fd1' },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#22211e',
        'surface-1': '#262522',
        'surface-2': '#2a2926',
        'surface-3': '#2e2d29',
        'text-primary': '#ddd6c8',
        'text-secondary': '#bfb8aa',
        'text-muted': '#a39d90',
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
