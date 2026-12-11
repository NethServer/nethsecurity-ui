<!--
  Copyright (C) 2026 Nethesis S.r.l.
  SPDX-License-Identifier: GPL-3.0-or-later
-->

<script setup lang="ts">
import {
  getAxiosErrorMessage,
  NeButton,
  NeInlineNotification,
  NeSkeleton
} from '@nethesis/vue-components'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import { faCircleCheck, faCircleXmark, faPenToSquare } from '@fortawesome/free-solid-svg-icons'
import { computed, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import FormLayout from '@/components/standalone/FormLayout.vue'
import AutomaticSystemUpdatesDrawer from '@/components/standalone/update/AutomaticSystemUpdatesDrawer.vue'
import {
  getNextCheckDate,
  RANDOM_DELAY_MINUTES,
  useAutomaticSystemUpdates,
  WEEK_DAYS_FROM_MONDAY
} from '@/composables/useAutomaticSystemUpdates'

const { t, locale } = useI18n()

const {
  data: config,
  isPending: isLoading,
  isError: isLoadingError,
  error: loadingError
} = useAutomaticSystemUpdates()

const isDrawerShown = ref(false)

const isEnabled = computed(() => !!config.value?.enabled && !config.value.ha_enabled)

// times of day and days of the week are formatted as moments of this week, from today at
// 00:00 in UTC: UTC has no daylight saving time, so every hour exists
const midnight = new Date().setUTCHours(0, 0, 0, 0)
const startOfWeek = midnight - new Date(midnight).getUTCDay() * 86_400_000
const timeFormat = computed(
  () =>
    new Intl.DateTimeFormat(locale.value, { hour: '2-digit', minute: '2-digit', timeZone: 'UTC' })
)
const weekdayFormat = computed(
  () => new Intl.DateTimeFormat(locale.value, { weekday: 'long', timeZone: 'UTC' })
)

const schedule = computed(() => {
  if (!config.value || !isEnabled.value) {
    return null
  }
  const { days, hour, timezone } = config.value
  const nextCheck = getNextCheckDate(days, hour, timezone)
  if (!nextCheck) {
    return null
  }
  return {
    days: WEEK_DAYS_FROM_MONDAY.filter((day) => days.includes(day))
      .map((day) => weekdayFormat.value.format(startOfWeek + day * 86_400_000))
      .join(', '),
    start: timeFormat.value.format(midnight + hour * 3_600_000),
    end: timeFormat.value.format(midnight + (hour * 60 + RANDOM_DELAY_MINUTES) * 60_000),
    nextCheck: new Intl.DateTimeFormat(locale.value, {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      timeZone: timezone
    }).format(nextCheck)
  }
})
</script>

<template>
  <FormLayout
    :title="t('standalone.update.automatic_image_updates')"
    :description="t('standalone.update.automatic_image_updates_description')"
    class="max-w-4xl"
  >
    <NeSkeleton v-if="isLoading" :lines="4" />
    <NeInlineNotification
      v-else-if="isLoadingError"
      kind="error"
      :title="t('standalone.update.cannot_load_automatic_image_updates')"
      :description="t(getAxiosErrorMessage(loadingError))"
    />
    <div v-else-if="config" class="space-y-6">
      <dl class="max-w-sm divide-y divide-gray-200 text-sm leading-5 dark:divide-gray-700">
        <div class="flex gap-6" :class="{ 'justify-between pb-2.5': schedule }">
          <dt class="text-tertiary-neutral">{{ t('common.status') }}</dt>
          <dd class="flex items-center gap-2 font-medium text-primary-neutral">
            <FontAwesomeIcon
              :icon="isEnabled ? faCircleCheck : faCircleXmark"
              :class="isEnabled ? 'text-enabled' : 'text-disabled'"
              class="h-4 w-4"
              aria-hidden="true"
            />
            {{ isEnabled ? t('common.enabled') : t('common.disabled') }}
          </dd>
        </div>
        <template v-if="schedule">
          <div class="flex justify-between gap-6 py-2.5">
            <dt class="text-tertiary-neutral">{{ t('standalone.update.days') }}</dt>
            <dd class="text-right font-medium text-primary-neutral">{{ schedule.days }}</dd>
          </div>
          <div class="flex justify-between gap-6 py-2.5">
            <dt class="text-tertiary-neutral">{{ t('standalone.update.time') }}</dt>
            <dd class="text-right font-medium text-primary-neutral">
              {{
                t('standalone.update.time_window', {
                  start: schedule.start,
                  end: schedule.end,
                  timezone: config.timezone
                })
              }}
            </dd>
          </div>
          <div class="flex justify-between gap-6 py-2.5">
            <dt class="text-tertiary-neutral">{{ t('standalone.update.next_check') }}</dt>
            <dd class="text-right font-medium text-primary-neutral">{{ schedule.nextCheck }}</dd>
          </div>
        </template>
      </dl>
      <NeInlineNotification
        v-if="config.ha_enabled"
        kind="info"
        :title="t('standalone.update.automatic_image_updates_ha_title')"
        :description="t('standalone.update.automatic_image_updates_ha_description')"
      />
      <NeButton v-else kind="tertiary" @click="isDrawerShown = true">
        <template #prefix>
          <FontAwesomeIcon :icon="faPenToSquare" class="h-4 w-4" aria-hidden="true" />
        </template>
        {{ t('standalone.update.edit_schedule') }}
      </NeButton>
    </div>
  </FormLayout>
  <AutomaticSystemUpdatesDrawer
    v-if="config && !config.ha_enabled"
    :is-shown="isDrawerShown"
    :config="config"
    @close="isDrawerShown = false"
  />
</template>
