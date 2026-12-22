//  Copyright (C) 2026 Nethesis S.r.l.
//  SPDX-License-Identifier: GPL-3.0-or-later

import { describe, expect, it } from 'vitest'
import { formatSchedule, getNextCheckDate } from '@/composables/useAutomaticSystemUpdates'

// Wednesday 9 December 2026, 13:40 UTC
const NOW = new Date('2026-12-09T13:40:00Z')

function dayOf(date: Date | null, timeZone = 'UTC') {
  return date?.toLocaleDateString('en-CA', { timeZone })
}

describe('getNextCheckDate', () => {
  it('returns null without days', () => {
    expect(getNextCheckDate([], 3, 'UTC', NOW)).toBeNull()
  })

  it('uses today when the start hour is still to come', () => {
    expect(dayOf(getNextCheckDate([3], 14, 'UTC', NOW))).toBe('2026-12-09')
  })

  it('uses today while the check window is still open', () => {
    // the check starts between hour:00 and hour:30, 13:20 is still within the window of 13
    const withinWindow = new Date('2026-12-09T13:20:00Z')
    expect(dayOf(getNextCheckDate([3], 13, 'UTC', withinWindow))).toBe('2026-12-09')
  })

  it('skips today when the check window has already ended', () => {
    // the window of 13 ends at 13:30, 13:40 is too late
    expect(dayOf(getNextCheckDate([3], 13, 'UTC', NOW))).toBe('2026-12-16')
    expect(dayOf(getNextCheckDate([3], 3, 'UTC', NOW))).toBe('2026-12-16')
    const windowEnd = new Date('2026-12-09T13:30:00Z')
    expect(dayOf(getNextCheckDate([3], 13, 'UTC', windowEnd))).toBe('2026-12-16')
  })

  it('treats 0 as Sunday', () => {
    expect(dayOf(getNextCheckDate([0], 3, 'UTC', NOW))).toBe('2026-12-13')
  })

  it('picks the nearest of several days, wrapping to the next week', () => {
    expect(dayOf(getNextCheckDate([1, 2], 3, 'UTC', NOW))).toBe('2026-12-14')
    expect(dayOf(getNextCheckDate([6, 0], 3, 'UTC', NOW))).toBe('2026-12-12')
  })

  it('uses the day and hour of the unit time zone, not of the browser', () => {
    // 13:40 UTC is 14:40 in Rome: the window of 14 has already ended there
    expect(dayOf(getNextCheckDate([3], 14, 'Europe/Rome', NOW), 'Europe/Rome')).toBe('2026-12-16')
    // 23:30 UTC on Wednesday is already Thursday in Rome
    const lateNight = new Date('2026-12-09T23:30:00Z')
    expect(dayOf(getNextCheckDate([4], 3, 'Europe/Rome', lateNight), 'Europe/Rome')).toBe(
      '2026-12-10'
    )
  })
})

describe('formatSchedule', () => {
  it('lists the days from Monday and the time window', () => {
    expect(formatSchedule([0, 6, 1], 3, 'en-GB')).toEqual({
      days: 'Monday, Saturday, Sunday',
      start: '03:00',
      end: '03:30'
    })
  })

  it('keeps the window within the day at the last hour', () => {
    expect(formatSchedule([3], 23, 'it-IT')).toEqual({
      days: 'mercoledì',
      start: '23:00',
      end: '23:30'
    })
  })
})
