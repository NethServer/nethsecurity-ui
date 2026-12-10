<!--
  Copyright (C) 2026 Nethesis S.r.l.
  SPDX-License-Identifier: GPL-3.0-or-later
-->

<script setup lang="ts">
import {
  getAxiosErrorMessage,
  NeButton,
  NeMultiselectCombobox,
  type NeMultiselectComboboxOption,
  NeInlineNotification,
  NeListbox,
  NeSideDrawer,
  NeToggle
} from '@nethesis/vue-components'
import { useMutation, useQueryClient } from '@tanstack/vue-query'
import * as v from 'valibot'
import { computed, nextTick, ref, useTemplateRef, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import {
  AUTOMATIC_SYSTEM_UPDATES_KEY,
  type AutomaticSystemUpdates,
  getNextCheckDate,
  WEEK_DAYS_FROM_MONDAY
} from '@/composables/useAutomaticSystemUpdates'
import { ubusCall, ValidationError } from '@/lib/standalone/ubus.ts'
import { MessageBag } from '@/lib/validation.ts'
import { useUciPendingChangesStore } from '@/stores/standalone/uciPendingChanges.ts'

type SetAutomaticSystemUpdatesPayload = Pick<
  AutomaticSystemUpdates,
  'enabled' | 'days' | 'hour' | 'random_delay'
>

const { isShown, config } = defineProps<{
  isShown: boolean
  config: AutomaticSystemUpdates
}>()

const emit = defineEmits<{ close: [] }>()

const HOURS = Array.from({ length: 24 }, (_, hour) => hour)
const RANDOM_DELAYS = [15, 30, 45]

const { t, locale } = useI18n()
const queryClient = useQueryClient()
const uci = useUciPendingChangesStore()

const enabled = ref(false)
const days = ref<NeMultiselectComboboxOption[]>([])
const hour = ref('')
const randomDelay = ref('')
const validationBag = ref(new MessageBag())

const daysCombobox = useTemplateRef<{ focus: () => void }>('daysCombobox')
const hourListbox = useTemplateRef<{ focus: () => void }>('hourListbox')
const randomDelayListbox = useTemplateRef<{ focus: () => void }>('randomDelayListbox')

// times of day and days of the week are formatted as moments of this week, from today at
// 00:00 in UTC: UTC has no daylight saving time, so every hour exists
const midnight = new Date().setUTCHours(0, 0, 0, 0)
const startOfWeek = midnight - new Date(midnight).getUTCDay() * 86_400_000
const timeFormat = computed(
  () =>
    new Intl.DateTimeFormat(locale.value, { hour: '2-digit', minute: '2-digit', timeZone: 'UTC' })
)

const dayOptions = computed<NeMultiselectComboboxOption[]>(() => {
  const weekdayFormat = new Intl.DateTimeFormat(locale.value, { weekday: 'long', timeZone: 'UTC' })
  return WEEK_DAYS_FROM_MONDAY.map((day) => ({
    id: String(day),
    label: weekdayFormat.format(startOfWeek + day * 86_400_000)
  }))
})

const hourOptions = computed(() =>
  HOURS.map((value) => ({
    id: String(value),
    label: timeFormat.value.format(midnight + value * 3_600_000)
  }))
)

const randomDelayOptions = computed(() =>
  RANDOM_DELAYS.map((minutes) => ({
    id: String(minutes),
    label: t('standalone.update.random_delay_minutes', { minutes })
  }))
)

const selectedDays = computed(() => days.value.map((day) => Number(day.id)))

// fill the form with the saved configuration every time the drawer opens
watch(
  () => isShown,
  (shown) => {
    if (shown) {
      enabled.value = config.enabled
      days.value = dayOptions.value.filter((option) => config.days.includes(Number(option.id)))
      hour.value = String(config.hour)
      randomDelay.value = String(config.random_delay)
      validationBag.value.clear()
      reset()
    }
  },
  { immediate: true }
)

const nextCheck = computed(() => {
  if (!enabled.value || hour.value === '' || randomDelay.value === '') {
    return ''
  }
  const date = getNextCheckDate(selectedDays.value, Number(hour.value), config.timezone)
  if (!date) {
    return ''
  }
  return t('standalone.update.next_check_description', {
    date: new Intl.DateTimeFormat(locale.value, {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      timeZone: config.timezone
    }).format(date),
    start: timeFormat.value.format(midnight + Number(hour.value) * 3_600_000),
    end: timeFormat.value.format(
      midnight + (Number(hour.value) * 60 + Number(randomDelay.value)) * 60_000
    ),
    timezone: config.timezone
  })
})

const schema = v.object({
  days: v.pipe(v.array(v.number()), v.minLength(1, 'standalone.update.select_at_least_one_day')),
  hour: v.pipe(v.string(), v.minLength(1, 'error.required')),
  randomDelay: v.pipe(v.string(), v.minLength(1, 'error.required'))
})

function validate(): boolean {
  validationBag.value.clear()
  if (!enabled.value) {
    return true
  }
  const result = v.safeParse(schema, {
    days: selectedDays.value,
    hour: hour.value,
    randomDelay: randomDelay.value
  })
  if (!result.success) {
    for (const issue of result.issues) {
      const field = issue.path?.[0]?.key
      if (typeof field === 'string') {
        // server errors use the API names
        validationBag.value.set(field === 'randomDelay' ? 'random_delay' : field, issue.message)
      }
    }
  }
  return result.success
}

// move the focus to the first invalid field, in the order of the form
async function focusFirstInvalidField() {
  await nextTick()
  if (validationBag.value.has('days')) {
    daysCombobox.value?.focus()
  } else if (validationBag.value.has('hour')) {
    hourListbox.value?.focus()
  } else if (validationBag.value.has('random_delay')) {
    randomDelayListbox.value?.focus()
  }
}

const {
  mutate,
  reset,
  isPending: isSaving,
  isError: isSavingError,
  error: savingError
} = useMutation({
  mutationFn: (payload: SetAutomaticSystemUpdatesPayload) =>
    ubusCall('ns.update', 'set-automatic-system-updates', payload),
  onSuccess: async () => {
    await Promise.all([
      uci.getChanges(),
      queryClient.invalidateQueries({ queryKey: AUTOMATIC_SYSTEM_UPDATES_KEY })
    ])
    emit('close')
  },
  onError: (e: Error) => {
    if (e instanceof ValidationError) {
      validationBag.value = e.errorBag
      focusFirstInvalidField()
    }
  }
})

function save() {
  if (!validate()) {
    focusFirstInvalidField()
    return
  }
  mutate({
    enabled: enabled.value,
    days: [...selectedDays.value].sort((a, b) => a - b),
    hour: Number(hour.value),
    random_delay: Number(randomDelay.value)
  })
}

const fieldsDisabled = computed(() => !enabled.value || isSaving.value)
</script>

<template>
  <NeSideDrawer
    :is-shown="isShown"
    :title="t('standalone.update.edit_automatic_image_updates')"
    :close-aria-label="t('common.shell.close_side_drawer')"
    @close="emit('close')"
  >
    <form class="space-y-6" @submit.prevent="save">
      <NeInlineNotification
        v-if="isSavingError && validationBag.size < 1"
        kind="error"
        :title="t('standalone.update.cannot_save_automatic_image_updates')"
        :description="t(getAxiosErrorMessage(savingError))"
      />
      <NeToggle
        v-model="enabled"
        :disabled="isSaving"
        :label="enabled ? t('common.enabled') : t('common.disabled')"
        :top-label="t('standalone.update.automatic_image_updates')"
      />
      <NeMultiselectCombobox
        ref="daysCombobox"
        v-model="days"
        :label="t('standalone.update.days')"
        :options="dayOptions"
        :placeholder="t('ne_combobox.choose_multiple')"
        :disabled="fieldsDisabled"
        :invalid-message="t(validationBag.getFirstI18nKeyFor('days'))"
        :optional-label="t('common.optional')"
        :no-results-label="t('ne_combobox.no_results')"
        :limited-options-label="t('ne_combobox.limited_options_label')"
        :no-options-label="t('ne_combobox.no_options_label')"
        :user-input-label="t('ne_combobox.user_input_label')"
        :remove-label="t('common.remove')"
      />
      <NeListbox
        ref="hourListbox"
        v-model="hour"
        :label="t('standalone.update.start_time')"
        :options="hourOptions"
        :disabled="fieldsDisabled"
        :helper-text="t('standalone.update.start_time_helper', { timezone: config.timezone })"
        :invalid-message="t(validationBag.getFirstI18nKeyFor('hour'))"
        :no-options-label="t('ne_dropdown_filter.no_options')"
        :optional-label="t('common.optional')"
      />
      <NeListbox
        ref="randomDelayListbox"
        v-model="randomDelay"
        :label="t('standalone.update.random_delay')"
        :options="randomDelayOptions"
        :disabled="fieldsDisabled"
        :helper-text="t('standalone.update.random_delay_helper')"
        :invalid-message="t(validationBag.getFirstI18nKeyFor('random_delay'))"
        :no-options-label="t('ne_dropdown_filter.no_options')"
        :optional-label="t('common.optional')"
      />
      <NeInlineNotification
        v-if="nextCheck"
        kind="info"
        :title="t('standalone.update.next_check')"
        :description="nextCheck"
      />
      <NeInlineNotification
        kind="warning"
        :title="t('standalone.update.automatic_image_updates_reboot_title')"
        :description="t('standalone.update.automatic_image_updates_reboot_description')"
      />
      <hr />
      <div class="flex justify-end gap-4">
        <NeButton kind="tertiary" :disabled="isSaving" @click="emit('close')">
          {{ t('common.cancel') }}
        </NeButton>
        <NeButton kind="primary" type="submit" :disabled="isSaving" :loading="isSaving">
          {{ t('common.save') }}
        </NeButton>
      </div>
    </form>
  </NeSideDrawer>
</template>
