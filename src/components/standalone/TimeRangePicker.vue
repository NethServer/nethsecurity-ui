<!--
  Copyright (C) 2026 Nethesis S.r.l.
  SPDX-License-Identifier: GPL-3.0-or-later
-->

<script lang="ts" setup>
import { computed, ref, useId, useTemplateRef, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import { onClickOutside } from '@vueuse/core'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import { faCheck, faChevronDown, faClock } from '@fortawesome/free-solid-svg-icons'
import { NeButton, NeDatePicker, NeHeading } from '@nethesis/vue-components'

const { options, selected, label, start, end } = defineProps<{
  options: { id: string; label: string }[]
  // id of the quick range in use, empty for an absolute range
  selected: string
  label: string
  // the range in view, in ms
  start: number
  end: number
}>()

const emit = defineEmits<{
  select: [id: string]
  apply: [start: number, end: number]
}>()

const { t, locale } = useI18n()

const open = ref(false)
const panelId = useId()
const root = useTemplateRef('root')
const fromDate = ref<Date | null>(null)
const toDate = ref<Date | null>(null)
const invalidRange = ref(false)
// read when the panel opens, so a refresh doesn't move the limit under the pointer
const maxDate = ref(new Date())

const pickerLabels = computed(() => ({
  chooseDateLabel: t('ne_date_picker.choose_date'),
  chooseTimeLabel: t('ne_date_picker.choose_time'),
  cancelLabel: t('common.cancel'),
  selectLabel: t('ne_date_picker.select'),
  unavailableDateLabel: t('ne_date_picker.unavailable_date'),
  unavailableTimeLabel: t('ne_date_picker.unavailable_time'),
  previousMonthLabel: t('ne_date_picker.previous_month'),
  nextMonthLabel: t('ne_date_picker.next_month'),
  previousYearLabel: t('ne_date_picker.previous_year'),
  nextYearLabel: t('ne_date_picker.next_year'),
  previousYearsLabel: t('ne_date_picker.previous_years'),
  nextYearsLabel: t('ne_date_picker.next_years'),
  chooseMonthLabel: t('ne_date_picker.choose_month'),
  chooseYearLabel: t('ne_date_picker.choose_year'),
  hoursLabel: t('ne_date_picker.hours'),
  minutesLabel: t('ne_date_picker.minutes'),
  dayPeriodLabel: t('ne_date_picker.day_period'),
  increaseHoursLabel: t('ne_date_picker.increase_hours'),
  decreaseHoursLabel: t('ne_date_picker.decrease_hours'),
  increaseMinutesLabel: t('ne_date_picker.increase_minutes'),
  decreaseMinutesLabel: t('ne_date_picker.decrease_minutes')
}))

// NeDatePicker teleports its calendar to the body, a click in it must not close the panel
onClickOutside(root, () => (open.value = false), {
  ignore: ['[role="dialog"][aria-modal="true"]']
})

watch([fromDate, toDate], () => (invalidRange.value = false))

function toggle() {
  if (!open.value) {
    maxDate.value = new Date()
    fromDate.value = new Date(start)
    toDate.value = new Date(end)
  }
  open.value = !open.value
}

function applyAbsolute() {
  if (!fromDate.value || !toDate.value) {
    invalidRange.value = true
    return
  }
  // the fields show minutes, drop the seconds they could carry from the current range
  const rangeStart = Math.floor(fromDate.value.getTime() / 60_000) * 60_000
  const rangeEnd = Math.floor(toDate.value.getTime() / 60_000) * 60_000
  if (rangeStart >= rangeEnd) {
    invalidRange.value = true
    return
  }
  apply(rangeStart, rangeEnd)
}

function apply(rangeStart: number, rangeEnd: number) {
  emit('apply', rangeStart, rangeEnd)
  open.value = false
}

function select(id: string) {
  emit('select', id)
  open.value = false
}
</script>

<template>
  <div ref="root" class="relative" @keydown.escape="open = false">
    <button
      type="button"
      class="flex items-center gap-2 rounded-md px-2.5 py-1.5 text-sm font-medium text-gray-700 shadow-sm ring-1 ring-gray-300 transition-colors duration-200 hover:bg-gray-200/70 hover:text-gray-800 focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 focus:ring-offset-white focus:outline-hidden dark:text-gray-100 dark:ring-gray-500 dark:hover:bg-gray-600/30 dark:hover:text-gray-50 dark:focus:ring-primary-300 dark:focus:ring-offset-primary-950"
      :aria-expanded="open"
      :aria-controls="panelId"
      @click="toggle"
    >
      <FontAwesomeIcon :icon="faClock" class="size-4" aria-hidden="true" />
      <!-- read as "Time range: Last hour", an aria-label would hide the range itself -->
      <span class="sr-only">{{ t('common.time_range') }}:</span>
      <span class="tabular-nums">{{ label }}</span>
      <FontAwesomeIcon :icon="faChevronDown" class="size-3" aria-hidden="true" />
    </button>
    <div
      v-if="open"
      :id="panelId"
      class="absolute right-0 z-20 mt-2 flex w-max flex-col gap-6 rounded-lg bg-white p-4 shadow-lg ring-1 ring-gray-200 sm:flex-row dark:bg-gray-950 dark:ring-gray-700"
    >
      <div class="flex flex-col gap-4 sm:w-64">
        <NeHeading tag="h6">{{ t('common.absolute_time_range') }}</NeHeading>
        <NeDatePicker
          v-model="fromDate"
          v-bind="pickerLabels"
          type="datetime"
          :label="t('common.from')"
          :clearable="false"
          :max="maxDate"
          :locale="locale"
          :week-start="1"
        />
        <NeDatePicker
          v-model="toDate"
          v-bind="pickerLabels"
          type="datetime"
          :label="t('common.to')"
          :clearable="false"
          :max="maxDate"
          :locale="locale"
          :week-start="1"
          :invalid-message="invalidRange ? t('common.invalid_time_range') : ''"
        />
        <div>
          <NeButton kind="primary" @click="applyAbsolute">
            {{ t('common.apply_time_range') }}
          </NeButton>
        </div>
      </div>
      <div class="sm:w-48">
        <NeHeading tag="h6" class="mb-3">{{ t('common.quick_ranges') }}</NeHeading>
        <ul>
          <li v-for="option in options" :key="option.id">
            <button
              type="button"
              class="flex w-full items-center justify-between rounded-md px-3 py-2 text-left text-sm text-gray-700 hover:bg-gray-100 focus:ring-2 focus:ring-primary-500 focus:outline-none dark:text-gray-200 dark:hover:bg-gray-800 dark:focus:ring-primary-300"
              :aria-current="option.id === selected"
              @click="select(option.id)"
            >
              {{ option.label }}
              <FontAwesomeIcon
                v-if="option.id === selected"
                :icon="faCheck"
                class="size-3 text-primary-600 dark:text-primary-400"
                aria-hidden="true"
              />
            </button>
          </li>
        </ul>
      </div>
    </div>
  </div>
</template>
