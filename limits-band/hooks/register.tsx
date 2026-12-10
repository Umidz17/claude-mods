import { atom, read, update } from 'claude-code'
import type { Register } from 'claude-code'

import type { Limit } from '../types'

const limits = atom({ plugin: 'limits-band', key: 'limits' } as const, [] as Limit[])

const LABELS: Record<string, string> = { five_hour: '5 soat  ', seven_day: 'Hafta   ' }
const DAYS = ['yak', 'dush', 'sesh', 'chor', 'pay', 'jum', 'shan']

const pick = (list: Limit[]): Limit[] =>
  list.filter(l => l.kind === 'five_hour' || l.kind === 'seven_day')
    .map(l => ({ kind: l.kind, percentUsed: l.percentUsed, resetsAt: l.resetsAt }))

const pad = (n: number) => String(n).padStart(2, '0')

const resetText = (kind: string, iso?: string, now?: number) => {
  if (!iso) return ''
  const d = new Date(iso)
  const hm = `${pad(d.getHours())}:${pad(d.getMinutes())}`
  if (kind === 'five_hour') return `${hm} gacha`
  const sameDay = now !== undefined && new Date(now).toDateString() === d.toDateString()
  return sameDay ? `${hm} gacha` : `${DAYS[d.getDay()]} ${hm} gacha`
}

const colorOf = (p: number) => (p >= 70 ? 'red' : p >= 40 ? 'yellow' : 'green')

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    const r = await next(e)
    const usage = await $.session.usage()
    if (usage.rateLimits.length) await update($, limits, () => pick(usage.rateLimits))
    return r
  })

  on('session.measure', async ($, e, next) => {
    if (e.changed.includes('rateLimits')) await update($, limits, () => pick(e.rateLimits))
    return next(e)
  })

  on('ui.render', { component: 'AbovePrompt' }, async ($, e, next) => {
    const list = await read($, limits)
    if (e.props.hasSurvey || list.length === 0) return next(e)

    const { Box, Text } = $.ui.resolve(e)
    const now = await $.clock.now()
    const ordered = [...list].sort((a, b) => (a.kind === 'five_hour' ? -1 : b.kind === 'five_hour' ? 1 : 0))
    const fiveHour = list.find(l => l.kind === 'five_hour')

    return (
      <Box flexDirection="column">
        {ordered.map(l => {
          const p = Math.max(0, Math.min(100, l.percentUsed))
          const filled = Math.round(p / 10)
          return (
            <Box key={l.kind}>
              <Text dimColor>{LABELS[l.kind] ?? l.kind} </Text>
              <Text color={colorOf(p)}>{'█'.repeat(filled)}</Text>
              <Text dimColor>{'░'.repeat(10 - filled)}</Text>
              <Text color={colorOf(p)} bold> {String(Math.round(l.percentUsed)).padStart(3)}%</Text>
              <Text dimColor>   {resetText(l.kind, l.resetsAt, now)}</Text>
            </Box>
          )
        })}
        {fiveHour && fiveHour.percentUsed >= 60 ? (
          <Text color="yellow" bold>
            5 soat: ijrochilar Sonnet'da, mexanika Haiku'da, yangi uzun agentlar ishga tushirilmasin
          </Text>
        ) : null}
      </Box>
    )
  })
}
