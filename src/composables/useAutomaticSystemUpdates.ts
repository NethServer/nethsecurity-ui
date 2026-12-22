//  Copyright (C) 2026 Nethesis S.r.l.
//  SPDX-License-Identifier: GPL-3.0-or-later

import { formatInTimeZoneLoc } from '@nethesis/vue-components'
import { useQuery } from '@tanstack/vue-query'
import { coerce, gte } from 'semver'
import { ubusCall } from '@/lib/standalone/ubus'
import type { Unit } from '@/stores/controller/units'

export type AutomaticSystemUpdates = {
  enabled: boolean
  // cron numbering: 0 is Sunday, 6 is Saturday
  days: number[]
  hour: number
  timezone: string
  ha_enabled: boolean
}

export type GetAutomaticSystemUpdatesResponse = { data: AutomaticSystemUpdates }

export const AUTOMATIC_SYSTEM_UPDATES_KEY = ['update', 'automatic-system-updates']

// the check starts at a random moment within these minutes from the start hour
export const RANDOM_DELAY_MINUTES = 30

// days of the week from Monday, in the cron numbering: 0 is Sunday, 6 is Saturday
export const WEEK_DAYS_FROM_MONDAY = [1, 2, 3, 4, 5, 6, 0]

export function supportsAutomaticSystemUpdates(unit: Unit): boolean {
  const apiVersion = coerce(unit.info?.api_version)
  return apiVersion != null && gte(apiVersion, MIN_API_VERSION_FOR_AUTOMATIC_SYSTEM_UPDATES)
}

export function useAutomaticSystemUpdates() {
  return useQuery({
    queryKey: AUTOMATIC_SYSTEM_UPDATES_KEY,
    queryFn: ({ signal }) =>
      ubusCall<GetAutomaticSystemUpdatesResponse>(
        'ns.update',
        'get-automatic-system-updates',
        {},
        { signal }
      ),
    select: (res) => res.data
  })
}

/**
 * Return the date of the next automatic check, or null without days.
 * The check starts at a random moment between `hour`:00 and `hour`:30 in `timeZone`,
 * on the given days: today counts until that window ends.
 */
export function getNextCheckDate(
  days: number[],
  hour: number,
  timeZone: string,
  now: Date = new Date()
): Date | null {
  if (!days.length) {
    return null
  }
  // ISO day of the week (1 is Monday, 7 is Sunday) and time in the time zone of the unit
  const today = Number(formatInTimeZoneLoc(now, 'i', timeZone)) % 7
  const currentMinutes =
    Number(formatInTimeZoneLoc(now, 'H', timeZone)) * 60 +
    Number(formatInTimeZoneLoc(now, 'm', timeZone))
  const windowEndMinutes = hour * 60 + RANDOM_DELAY_MINUTES

  for (let offset = 0; offset < 8; offset++) {
    const day = (today + offset) % 7
    if (days.includes(day) && (offset > 0 || currentMinutes < windowEndMinutes)) {
      return new Date(now.getTime() + offset * 24 * 60 * 60 * 1000)
    }
  }
  return null
}

const DAY_MS = 86_400_000

/**
 * Format the days and the time window of a schedule in `locale`. Times and days are formatted as
 * moments of this week in UTC, which has no daylight saving time: every hour exists.
 */
export function formatSchedule(
  days: number[],
  hour: number,
  locale: string
): { days: string; start: string; end: string } {
  const midnight = new Date().setUTCHours(0, 0, 0, 0)
  const startOfWeek = midnight - new Date(midnight).getUTCDay() * DAY_MS
  const timeFormat = new Intl.DateTimeFormat(locale, {
    hour: '2-digit',
    minute: '2-digit',
    timeZone: 'UTC'
  })
  const weekdayFormat = new Intl.DateTimeFormat(locale, { weekday: 'long', timeZone: 'UTC' })
  return {
    days: WEEK_DAYS_FROM_MONDAY.filter((day) => days.includes(day))
      .map((day) => weekdayFormat.format(startOfWeek + day * DAY_MS))
      .join(', '),
    start: timeFormat.format(midnight + hour * 3_600_000),
    end: timeFormat.format(midnight + (hour * 60 + RANDOM_DELAY_MINUTES) * 60_000)
  }
}
