<!--
  Copyright (C) 2026 Nethesis S.r.l.
  SPDX-License-Identifier: GPL-3.0-or-later
-->

<script setup lang="ts">
import { watch } from 'vue'
import { useI18n } from 'vue-i18n'
import { getAxiosErrorMessage, NeInlineNotification, NeModal } from '@nethesis/vue-components'
import { ubusCall } from '@/lib/standalone/ubus'
import { useMutation, useQueryClient } from '@tanstack/vue-query'
import { useUciPendingChangesStore } from '@/stores/standalone/uciPendingChanges'

const { visible = false } = defineProps<{
  visible?: boolean
}>()

const emit = defineEmits<{
  close: []
}>()

const { t } = useI18n()

const queryClient = useQueryClient()
const uci = useUciPendingChangesStore()

const {
  mutate: hideWarning,
  isPending,
  error,
  reset
} = useMutation({
  mutationFn: () => ubusCall('ns.account', 'hide-admins-warning'),
  onSuccess: () =>
    Promise.all([
      queryClient.invalidateQueries({ queryKey: ['account', 'info'] }),
      uci.getChanges()
    ])
})

watch(
  () => visible,
  (isShown) => {
    if (isShown) {
      reset()
    }
  }
)
</script>

<template>
  <NeModal
    :visible="visible"
    kind="warning"
    :title="t('standalone.dashboard.hide_warning')"
    :primary-label="t('standalone.dashboard.hide')"
    :cancel-label="t('common.cancel')"
    :primary-button-loading="isPending"
    :primary-button-disabled="isPending"
    :close-aria-label="t('common.close')"
    @close="emit('close')"
    @primary-click="hideWarning(undefined, { onSuccess: () => emit('close') })"
  >
    {{ t('standalone.dashboard.hide_admins_warning_description') }}
    <NeInlineNotification
      v-if="error"
      kind="error"
      :title="t('error.cannot_hide_admins_warning')"
      :description="t(getAxiosErrorMessage(error))"
      class="mt-4"
    />
  </NeModal>
</template>
