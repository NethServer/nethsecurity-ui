<!--
  Copyright (C) 2025 Nethesis S.r.l.
  SPDX-License-Identifier: GPL-3.0-or-later
-->

<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { useQuery } from '@tanstack/vue-query'
import { refDebounced } from '@vueuse/core'
import {
  NeHeading,
  NeInlineNotification,
  NeModal,
  NeSkeleton,
  NeSpinner,
  byteFormat1024,
  formatDateLoc,
  getAxiosErrorMessage
} from '@nethesis/vue-components'
import { getControllerApiEndpoint } from '@/lib/config'
import { useLoginStore } from '@/stores/controller/controllerLogin'
import axios from 'axios'

type PlatformInfo = Record<string, string | number>

type PlatformInfoResponse = {
  data: PlatformInfo
}

const props = defineProps<{
  visible: boolean
}>()

const emit = defineEmits(['close'])
const loginStore = useLoginStore()

const { t } = useI18n()

// storage fields, shown in their own section in this order
const STORAGE_BYTES_KEYS = [
  'logs_storage_bytes',
  'system_metrics_storage_bytes',
  'traffic_metrics_storage_bytes',
  'total_storage_bytes'
]
const STORAGE_UPDATED_AT_KEY = 'storage_updated_at'

// loaded every time the modal opens
const {
  data: platformInfo,
  isPending,
  isFetching,
  isError,
  error
} = useQuery({
  queryKey: ['controller', 'platform'],
  queryFn: async ({ signal }) => {
    const res = await axios.get<PlatformInfoResponse>(`${getControllerApiEndpoint()}/platform`, {
      headers: {
        Authorization: `Bearer ${loginStore.token}`
      },
      signal
    })
    return res.data
  },
  select: (res) => res.data,
  enabled: computed(() => props.visible)
})

// shown only when a refresh takes more than 500 ms, and for at least 500 ms
const isUpdating = refDebounced(
  computed(() => isFetching.value && !isPending.value),
  500
)

const generalInfo = computed(() =>
  Object.entries(platformInfo.value ?? {}).filter(
    ([key]) => !STORAGE_BYTES_KEYS.includes(key) && key !== STORAGE_UPDATED_AT_KEY
  )
)

// missing until the controller calculates the storage usage the first time
const storageInfo = computed(() => {
  const info = platformInfo.value ?? {}
  const rows = STORAGE_BYTES_KEYS.filter((key) => key in info).map((key) => [
    key,
    byteFormat1024(Number(info[key]))
  ])
  if (rows.length && STORAGE_UPDATED_AT_KEY in info) {
    // the API returns a unix timestamp in seconds
    const updatedAt = new Date(Number(info[STORAGE_UPDATED_AT_KEY]) * 1000)
    rows.push([STORAGE_UPDATED_AT_KEY, formatDateLoc(updatedAt, 'PPpp')])
  }
  return rows
})

function close() {
  emit('close')
}
</script>

<template>
  <NeModal
    :visible="visible"
    kind="info"
    :title="t('common.shell.platform_info')"
    :primary-label="t('common.close')"
    :primary-action="close"
    :close-aria-label="t('common.close')"
    @close="close"
    @primary-click="close"
  >
    <div class="my-3 space-y-6">
      <div v-if="isUpdating" class="flex items-center gap-2 text-sm text-secondary-neutral">
        <NeSpinner size="4" />
        {{ t('common.updating') }}
      </div>
      <NeInlineNotification
        v-if="isError"
        kind="error"
        :title="t('error.cannot_retrieve_controller_info')"
        :description="t(getAxiosErrorMessage(error))"
      />
      <NeSkeleton v-if="isPending && !isError" :lines="4" />
      <template v-else-if="platformInfo">
        <dl class="flex flex-col gap-1 text-sm">
          <div v-for="[key, value] in generalInfo" :key="key" class="flex gap-6">
            <dt class="w-40 shrink-0 font-medium text-secondary-neutral">
              {{ t(`common.platform.${key}`, key) }}
            </dt>
            <dd class="text-primary-neutral">{{ value }}</dd>
          </div>
        </dl>
        <div v-if="storageInfo.length">
          <NeHeading tag="h6" class="mb-3">{{ t('common.platform.storage') }}</NeHeading>
          <dl class="flex flex-col gap-1 text-sm">
            <div v-for="[key, value] in storageInfo" :key="key" class="flex gap-6">
              <dt class="w-40 shrink-0 font-medium text-secondary-neutral">
                {{ t(`common.platform.${key}`) }}
              </dt>
              <dd class="text-primary-neutral">{{ value }}</dd>
            </div>
          </dl>
        </div>
      </template>
    </div>
  </NeModal>
</template>
