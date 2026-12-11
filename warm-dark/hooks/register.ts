import type { Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'

// Ko'zga yengil: ko'k nursiz iliq qo'ng'ir-kulrang fon, yumshoq kontrast, bo'g'iq urg'ular.
const { theme, problems } = makeColors({
  label: 'Ko\'zga yengil',
  only: 'dark',
  roles: { accent: '#c9805f', danger: '#cc6a62', success: '#7d9c64', warning: '#c9a24a', pro: '#9a88c0' },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#22201d',
        'surface-1': '#262421',
        'surface-2': '#2a2825',
        'surface-3': '#2e2c28',
        'text-primary': '#ddd5c4',
        'text-secondary': '#bfb7a7',
        'text-muted': '#a19b8d',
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
