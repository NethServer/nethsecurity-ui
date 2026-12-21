<!--
  Copyright (C) 2024 Nethesis S.r.l.
  SPDX-License-Identifier: GPL-3.0-or-later
-->

<script setup lang="ts">
import { type PropType } from 'vue'
import { useI18n } from 'vue-i18n'
import { NeTooltip } from '@nethesis/vue-components'
import type { HostSet } from '@/composables/useHostSets'
import { useObjects } from '@/composables/useObjects'
import HostSetTooltip from './HostSetTooltip.vue'

const MAX_RECORDS = 3

const props = defineProps({
  records: {
    type: Array as PropType<string[]>,
    required: true
  },
  allHostSets: {
    type: Array as PropType<HostSet[]>
  }
})

const { t } = useI18n()
const { getObjectIcon } = useObjects()

function getRecord(record: string) {
  return props.allHostSets?.find((hostSet) => hostSet.id === record)
}

function getRecordName(record: string) {
  return record.includes('/ns_') ? getRecord(record)?.name || '-' : record
}
</script>

<template>
  <div class="flex flex-wrap gap-3">
    <span v-for="record in records.slice(0, MAX_RECORDS)" :key="record">
      <span v-if="record.includes('/ns_')">
        <HostSetTooltip :host-set-id="record" :all-host-sets="allHostSets" />
      </span>
      <span v-else>{{ record }}</span>
    </span>
    <!-- show +n others -->
    <NeTooltip v-if="records.length > MAX_RECORDS" trigger-event="mouseenter focus" placement="top">
      <template #trigger>
        <span
          tabindex="0"
          class="text-primary-700 focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:outline-hidden dark:text-primary-500 dark:focus-visible:ring-primary-300"
        >
          {{
            t(
              'common.plus_num_others',
              { num: records.length - MAX_RECORDS },
              records.length - MAX_RECORDS
            )
          }}
          <!-- screen readers don't announce the tooltip -->
          <span class="sr-only">{{
            records.slice(MAX_RECORDS).map(getRecordName).join(', ')
          }}</span>
        </span>
      </template>
      <template #content>
        <ul class="list-inside list-disc space-y-1">
          <li v-for="record in records.slice(MAX_RECORDS)" :key="record">
            <span v-if="record.includes('/ns_')" class="inline-flex items-center gap-1.5">
              <font-awesome-icon
                :icon="getObjectIcon(getRecord(record)?.subtype || '')"
                class="h-4 w-4"
                aria-hidden="true"
              />
              {{ getRecordName(record) }}
            </span>
            <span v-else>{{ record }}</span>
          </li>
        </ul>
      </template>
    </NeTooltip>
  </div>
</template>
