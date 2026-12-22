<!--
  Copyright (C) 2026 Nethesis S.r.l.
  SPDX-License-Identifier: GPL-3.0-or-later
-->

<script setup lang="ts">
import {
  getAxiosErrorMessage,
  NeButton,
  NeInlineNotification,
  NeListbox,
  NeMultiselectCombobox,
  type NeMultiselectComboboxOption,
  NeSideDrawer,
  NeSkeleton,
  NeToggle,
  NeTooltip
} from '@nethesis/vue-components'
import { faCircleInfo } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import { useMutation, useQuery, useQueryClient } from '@tanstack/vue-query'
import { isAxiosError } from 'axios'
import * as v from 'valibot'
import { computed, nextTick, ref, useTemplateRef, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import {
  type AutomaticSystemUpdates,
  type GetAutomaticSystemUpdatesResponse,
  getNextCheckDate,
  RANDOM_DELAY_MINUTES,
  supportsAutomaticSystemUpdates,
  WEEK_DAYS_FROM_MONDAY
} from '@/composables/useAutomaticSystemUpdates'
import { ubusCallFromController } from '@/lib/standalone/ubus'
import { MessageBag } from '@/lib/validation'
import { type Unit, useUnitsStore } from '@/stores/controller/units'
import { useNotificationsStore } from '@/stores/notifications'

type SetAutomaticSystemUpdatesPayload = Pick<AutomaticSystemUpdates, 'enabled' | 'days' | 'hour'>

type FailedUnit = { id: string; label: string; reason: string }

// same default start hour as ns.update set-automatic-system-updates
const DEFAULT_HOUR = '3'
const HOURS = Array.from({ length: 24 }, (_, hour) => hour)
// show the toast once the closing animation of the drawer has ended
const TOAST_DELAY_MS = 500

// without unit, the drawer lets the user choose the units; with unit, it edits that unit only
const { isShown, unit = undefined } = defineProps<{
  isShown: boolean
  unit?: Unit
}>()

const emit = defineEmits<{ close: [] }>()

const { t, locale } = useI18n()
const queryClient = useQueryClient()
const unitsStore = useUnitsStore()
const notificationsStore = useNotificationsStore()

const selectedUnits = ref<NeMultiselectComboboxOption[]>([])
const enabled = ref(true)
const days = ref<NeMultiselectComboboxOption[]>([])
const hour = ref(DEFAULT_HOUR)
const validationBag = ref(new MessageBag())
const failedUnits = ref<FailedUnit[]>([])
// the form of a single unit is filled once, with the configuration read after the drawer opens
const isFormFilled = ref(false)
const openedAt = ref(0)

const unitsCombobox = useTemplateRef<{ focus: () => void }>('unitsCombobox')
const daysCombobox = useTemplateRef<{ focus: () => void }>('daysCombobox')
const hourListbox = useTemplateRef<{ focus: () => void }>('hourListbox')

// times of day and days of the week are formatted as moments of this week, from today at
// 00:00 in UTC: UTC has no daylight saving time, so every hour exists
const midnight = new Date().setUTCHours(0, 0, 0, 0)
const startOfWeek = midnight - new Date(midnight).getUTCDay() * 86_400_000
const timeFormat = computed(
  () =>
    new Intl.DateTimeFormat(locale.value, { hour: '2-digit', minute: '2-digit', timeZone: 'UTC' })
)

function getUnitOption(unit: Unit): NeMultiselectComboboxOption {
  const supported = supportsAutomaticSystemUpdates(unit)
  let description = unit.info?.unit_name ? unit.id : ''
  if (!supported) {
    description = t('controller.units.not_supported')
  }
  return {
    id: unit.id,
    label: unit.info?.unit_name || unit.id,
    description,
    disabled: !supported
  }
}

// connected units: the ones with an older version are shown, but can't be selected
const unitOptions = computed(() =>
  unitsStore.units.filter((unit) => unit.connected).map(getUnitOption)
)

const selectableUnitOptions = computed(() => unitOptions.value.filter((unit) => !unit.disabled))

const hasUnsupportedUnits = computed(() => unitOptions.value.some((unit) => unit.disabled))

const allUnitsSelected = computed(
  () =>
    selectableUnitOptions.value.length > 0 &&
    selectedUnits.value.length === selectableUnitOptions.value.length
)

const unitLabel = computed(() => (unit ? unit.info?.unit_name || unit.id : ''))

// configuration of the single unit, read again every time the drawer opens
const {
  data: unitConfig,
  dataUpdatedAt: unitConfigUpdatedAt,
  isError: isUnitConfigError,
  error: unitConfigError
} = useQuery({
  queryKey: computed(() => ['controller', 'units', unit?.id, 'automatic-system-updates']),
  queryFn: ({ signal }) =>
    ubusCallFromController('ns.update', 'get-automatic-system-updates', {}, unit!.id, {
      signal
    }) as Promise<GetAutomaticSystemUpdatesResponse>,
  select: (res) => res.data,
  enabled: computed(() => isShown && !!unit),
  // the schedule can change on the unit: never start the form from a previous reading
  staleTime: 0
})

const isHaEnabled = computed(() => !!unit && isFormFilled.value && !!unitConfig.value?.ha_enabled)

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

const selectedDays = computed(() => days.value.map((day) => Number(day.id)))

// every time the drawer opens, the form starts from the defaults: the units chosen in the
// drawer can have different schedules, and saving replaces the schedule of each of them
watch(
  () => isShown,
  (shown) => {
    if (shown) {
      selectedUnits.value = unit ? [getUnitOption(unit)] : []
      enabled.value = true
      days.value = []
      hour.value = DEFAULT_HOUR
      validationBag.value.clear()
      failedUnits.value = []
      isFormFilled.value = false
      openedAt.value = Date.now()
    }
  },
  { immediate: true }
)

// a single unit with automatic image updates enabled starts from its schedule
watch(
  [unitConfig, unitConfigUpdatedAt],
  ([config, updatedAt]) => {
    // the cached configuration of a previous opening is ignored until the new one arrives
    if (!isShown || !unit || !config || isFormFilled.value || updatedAt < openedAt.value) {
      return
    }
    isFormFilled.value = true
    if (config.enabled) {
      enabled.value = true
      days.value = dayOptions.value.filter((option) => config.days.includes(Number(option.id)))
      hour.value = String(config.hour)
    }
  },
  { immediate: true }
)

// the error of a field goes away as soon as the field gets a value
watch(selectedUnits, (units) => {
  if (units.length) {
    validationBag.value.delete('units')
  }
})

watch(days, (selection) => {
  if (selection.length) {
    validationBag.value.delete('days')
  }
})

watch(hour, (value) => {
  if (value !== '') {
    validationBag.value.delete('hour')
  }
})

// days and hour are not required when automatic image updates are disabled
watch(enabled, (isEnabled) => {
  if (!isEnabled) {
    validationBag.value.delete('days')
    validationBag.value.delete('hour')
  }
})

// the next check is shown for a single unit only: the selected units can be in different time zones
const nextCheck = computed(() => {
  const timezone = unitConfig.value?.timezone
  if (!unit || !timezone || !enabled.value || hour.value === '') {
    return ''
  }
  const date = getNextCheckDate(selectedDays.value, Number(hour.value), timezone)
  if (!date) {
    return ''
  }
  return t('standalone.update.next_check_description', {
    date: new Intl.DateTimeFormat(locale.value, {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      timeZone: timezone
    }).format(date),
    start: timeFormat.value.format(midnight + Number(hour.value) * 3_600_000),
    end: timeFormat.value.format(
      midnight + (Number(hour.value) * 60 + RANDOM_DELAY_MINUTES) * 60_000
    ),
    timezone
  })
})

const startTimeHelper = computed(() =>
  unit && unitConfig.value
    ? t('standalone.update.start_time_helper', { timezone: unitConfig.value.timezone })
    : t('controller.units.automatic_image_updates_start_time_helper')
)

function selectAllUnits() {
  selectedUnits.value = selectableUnitOptions.value
}

function deselectAllUnits() {
  selectedUnits.value = []
}

const unitsSchema = v.object({
  units: v.pipe(v.array(v.string()), v.minLength(1, 'error.required_option'))
})

const scheduleSchema = v.object({
  days: v.pipe(v.array(v.number()), v.minLength(1, 'standalone.update.select_at_least_one_day')),
  hour: v.pipe(v.string(), v.minLength(1, 'error.required'))
})

function validate(): boolean {
  validationBag.value.clear()
  const issues = [
    ...(v.safeParse(unitsSchema, { units: selectedUnits.value.map((u) => u.id) }).issues ?? []),
    // days and hour are ignored when automatic image updates are disabled
    ...((enabled.value &&
      v.safeParse(scheduleSchema, { days: selectedDays.value, hour: hour.value }).issues) ||
      [])
  ]
  for (const issue of issues) {
    const field = issue.path?.[0]?.key
    if (typeof field === 'string') {
      validationBag.value.set(field, issue.message)
    }
  }
  return validationBag.value.size < 1
}

// move the focus to the first invalid field, in the order of the form
async function focusFirstInvalidField() {
  await nextTick()
  if (validationBag.value.has('units')) {
    unitsCombobox.value?.focus()
  } else if (validationBag.value.has('days')) {
    daysCombobox.value?.focus()
  } else if (validationBag.value.has('hour')) {
    hourListbox.value?.focus()
  }
}

function getFailureReason(error: unknown): string {
  if (isAxiosError(error) && error.response?.data?.message === 'ha_enabled') {
    return t('standalone.update.automatic_image_updates_ha_title')
  }
  return t(getAxiosErrorMessage(error))
}

const {
  mutate,
  isPending: isSaving,
  isError: isSavingError,
  error: savingError
} = useMutation({
  mutationFn: async (variables: {
    units: NeMultiselectComboboxOption[]
    payload: SetAutomaticSystemUpdatesPayload
  }): Promise<FailedUnit[]> => {
    // the schedule of each unit is replaced: the last one saved wins
    const results = await Promise.allSettled(
      variables.units.map((unit) =>
        ubusCallFromController(
          'ns.update',
          'set-automatic-system-updates',
          variables.payload,
          unit.id
        )
      )
    )
    // the units table shows the configuration saved by the controller: make it read the new one
    const savedUnitIds = variables.units
      .filter((_, index) => results[index]!.status === 'fulfilled')
      .map((unit) => unit.id)
    if (savedUnitIds.length > 0) {
      await Promise.allSettled(savedUnitIds.map((unitId) => unitsStore.getUnitInfo(unitId)))
      await unitsStore.getUnits()
    }
    return results.flatMap((result, index) => {
      if (result.status === 'fulfilled') {
        return []
      }
      const unit = variables.units[index]!
      return [{ id: unit.id, label: unit.label, reason: getFailureReason(result.reason) }]
    })
  },
  onMutate: () => {
    failedUnits.value = []
  },
  onSuccess: async (failed, variables) => {
    if (failed.length > 0) {
      // keep only the units to try again
      failedUnits.value = failed
      const failedIds = new Set(failed.map((unit) => unit.id))
      selectedUnits.value = variables.units.filter((unit) => failedIds.has(unit.id))
      return
    }
    const description = unit
      ? t('controller.units.automatic_image_updates_saved_on_unit', { unit: unitLabel.value })
      : t('controller.units.automatic_image_updates_saved_on_n_units', variables.units.length)
    await queryClient.invalidateQueries({ queryKey: ['controller', 'units'] })
    emit('close')
    setTimeout(() => {
      notificationsStore.createNotification({
        id: 'save-units-automatic-image-updates',
        kind: 'success',
        title: t('controller.units.automatic_image_updates_saved'),
        description
      })
    }, TOAST_DELAY_MS)
  }
})

function save() {
  if (!validate()) {
    focusFirstInvalidField()
    return
  }
  mutate({
    units: [...selectedUnits.value],
    payload: {
      enabled: enabled.value,
      days: [...selectedDays.value].sort((a, b) => a - b),
      hour: Number(hour.value)
    }
  })
}

function close() {
  if (!isSaving.value) {
    emit('close')
  }
}

// with a configuration that can't be read or changed, the drawer only shows why
const isUnitReadOnly = computed(() => !!unit && (isUnitConfigError.value || isHaEnabled.value))

// a single unit needs its configuration before the form can be edited
const isUnitFormBlocked = computed(
  () => !!unit && (!isFormFilled.value || isUnitConfigError.value || isHaEnabled.value)
)
const fieldsDisabled = computed(() => !enabled.value || isSaving.value)
</script>

<template>
  <NeSideDrawer
    :is-shown="isShown"
    :title="t('standalone.update.edit_automatic_image_updates')"
    :close-aria-label="t('common.shell.close_side_drawer')"
    @close="close"
  >
    <form class="space-y-6" @submit.prevent="save">
      <NeInlineNotification
        kind="info"
        :title="t('standalone.update.automatic_image_updates')"
        :description="
          unit
            ? t('controller.units.automatic_image_updates_unit_description', { unit: unitLabel })
            : t('controller.units.automatic_image_updates_batch_description')
        "
      />
      <!-- errors of the save -->
      <template v-if="failedUnits.length">
        <NeInlineNotification
          v-if="unit"
          kind="error"
          :title="t('standalone.update.cannot_save_automatic_image_updates')"
          :description="failedUnits[0]!.reason"
        />
        <NeInlineNotification
          v-else
          kind="error"
          :title="
            t('controller.units.cannot_save_automatic_image_updates_on_n_units', failedUnits.length)
          "
          :description="
            t('controller.units.cannot_save_automatic_image_updates_on_n_units_description')
          "
          :show-details-label="t('notifications.show_details')"
        >
          <template #details>
            <ul class="list-inside list-disc">
              <li v-for="failedUnit in failedUnits" :key="failedUnit.id">
                {{ failedUnit.label }}: {{ failedUnit.reason }}
              </li>
            </ul>
          </template>
        </NeInlineNotification>
      </template>
      <NeInlineNotification
        v-else-if="isSavingError"
        kind="error"
        :title="t('standalone.update.cannot_save_automatic_image_updates')"
        :description="t(getAxiosErrorMessage(savingError))"
      />
      <!-- configuration of a single unit -->
      <template v-if="unit">
        <NeInlineNotification
          v-if="isUnitConfigError"
          kind="error"
          :title="t('controller.units.cannot_retrieve_automatic_image_updates')"
          :description="t(getAxiosErrorMessage(unitConfigError))"
        />
        <NeInlineNotification
          v-else-if="isHaEnabled"
          kind="warning"
          :title="t('standalone.update.automatic_image_updates_ha_title')"
          :description="t('standalone.update.automatic_image_updates_ha_description')"
        />
        <NeSkeleton v-else-if="!isFormFilled" :lines="6" size="lg" />
      </template>
      <!-- units to configure -->
      <div v-else>
        <NeButton
          v-if="allUnitsSelected"
          kind="tertiary"
          class="-mx-2"
          :disabled="isSaving"
          @click="deselectAllUnits"
        >
          {{ t('controller.units.deselect_all_units') }}
        </NeButton>
        <NeButton
          v-else
          kind="tertiary"
          class="-mx-2"
          :disabled="isSaving || !selectableUnitOptions.length"
          @click="selectAllUnits"
        >
          {{ t('controller.units.select_all_units') }}
        </NeButton>
        <NeMultiselectCombobox
          ref="unitsCombobox"
          v-model="selectedUnits"
          class="mt-2"
          :label="t('controller.units.units')"
          :options="unitOptions"
          :placeholder="t('ne_combobox.choose_multiple')"
          :disabled="isSaving"
          :invalid-message="t(validationBag.getFirstI18nKeyFor('units'))"
          :optional-label="t('common.optional')"
          :no-results-label="t('ne_combobox.no_results')"
          :limited-options-label="t('ne_combobox.limited_options_label')"
          :no-options-label="t('controller.units.no_unit_is_currently_connected')"
          :user-input-label="t('ne_combobox.user_input_label')"
          :remove-label="t('common.remove')"
        >
          <template v-if="hasUnsupportedUnits" #tooltip>
            <!-- the wrapper of the tooltip gets the focus: only there the focus opens the tooltip -->
            <NeTooltip
              trigger-event="mouseenter focus"
              tabindex="0"
              class="inline-flex rounded-xs focus:outline-hidden focus-visible:ring-2 focus-visible:ring-primary-500 dark:focus-visible:ring-primary-300"
            >
              <template #trigger>
                <FontAwesomeIcon
                  :icon="faCircleInfo"
                  class="size-4 text-indigo-500 dark:text-indigo-300"
                  aria-hidden="true"
                />
                <span class="sr-only">
                  {{ t('controller.units.automatic_image_updates_units_tooltip') }}
                </span>
              </template>
              <template #content>
                {{ t('controller.units.automatic_image_updates_units_tooltip') }}
              </template>
            </NeTooltip>
          </template>
        </NeMultiselectCombobox>
      </div>
      <template v-if="!isUnitFormBlocked">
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
          :helper-text="startTimeHelper"
          :invalid-message="t(validationBag.getFirstI18nKeyFor('hour'))"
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
          v-if="enabled"
          kind="warning"
          :title="t('standalone.update.automatic_image_updates_reboot_title')"
          :description="t('standalone.update.automatic_image_updates_reboot_description')"
        />
      </template>
      <hr />
      <div class="flex justify-end gap-4">
        <NeButton kind="tertiary" :disabled="isSaving" @click="close">
          {{ isUnitReadOnly ? t('common.close') : t('common.cancel') }}
        </NeButton>
        <NeButton
          v-if="!isUnitReadOnly"
          kind="primary"
          type="submit"
          :disabled="isSaving || isUnitFormBlocked"
          :loading="isSaving"
        >
          {{ t('common.save') }}
        </NeButton>
      </div>
    </form>
  </NeSideDrawer>
</template>
