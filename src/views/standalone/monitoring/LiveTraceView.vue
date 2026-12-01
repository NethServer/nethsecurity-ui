<!--
  Copyright (C) 2026 Nethesis S.r.l.
  SPDX-License-Identifier: GPL-3.0-or-later
-->

<script lang="ts" setup>
import { useI18n } from 'vue-i18n'
import { NeBadgeV2, NeHeading } from '@nethesis/vue-components'
import LiveTrace from '@/components/standalone/monitoring/livetrace/LiveTrace.vue'

const { t } = useI18n()
</script>

<template>
  <div>
    <div class="mb-7 flex items-center gap-3">
      <NeHeading tag="h3">
        {{ t('standalone.live_trace.title') }}
      </NeHeading>
      <NeBadgeV2 kind="indigo">{{ t('standalone.live_trace.beta') }}</NeBadgeV2>
    </div>
    <LiveTrace />
  </div>
</template>
