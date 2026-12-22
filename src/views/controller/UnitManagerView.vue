<!--
  Copyright (C) 2024 Nethesis S.r.l.
  SPDX-License-Identifier: GPL-3.0-or-later
-->

<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from 'vue'
import { isEmpty } from 'lodash-es'
import { MAX_NO_SUBSCRIPTION_UNITS, type Unit, useUnitsStore } from '@/stores/controller/units'
import {
  NeButton,
  NeCard,
  NeDropdown,
  NeEmptyState,
  NeHeading,
  NeProgressBar,
  NeSkeleton,
  NeTextInput,
  NeTooltip
} from '@nethesis/vue-components'
import { useI18n } from 'vue-i18n'
import UnitsTable from '@/components/controller/units/UnitsTable.vue'
import AddUnitModal from '@/components/controller/units/AddUnitModal.vue'
import SendOrRevokeSshKeyDrawer from '@/components/controller/units/SendOrRevokeSshKeyDrawer.vue'
import { useDefaultsStore } from '@/stores/controller/defaults'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import ScheduleUpdateDrawer from '@/components/controller/units/ScheduleUpdateDrawer.vue'
import AbortUpdateModal from '@/components/controller/units/CancelUpdateModal.vue'
import UpdateUnitsPackagesModal from '@/components/controller/units/UpdateUnitsPackagesModal.vue'
import BatchUnitImageUpdate from '@/components/controller/units/BatchUnitImageUpdate.vue'
import AutomaticImageUpdatesUnitsDrawer from '@/components/controller/units/AutomaticImageUpdatesUnitsDrawer.vue'
import {
  faArrowsRotate,
  faCalendarCheck,
  faChevronDown,
  faCircleInfo,
  faCircleMinus,
  faCirclePlus,
  faKey,
  faServer
} from '@fortawesome/free-solid-svg-icons'
import { useLoginStore } from '@/stores/controller/controllerLogin'

export type SendOrRevokeAction = 'send' | 'revoke'

const GET_UNITS_REFRESH_INTERVAL = 10000
const { t } = useI18n()
const unitsStore = useUnitsStore()
const defaultsStore = useDefaultsStore()
const loginStore = useLoginStore()

const textFilter = ref('')
const isShownAddUnitModal = ref(false)
const getUnitsIntervalId = ref(0)
const isUnitsSkeletonEnabled = ref(true)
const isShownSendOrRevokeSshKeyDrawer = ref(false)
const sendOrRevokeAction = ref<SendOrRevokeAction>('send')
const unitToUpdate = ref<Unit>()
const unitToAbortUpdate = ref<Unit>()
const unitToUpgradePackages = ref<Unit>()
const showBatchUnitImageUpdate = ref(false)
const isShownAutomaticImageUpdatesDrawer = ref(false)
const unitToEditAutomaticImageUpdates = ref<Unit>()

const filteredUnits = computed(() => {
  if (!textFilter.value) {
    // no filter
    return unitsStore.units
  } else {
    // filter units
    return unitsStore.units.filter((unit) => searchStringInUnit(unit, textFilter.value))
  }
})

const isShownUnitsSkeleton = computed(() => {
  return unitsStore.loadingListUnits && isUnitsSkeletonEnabled.value
})

const isAddUnitDisabled = computed(() => {
  return !(
    defaultsStore.defaultsLoaded &&
    (defaultsStore.validSubscription || unitsStore.units.length < MAX_NO_SUBSCRIPTION_UNITS)
  )
})

function searchStringInUnit(unit: Unit, queryText: string) {
  const regex = /[^a-zA-Z0-9-]/g
  queryText = queryText.replace(regex, '')
  let found = false

  // search in unit ID
  found = new RegExp(queryText, 'i').test(unit.id?.replace(regex, ''))
  if (found) {
    return true
  }

  // search in unit name
  found = new RegExp(queryText, 'i').test(unit.info?.unit_name?.replace(regex, ''))
  if (found) {
    return true
  }

  // search in installed version
  found = new RegExp(queryText, 'i').test(unit.info?.version?.replace(regex, ''))
  if (found) {
    return true
  }

  // search in unit description
  found = new RegExp(queryText, 'i').test((unit.info?.description || '').replace(regex, ''))
  if (found) {
    return true
  }
  return false
}

onMounted(() => {
  defaultsStore.getDefaults()
  loadData()

  // periodically retrieve units data
  getUnitsIntervalId.value = setInterval(unitsStore.getUnits, GET_UNITS_REFRESH_INTERVAL)
})

onUnmounted(() => {
  if (getUnitsIntervalId.value) {
    clearInterval(getUnitsIntervalId.value)
  }
})

async function loadData() {
  isUnitsSkeletonEnabled.value = true
  await unitsStore.getUnits()
  isUnitsSkeletonEnabled.value = false
}

function showSendSshKeyDrawer() {
  sendOrRevokeAction.value = 'send'
  isShownSendOrRevokeSshKeyDrawer.value = true
}

function showRevokeSshKeyDrawer() {
  sendOrRevokeAction.value = 'revoke'
  isShownSendOrRevokeSshKeyDrawer.value = true
}

function showAutomaticImageUpdatesDrawer(unit?: Unit) {
  unitToEditAutomaticImageUpdates.value = unit
  isShownAutomaticImageUpdatesDrawer.value = true
}

function getBulkActionsKebabMenuItems() {
  return [
    {
      id: 'scheduleSystemUpdate',
      label: t('standalone.update.update_system', 2),
      icon: faArrowsRotate,
      action: () => (showBatchUnitImageUpdate.value = true)
    },
    {
      id: 'editAutomaticImageUpdates',
      label: t('standalone.update.edit_automatic_image_updates'),
      icon: faCalendarCheck,
      action: () => showAutomaticImageUpdatesDrawer()
    },
    {
      id: 'sendSshKey',
      label: t('controller.units.send_ssh_public_key'),
      icon: faKey,
      action: () => showSendSshKeyDrawer()
    },
    {
      id: 'revokeSshKey',
      label: t('controller.units.revoke_ssh_public_key'),
      icon: faCircleMinus,
      action: () => showRevokeSshKeyDrawer()
    }
  ]
}
</script>

<template>
  <div>
    <div>
      <div class="flex flex-col justify-between md:flex-row md:items-center">
        <NeHeading tag="h3" class="mb-7">{{ t('controller.units.title') }}</NeHeading>
        <div class="mb-6 text-sm text-gray-500 dark:text-gray-400">
          {{ t('common.data_updated_every_seconds', { seconds: 10 }) }}
        </div>
      </div>
      <div class="mb-10 flex flex-col justify-between gap-6 2xl:flex-row">
        <!-- page description -->
        <div class="max-w-2xl text-gray-500 dark:text-gray-400">
          {{ t('controller.units.page_description') }}
        </div>
        <!-- units left -->
        <NeCard
          v-if="
            defaultsStore.defaultsLoaded && !defaultsStore.validSubscription && loginStore.isAdmin
          "
          :title="
            t(
              'controller.units.num_units_left',
              {
                num: MAX_NO_SUBSCRIPTION_UNITS - unitsStore.units.length
              },
              MAX_NO_SUBSCRIPTION_UNITS - unitsStore.units.length
            )
          "
          class="w-96"
        >
          <template #titleTooltip>
            <NeTooltip>
              <template #content>
                <span>
                  {{
                    t('controller.units.num_units_left_tooltip', {
                      num: unitsStore.units.length,
                      max: MAX_NO_SUBSCRIPTION_UNITS
                    })
                  }}
                </span>
              </template>
            </NeTooltip>
          </template>
          <NeProgressBar
            color="custom"
            custom-color-classes="bg-linear-to-r from-indigo-400 to-indigo-700"
            :progress="(unitsStore.units.length / MAX_NO_SUBSCRIPTION_UNITS) * 100"
            size="sm"
          />
        </NeCard>
      </div>
    </div>
    <div class="mb-6 flex flex-col-reverse items-start justify-between gap-6 xl:flex-row">
      <!-- text filter -->
      <div class="flex items-center gap-4">
        <NeTextInput
          v-model.trim="textFilter"
          :placeholder="t('controller.units.filter_units')"
          :disabled="isShownUnitsSkeleton"
          class="max-w-xs"
        />
        <NeButton
          kind="tertiary"
          :disabled="isShownUnitsSkeleton || !textFilter"
          @click="textFilter = ''"
        >
          {{ t('common.clear_filter') }}
        </NeButton>
      </div>
      <div>
        <!-- buttons -->
        <div v-if="!isShownUnitsSkeleton" class="flex shrink-0 flex-row-reverse gap-4 xl:flex-row">
          <!-- allow adding a new unit if the controller has a valid subscription, or the number of units is lower than MAX_NO_SUBSCRIPTION_UNITS -->
          <NeButton
            v-if="loginStore.isAdmin"
            kind="tertiary"
            size="lg"
            :disabled="isAddUnitDisabled"
            class="shrink-0"
            @click="isShownAddUnitModal = true"
          >
            <template #prefix>
              <FontAwesomeIcon :icon="faCirclePlus" aria-hidden="true" />
            </template>
            {{ t('controller.units.add_unit') }}
          </NeButton>
          <!-- bulk actions -->
          <NeDropdown
            :items="getBulkActionsKebabMenuItems()"
            :open-menu-aria-label="t('controller.units.open_actions_menu')"
            align-to-right
          >
            <template #button>
              <NeButton kind="secondary">
                {{ t('controller.units.actions') }}
                <template #suffix>
                  <font-awesome-icon :icon="faChevronDown" class="h-4 w-4" aria-hidden="true" />
                </template>
              </NeButton>
            </template>
          </NeDropdown>
        </div>
      </div>
    </div>
    <div>
      <!-- skeleton -->
      <template v-if="isShownUnitsSkeleton && isUnitsSkeletonEnabled">
        <NeSkeleton :lines="7" size="lg" />
      </template>
      <template v-else>
        <!-- empty state -->
        <template v-if="isEmpty(unitsStore.units)">
          <NeEmptyState
            :title="t('controller.units.no_units_configured')"
            :icon="faServer"
            class="mt-4"
          >
            <NeButton
              v-if="loginStore.isAdmin"
              kind="primary"
              size="lg"
              @click="isShownAddUnitModal = true"
            >
              <template #prefix>
                <FontAwesomeIcon :icon="faCirclePlus" aria-hidden="true" />
              </template>
              {{ t('controller.units.add_unit') }}</NeButton
            >
          </NeEmptyState>
        </template>
        <!-- no rule matching filter -->
        <template v-else-if="isEmpty(filteredUnits)">
          <NeEmptyState
            :title="t('controller.units.no_units_found')"
            :description="t('common.try_changing_search_filter')"
            :icon="faCircleInfo"
            class="mt-4"
          >
            <NeButton kind="tertiary" @click="textFilter = ''">
              {{ t('common.clear_filter') }}</NeButton
            >
          </NeEmptyState>
        </template>
        <!-- units table -->
        <UnitsTable
          v-else
          :filtered-units="filteredUnits"
          @reload-data="loadData"
          @schedule-update="unitToUpdate = $event"
          @abort-update="unitToAbortUpdate = $event"
          @upgrade-unit-packages="unitToUpgradePackages = $event"
          @edit-automatic-image-updates="showAutomaticImageUpdatesDrawer"
        />
      </template>
    </div>

    <!-- add unit modal -->
    <AddUnitModal
      :visible="isShownAddUnitModal"
      @close="isShownAddUnitModal = false"
      @reload-data="loadData"
    />

    <!-- send/revoke ssh key drawer -->
    <SendOrRevokeSshKeyDrawer
      :is-shown="isShownSendOrRevokeSshKeyDrawer"
      :action="sendOrRevokeAction"
      @close="isShownSendOrRevokeSshKeyDrawer = false"
    />

    <ScheduleUpdateDrawer :unit="unitToUpdate" @close="unitToUpdate = undefined" />

    <AbortUpdateModal :unit="unitToAbortUpdate" @close="unitToAbortUpdate = undefined" />

    <UpdateUnitsPackagesModal
      :unit="unitToUpgradePackages"
      @close="unitToUpgradePackages = undefined"
    />

    <BatchUnitImageUpdate
      :show="showBatchUnitImageUpdate"
      @close="showBatchUnitImageUpdate = false"
    />

    <AutomaticImageUpdatesUnitsDrawer
      :is-shown="isShownAutomaticImageUpdatesDrawer"
      :unit="unitToEditAutomaticImageUpdates"
      @close="isShownAutomaticImageUpdatesDrawer = false"
    />
  </div>
</template>
