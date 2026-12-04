/* eslint-disable @typescript-eslint/no-explicit-any */
import { nhlTeams } from '../data/nhlTeams'

export const getNhlTeam = (abbreviation?: string) =>
  nhlTeams.find((team: any) => team.abbreviation === abbreviation)

const PERIOD_LABELS = ['1ST', '2ND', '3RD']

// { number: 2, periodType: 'REG' } -> "2ND"
// { number: 4, periodType: 'OT' }  -> "OT"
// { number: 5, periodType: 'OT' }  -> "2OT" (playoffs)
// { number: 5, periodType: 'SO' }  -> "SO"
export const formatPeriod = (periodDescriptor: any): string => {
  if (!periodDescriptor?.number) return ''

  const { number, periodType } = periodDescriptor

  if (periodType === 'SO') return 'SO'

  if (periodType === 'OT') {
    const overtimeNumber = number - 3
    return overtimeNumber > 1 ? `${overtimeNumber}OT` : 'OT'
  }

  return PERIOD_LABELS[number - 1] ?? `${number}TH`
}

// How the game ended changes standings points, so show it.
export const formatFinal = (lastPeriodType?: string): string => {
  if (lastPeriodType === 'OT') return 'FINAL/OT'
  if (lastPeriodType === 'SO') return 'FINAL/SO'
  return 'FINAL'
}

// { wins: 3, losses: 1, otLosses: 1 } -> "3-1-1"
export const formatRecord = (record: any): string =>
  record ? `${record.wins}-${record.losses}-${record.otLosses}` : ''

// "2026-10-05" -> "Mon, Oct 5"
// A bare date string is parsed as midnight UTC, which is the evening before
// in Central time. Adding a midday time keeps it on the right day.
export const formatGameDate = (gameDate?: string): string => {
  if (!gameDate) return ''

  return new Date(`${gameDate}T12:00:00`).toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric'
  })
}

// "2026-10-04T01:00:00Z" -> "8:00 PM" (in the viewer's local time zone)
export const formatLocalTime = (isoString?: string): string => {
  if (!isoString) return ''

  return new Date(isoString).toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
    hour12: true
  })
}

const hexToRgb = (hex: string): [number, number, number] => {
  const value = parseInt(hex.replace('#', ''), 16)
  return [(value >> 16) & 255, (value >> 8) & 255, value & 255]
}

// Colors closer than this (straight-line distance in RGB) look the same on screen.
const CLASH_DISTANCE = 80

export const colorsClash = (a?: string, b?: string): boolean => {
  if (!a || !b) return false

  const [r1, g1, b1] = hexToRgb(a)
  const [r2, g2, b2] = hexToRgb(b)

  return Math.hypot(r1 - r2, g1 - g2, b1 - b2) < CLASH_DISTANCE
}

// When both teams' primary colors look alike, the home team switches to its
// secondary color so the two badges are distinguishable.
export const homeBadgeNeedsSecondary = (awayAbbr?: string, homeAbbr?: string): boolean =>
  colorsClash(getNhlTeam(awayAbbr)?.primaryColor, getNhlTeam(homeAbbr)?.primaryColor)
