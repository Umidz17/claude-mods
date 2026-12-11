import type { Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'

// Sepiya qog'oz: och iliq fon, to'q jigarrang shrift — kitob o'qigandek, ko'zni charchatmaydi.
const { theme, problems } = makeColors({
  label: 'Sepiya qog\'oz',
  only: 'light',
  contrast: 'more',
  roles: { accent: '#a64b26', danger: '#b23a2e', success: '#4f7a2e', warning: '#a86a12', pro: '#6b4d96' },
  light: {
    gray: {
      anchors: {
        'surface-0': '#f4ecd8',
        'surface-2': '#f8f1e0',
        'text-primary': '#3a2c1d',
        'text-secondary': '#5f4b35',
        'text-muted': '#7d6a52',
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
