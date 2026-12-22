<!--
  Copyright (C) 2024 Nethesis S.r.l.
  SPDX-License-Identifier: GPL-3.0-or-later
-->

<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import {
  byteFormat1024,
  deleteFromStorage,
  formatDateLoc,
  getAxiosErrorMessage,
  getPreference,
  NeButton,
  NeDropdown,
  NeInlineNotification,
  NeLink,
  NeModal,
  NePaginator,
  NeTable,
  NeTableBody,
  NeTableCell,
  NeTableHead,
  NeTableHeadCell,
  NeTableRow,
  NeTooltip,
  NeBadgeV2,
  savePreference,
  useItemPagination,
  type NeDropdownItem
} from '@nethesis/vue-components'
import { type Unit, useUnitsStore } from '@/stores/controller/units'
import { useDefaultsStore } from '@/stores/controller/defaults'
import router from '@/router'
import { computed, onMounted, type PropType, ref } from 'vue'
import { useLoginStore } from '@/stores/controller/controllerLogin'
import RemoveUnitModal from '@/components/controller/units/RemoveUnitModal.vue'
import { coerce, gte, outside, satisfies } from 'semver'
import {
  formatSchedule,
  supportsAutomaticSystemUpdates
} from '@/composables/useAutomaticSystemUpdates'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import {
  faArrowsRotate,
  faArrowUpRightFromSquare,
  faAward,
  faCalendarCheck,
  faCircleArrowUp,
  faCircleCheck,
  faCircleInfo,
  faCircleXmark,
  faClock,
  faCloudArrowUp,
  faCopy,
  faPenToSquare,
  faSync,
  faTerminal,
  faTrash,
  faTriangleExclamation,
  faUsers
} from '@fortawesome/free-solid-svg-icons'

const props = defineProps({
  filteredUnits: {
    type: Object as PropType<Array<Unit>>,
    required: true
  }
})

// TODO: when dropdown nicely implements icons, remove this with correct imports directly in the component

const emit = defineEmits<{
  reloadData: []
  scheduleUpdate: [unit: Unit]
  abortUpdate: [unit: Unit]
  upgradeUnitPackages: [unit: Unit]
  editAutomaticImageUpdates: [unit: Unit]
}>()

const { t, locale } = useI18n()
const unitsStore = useUnitsStore()
const defaultsStore = useDefaultsStore()
const loginStore = useLoginStore()
const pageSize = ref(10)
const { currentPage, paginatedItems } = useItemPagination(() => props.filteredUnits, {
  itemsPerPage: pageSize
})

// schedule of the units of the page with automatic image updates enabled, by unit id
const automaticImageUpdatesSchedules = computed(() => {
  const schedules = new Map<string, ReturnType<typeof formatSchedule>>()
  for (const unit of paginatedItems.value) {
    const config = unit.info.automatic_system_updates
    if (config?.enabled && !config.ha_enabled) {
      schedules.set(unit.id, formatSchedule(config.days, config.hour, locale.value))
    }
  }
  return schedules
})

// status of automatic image updates of a connected unit: undefined when it is not known yet
function getAutomaticImageUpdatesStatus(
  unit: Unit
): 'enabled' | 'disabled' | 'not_supported' | undefined {
  if (!unit.connected || !unit.info.api_version) {
    return undefined
  }
  if (!supportsAutomaticSystemUpdates(unit)) {
    return 'not_supported'
  }
  const config = unit.info.automatic_system_updates
  if (!config) {
    return undefined
  }
  // automatic image updates are not available on units with high availability
  if (config.ha_enabled) {
    return 'not_supported'
  }
  return automaticImageUpdatesSchedules.value.has(unit.id) ? 'enabled' : 'disabled'
}

// why automatic image updates are not available on a unit
function getAutomaticImageUpdatesNotSupportedReason(unit: Unit): string {
  return unit.info.automatic_system_updates?.ha_enabled
    ? t('standalone.update.automatic_image_updates_ha_title')
    : t('controller.units.automatic_image_updates_not_supported')
}

const hideOpenUnitPopupsTooltip = ref(false)
const currentUnit = ref<Unit>()
const isShownRemoveUnitModal = ref(false)
const loadingOpenUnit = ref(false)
const showObsoleteApiModal = ref(false)
const showGreaterApiModal = ref(false)

const error = ref({
  openUnit: ''
})

onMounted(() => {
  hideOpenUnitPopupsTooltip.value = getPreference('hideOpenUnitPopupsTooltip', loginStore.username)
})

/**
 * True when the unit ships a UI new enough to serve it through the proxy
 */
function servesItsOwnUi(unit: Unit) {
  const uiVersion = coerce(unit.info?.ui_version)
  return uiVersion != null && gte(uiVersion, MIN_UI_VERSION_FOR_DIRECT_SERVE)
}

async function openUnit(unit: Unit, versionCheck = true) {
  error.value.openUnit = ''
  currentUnit.value = unit
  loadingOpenUnit.value = true

  try {
    await unitsStore.getUnitInfo(currentUnit.value.id)
    await unitsStore.getUnits()
    // Find the now updated unit, as the currentUnit might have changed
    currentUnit.value = unitsStore.units.find((u) => u.id == unit.id)!

    if (servesItsOwnUi(currentUnit.value)) {
      // checkUnitToken writes unit-<id>, which the unit's UI reads back on load
      await unitsStore.checkUnitToken(unit.id)
      // Trailing slash required: the unit's bundle uses a relative base
      window.open(`${window.location.origin}/${unit.id}/`, '_blank', 'noopener')
      showGreaterApiModal.value = false
      return
    }

    // Legacy path: our embedded copy of the standalone UI, which must match the unit's API version.
    // Logic on which message is shown is inside the ObsoleteApiModal component
    let version = coerce(currentUnit.value?.info.api_version)
    if (version == null) {
      version = coerce('0.0.0')!
    }
    if (versionCheck && !satisfies(version, REQUIRED_API_VERSION)) {
      if (outside(version, REQUIRED_API_VERSION, '>')) {
        showGreaterApiModal.value = true
      } else {
        showObsoleteApiModal.value = true
      }
    } else {
      await unitsStore.checkUnitToken(unit.id)
      const routeData = router.resolve({ path: `/controller/manage/${unit.id}/dashboard` })
      window.open(routeData.href, '_blank')
      showGreaterApiModal.value = false
    }
  } catch (err: any) {
    console.error(err)
    error.value.openUnit = t(getAxiosErrorMessage(err))
  } finally {
    loadingOpenUnit.value = false
  }
}

function openTerminal(unit: Unit) {
  const routeData = router.resolve({
    name: 'ControllerUnitTerminal',
    query: { unitId: unit.id }
  })
  window.open(routeData.href, '_blank')
}

function getKebabMenuItems(unit: Unit) {
  const menuItems: Array<NeDropdownItem> = []
  if (unit.registered) {
    menuItems.push(
      {
        id: 'openMetrics',
        label: t('controller.units.open_metrics'),
        icon: faArrowUpRightFromSquare,
        action: () => openMetrics(unit)
      },
      {
        id: 'openLogs',
        label: t('controller.units.open_logs'),
        icon: faArrowUpRightFromSquare,
        action: () => openLogs(unit),
        disabled: !unit.info.fqdn
      },
      {
        id: 'openSsh',
        label: t('controller.units.open_ssh_terminal'),
        icon: faTerminal,
        action: () => openTerminal(unit),
        disabled: !unit.connected
      }
    )
  } else {
    menuItems.push({
      id: 'copyJoinCode',
      label: t('controller.units.copy_join_code'),
      icon: faCopy,
      action: () => copyJoinCode(unit)
    })
  }
  if (unit.info?.version_update ?? '' != '') {
    menuItems.push({
      id: 'scheduleUpdate',
      label:
        unit.info.scheduled_update > 0
          ? t('controller.units.edit_scheduled_image_update')
          : t('standalone.update.update_system'),
      icon: unit.info.scheduled_update > 0 ? faPenToSquare : faCircleArrowUp,
      action: () => emit('scheduleUpdate', unit),
      disabled: !unit.connected || !!unitsStore.unitUpgradingImage.find((id) => id == unit.id)
    })
  }
  if (unit.info.scheduled_update > 0) {
    menuItems.push({
      id: 'cancelScheduledUpdate',
      label: t('controller.units.cancel_scheduled_image_update'),
      icon: faCircleXmark,
      action: () => emit('abortUpdate', unit),
      disabled: !unit.connected
    })
  }
  if (unit.registered && supportsAutomaticSystemUpdates(unit)) {
    menuItems.push({
      id: 'editAutomaticImageUpdates',
      label: t('standalone.update.edit_automatic_image_updates'),
      icon: faCalendarCheck,
      action: () => emit('editAutomaticImageUpdates', unit),
      disabled: !unit.connected
    })
  }
  // apply common menu items
  menuItems.push(
    {
      id: 'upgradeUnitPackages',
      label: t('controller.units.check_packages_updates'),
      icon: faArrowsRotate,
      action: () => emit('upgradeUnitPackages', unit),
      disabled: !unit.connected || !!unitsStore.unitUpdatingPackages.find((id) => id == unit.id)
    },
    {
      id: 'refreshUnitInfo',
      label: t('controller.units.sync_unit_info'),
      icon: faCloudArrowUp,
      action: () => refreshUnitInfo(unit),
      disabled: !unit.connected
    }
  )
  // add admin menu items
  if (loginStore.isAdmin) {
    menuItems.push(
      {
        id: 'divider1'
      },
      {
        id: 'removeUnit',
        label: t('controller.units.remove_unit'),
        icon: faTrash,
        action: () => maybeShowRemoveUnitModal(unit),
        danger: true
      }
    )
  }
  return menuItems
}

async function refreshUnitInfo(unit: Unit) {
  await unitsStore.getUnitInfo(unit.id)
  emit('reloadData')
}

function copyJoinCode(unit: Unit) {
  if (unit.join_code) {
    navigator.clipboard.writeText(unit.join_code)
  }
}

function openMetrics(unit: Unit) {
  window.open(
    `https://${defaultsStore.fqdn}${defaultsStore.grafanaPath}/d/W3S__804z/unit-metrics?var-unit=${unit.id}`
  )
}

function openLogs(unit: Unit) {
  const unitFqdn = unit.info.fqdn

  if (unitFqdn) {
    window.open(
      `https://${defaultsStore.fqdn}${defaultsStore.grafanaPath}/d/liz0yRCZz/logs?var-hostname=${unitFqdn}&var-level=error`
    )
  }
}

function dontShowAgainHideOpenUnitPopupsTooltip() {
  hideOpenUnitPopupsTooltip.value = true
  savePreference('hideOpenUnitPopupsTooltip', true, loginStore.username)
}

function getSubscriptionLabel(subscriptionType: string) {
  switch (subscriptionType) {
    case 'community':
      return t('controller.units.subscription_community')
    case 'enterprise':
      return t('controller.units.subscription_enterprise')
    default:
      return t('controller.units.subscription_none')
  }
}

async function maybeShowRemoveUnitModal(unit: Unit) {
  if (unit.registered || (unit.groups && unit.groups.length > 0)) {
    showRemoveUnitModal(unit)
  } else {
    await unitsStore.removeUnit(unit.id)

    // remove unit credentials from local storage
    deleteFromStorage(`unit-${unit.id}`)

    emit('reloadData')
  }
}

function showRemoveUnitModal(unit: Unit) {
  currentUnit.value = unit
  isShownRemoveUnitModal.value = true
}
</script>

<template>
  <div>
    <!-- openUnit error modal -->
    <NeInlineNotification
      v-if="error.openUnit"
      kind="error"
      :title="t('error.cannot_open_unit')"
      :description="error.openUnit"
      :close-aria-label="t('common.close')"
      class="mb-6"
    />
    <NeTable :aria-label="t('controller.units.units')" card-breakpoint="xl">
      <NeTableHead>
        <NeTableHeadCell>
          {{ t('controller.units.unit_name') }}
        </NeTableHeadCell>
        <NeTableHeadCell>
          {{ t('controller.units.description') }}
        </NeTableHeadCell>
        <NeTableHeadCell>
          {{ t('controller.units.groups') }}
        </NeTableHeadCell>
        <NeTableHeadCell>
          {{ t('controller.units.status') }}
        </NeTableHeadCell>
        <NeTableHeadCell>
          {{ t('controller.units.installed_version') }}
        </NeTableHeadCell>
        <NeTableHeadCell>
          <!-- no header for actions -->
        </NeTableHeadCell>
      </NeTableHead>
      <NeTableBody>
        <NeTableRow v-for="item in paginatedItems" :key="item.id">
          <!-- unit name -->
          <NeTableCell :data-label="t('controller.units.unit_name')">
            <div class="space-y-1">
              <!-- unit name -->
              <div>
                <div v-if="item.info.unit_name" class="flex items-center gap-2">
                  <NeTooltip interactive>
                    <template #trigger>
                      <font-awesome-icon
                        :icon="item.info.subscription_type === 'enterprise' ? faAward : faUsers"
                        class="h-4 w-4"
                        aria-hidden="true"
                      />
                    </template>
                    <template #content>
                      {{ getSubscriptionLabel(item.info.subscription_type) }}
                    </template>
                  </NeTooltip>
                  {{ item.info.unit_name }}
                </div>
                <template v-else>
                  {{ item.id || '-' }}
                </template>
              </div>
              <!-- more info button -->
              <div v-if="item.registered">
                <NeTooltip interactive :max-width="450">
                  <template #trigger>
                    <NeButton size="sm" kind="tertiary" class="-mx-2">
                      {{ t('common.more_info') }}
                    </NeButton>
                  </template>
                  <template #content>
                    <div class="space-y-1 px-2 py-1">
                      <!-- hostname -->
                      <div>
                        <span class="mr-2 inline-block font-semibold">
                          {{ t('controller.units.hostname') }}:
                        </span>
                        <span class="text-gray-300 dark:text-gray-600">
                          {{ item.info.fqdn || '-' }}
                        </span>
                      </div>
                      <!-- unit id -->
                      <div>
                        <span class="mr-2 inline-block font-semibold">
                          {{ t('controller.units.unit_id') }}:
                        </span>
                        <span class="text-gray-300 dark:text-gray-600">
                          {{ item.id }}
                        </span>
                      </div>
                      <!-- data received -->
                      <div v-if="item.vpn.bytes_rcvd">
                        <span class="mr-2 inline-block font-semibold">
                          {{ t('controller.units.data_received') }}:
                        </span>
                        <span class="text-gray-300 dark:text-gray-600">
                          {{ byteFormat1024(Number(item.vpn.bytes_rcvd)) }}
                        </span>
                      </div>
                      <!-- data sent -->
                      <div v-if="item.vpn.bytes_sent">
                        <span class="mr-2 inline-block font-semibold">
                          {{ t('controller.units.data_sent') }}:
                        </span>
                        <span class="text-gray-300 dark:text-gray-600">
                          {{ byteFormat1024(Number(item.vpn.bytes_sent)) }}
                        </span>
                      </div>
                      <!-- connected since -->
                      <div v-if="item.vpn.connected_since">
                        <span class="mr-2 inline-block font-semibold">
                          {{ t('controller.units.connected_since') }}:
                        </span>
                        <span class="text-gray-300 dark:text-gray-600">
                          {{
                            formatDateLoc(
                              new Date(Number(item.vpn.connected_since) * 1000),
                              'PPpp'
                            ) || '-'
                          }}
                        </span>
                      </div>
                      <!-- real address -->
                      <div v-if="item.vpn.real_address">
                        <span class="mr-2 inline-block font-semibold">
                          {{ t('controller.units.real_address') }}:
                        </span>
                        <span class="text-gray-300 dark:text-gray-600">
                          {{ item.vpn.real_address || '-' }}
                        </span>
                      </div>
                      <!-- virtual address -->
                      <div v-if="item.vpn.virtual_address">
                        <span class="mr-2 inline-block font-semibold">
                          {{ t('controller.units.virtual_address') }}:
                        </span>
                        <span class="text-gray-300 dark:text-gray-600">
                          {{ item.vpn.virtual_address || '-' }}
                        </span>
                      </div>
                    </div>
                  </template>
                </NeTooltip>
              </div>
            </div>
          </NeTableCell>
          <NeTableCell :data-label="t('controller.units.description')">
            {{ item.info.description || '-' }}
          </NeTableCell>
          <NeTableCell>
            <template v-if="item.groups == undefined || item.groups.length < 1"> - </template>
            <template v-else>
              {{ item.groups.map((group: string) => group).join(', ') }}
            </template>
          </NeTableCell>
          <!-- status -->
          <NeTableCell :data-label="t('controller.units.status')">
            <div class="flex items-center gap-2">
              <template v-if="item.connected">
                <!-- connected unit -->
                <font-awesome-icon
                  :icon="faCircleCheck"
                  class="h-4 w-4 text-green-700 dark:text-green-500"
                  aria-hidden="true"
                />
                <span>{{ t('controller.units.connected') }}</span>
              </template>
              <template v-else-if="item.registered">
                <!-- registered unit, but not connected -->
                <font-awesome-icon :icon="faCircleXmark" class="h-4 w-4" aria-hidden="true" />
                <span>{{ t('controller.units.not_connected') }}</span>
              </template>
              <template v-else>
                <!-- unit not registered yet -->
                <font-awesome-icon :icon="faCircleXmark" class="h-4 w-4" aria-hidden="true" />
                <span>{{ t('controller.units.not_registered_yet') }}</span>
              </template>
            </div>
          </NeTableCell>
          <!-- installed version -->
          <NeTableCell :data-label="t('controller.units.installed_version')">
            <span v-if="item.info.version" class="flex flex-wrap items-center gap-2">
              <span>{{ item.info.version }}</span>
              <template v-if="item.connected">
                <template v-if="unitsStore.unitUpgradingImage.find((id) => id == item.id)">
                  <!-- the wrapper of the tooltip gets the focus: only there the focus opens the tooltip -->
                  <NeTooltip
                    trigger-event="mouseenter focus"
                    tabindex="0"
                    class="flex rounded-full focus:outline-hidden focus-visible:ring-2 focus-visible:ring-primary-500 dark:focus-visible:ring-primary-300"
                  >
                    <template #trigger>
                      <NeBadgeV2 kind="blue">
                        <FontAwesomeIcon :icon="faSync" class="size-4" aria-hidden="true" />
                        {{ t('controller.units.updating_image') }}
                      </NeBadgeV2>
                    </template>
                    <template #content>
                      <div>
                        {{ t('controller.units.updating_image_description') }}
                      </div>
                    </template>
                  </NeTooltip>
                </template>
                <template v-else-if="item.info.scheduled_update > 0">
                  <!-- the wrapper of the tooltip gets the focus: only there the focus opens the tooltip -->
                  <NeTooltip
                    trigger-event="mouseenter focus"
                    tabindex="0"
                    class="flex rounded-full focus:outline-hidden focus-visible:ring-2 focus-visible:ring-primary-500 dark:focus-visible:ring-primary-300"
                  >
                    <template #trigger>
                      <NeBadgeV2 kind="blue">
                        <FontAwesomeIcon :icon="faClock" class="size-4" aria-hidden="true" />
                        {{ t('controller.units.scheduled_image_update') }}
                      </NeBadgeV2>
                    </template>
                    <template #content>
                      <div>
                        {{
                          t('controller.units.scheduled_image_update_tooltip', {
                            version: item.info.version_update,
                            date: new Date(item.info.scheduled_update * 1000).toLocaleString()
                          })
                        }}
                      </div>
                    </template>
                  </NeTooltip>
                </template>
                <template v-else-if="item.info.version_update">
                  <!-- the wrapper of the tooltip gets the focus: only there the focus opens the tooltip -->
                  <NeTooltip
                    trigger-event="mouseenter focus"
                    tabindex="0"
                    class="flex rounded-xs focus:outline-hidden focus-visible:ring-2 focus-visible:ring-primary-500 dark:focus-visible:ring-primary-300"
                  >
                    <template #trigger>
                      <FontAwesomeIcon
                        :icon="faTriangleExclamation"
                        class="size-4 text-amber-700 dark:text-amber-500"
                        aria-hidden="true"
                      />
                      <span class="sr-only">
                        {{ t('controller.units.image_update_available') }}
                      </span>
                    </template>
                    <template #content>
                      {{
                        t('controller.units.image_update_available_tooltip', {
                          version: item.info.version_update
                        })
                      }}
                    </template>
                  </NeTooltip>
                </template>
                <!-- automatic image updates -->
                <!-- the wrapper of the tooltip gets the focus: only there the focus opens the tooltip -->
                <NeTooltip
                  v-if="getAutomaticImageUpdatesStatus(item) === 'enabled'"
                  trigger-event="mouseenter focus"
                  tabindex="0"
                  class="flex rounded-xs focus:outline-hidden focus-visible:ring-2 focus-visible:ring-primary-500 dark:focus-visible:ring-primary-300"
                >
                  <template #trigger>
                    <FontAwesomeIcon
                      :icon="faCalendarCheck"
                      class="size-4 text-indigo-500 dark:text-indigo-300"
                      aria-hidden="true"
                    />
                    <span class="sr-only">
                      {{ t('standalone.update.automatic_image_updates') }}:
                      {{ automaticImageUpdatesSchedules.get(item.id)!.days }},
                      {{
                        t('standalone.update.time_window', {
                          start: automaticImageUpdatesSchedules.get(item.id)!.start,
                          end: automaticImageUpdatesSchedules.get(item.id)!.end,
                          timezone: item.info.automatic_system_updates!.timezone
                        })
                      }}
                    </span>
                  </template>
                  <template #content>
                    <p class="font-medium">{{ t('standalone.update.automatic_image_updates') }}</p>
                    <p>{{ automaticImageUpdatesSchedules.get(item.id)!.days }}</p>
                    <p>
                      {{
                        t('standalone.update.time_window', {
                          start: automaticImageUpdatesSchedules.get(item.id)!.start,
                          end: automaticImageUpdatesSchedules.get(item.id)!.end,
                          timezone: item.info.automatic_system_updates!.timezone
                        })
                      }}
                    </p>
                  </template>
                </NeTooltip>
                <!-- the wrapper of the tooltip gets the focus: only there the focus opens the tooltip -->
                <NeTooltip
                  v-else-if="getAutomaticImageUpdatesStatus(item) === 'not_supported'"
                  trigger-event="mouseenter focus"
                  tabindex="0"
                  class="flex rounded-xs focus:outline-hidden focus-visible:ring-2 focus-visible:ring-primary-500 dark:focus-visible:ring-primary-300"
                >
                  <template #trigger>
                    <FontAwesomeIcon
                      :icon="faCircleInfo"
                      class="size-4 text-indigo-500 dark:text-indigo-300"
                      aria-hidden="true"
                    />
                    <span class="sr-only">
                      {{ getAutomaticImageUpdatesNotSupportedReason(item) }}
                    </span>
                  </template>
                  <template #content>
                    {{ getAutomaticImageUpdatesNotSupportedReason(item) }}
                  </template>
                </NeTooltip>
              </template>
            </span>
            <template v-else-if="item.connected">
              <div class="space-x-2">
                <span>{{ t('controller.units.syncing_data') }}</span>
                <NeTooltip>
                  <template #content>{{ t('controller.units.syncing_data_description') }}</template>
                </NeTooltip>
              </div>
            </template>
            <template v-else>-</template>
          </NeTableCell>
          <!-- actions -->
          <NeTableCell :data-label="t('common.actions')">
            <div class="-ml-2.5 flex items-center gap-2 xl:ml-0 xl:justify-end">
              <!-- open unit button -->
              <template v-if="item.connected">
                <NeButton
                  v-if="hideOpenUnitPopupsTooltip"
                  :disabled="loadingOpenUnit && currentUnit?.id == item.id"
                  :loading="loadingOpenUnit && currentUnit?.id == item.id"
                  kind="tertiary"
                  class="shrink-0"
                  @click="openUnit(item)"
                >
                  <template #prefix>
                    <font-awesome-icon
                      :icon="faArrowUpRightFromSquare"
                      class="h-4 w-4"
                      aria-hidden="true"
                    />
                  </template>
                  {{ t('controller.units.open_unit') }}
                </NeButton>
                <!-- show popups warning tooltip -->
                <NeTooltip
                  v-else
                  trigger-event="mouseenter focus"
                  placement="top-end"
                  class="shrink-0"
                >
                  <template #trigger>
                    <NeButton kind="tertiary" @click="openUnit(item)">
                      <template #prefix>
                        <font-awesome-icon
                          :icon="faArrowUpRightFromSquare"
                          class="h-3.5 w-3.5"
                          aria-hidden="true"
                        />
                      </template>
                      {{ t('controller.units.open_unit') }}
                    </NeButton>
                  </template>
                  <template #content>
                    <div>
                      {{ t('controller.units.open_unit_tooltip') }}
                    </div>
                    <NeLink inverted-theme @click="dontShowAgainHideOpenUnitPopupsTooltip">
                      {{ t('common.dont_show_again') }}
                    </NeLink>
                  </template>
                </NeTooltip>
              </template>
              <!-- kebab menu -->
              <NeDropdown :items="getKebabMenuItems(item)" :align-to-right="true" />
            </div>
          </NeTableCell>
        </NeTableRow>
      </NeTableBody>
      <template #paginator>
        <NePaginator
          :current-page="currentPage"
          :total-rows="props.filteredUnits.length"
          :page-size="pageSize"
          :nav-pagination-label="t('ne_table.pagination')"
          :next-label="t('ne_table.go_to_next_page')"
          :previous-label="t('ne_table.go_to_previous_page')"
          :range-of-total-label="t('ne_table.of')"
          :page-size-label="t('ne_table.show')"
          @select-page="
            (page: number) => {
              currentPage = page
            }
          "
          @select-page-size="
            (size: number) => {
              pageSize = size
            }
          "
        />
      </template>
    </NeTable>
    <!-- remove unit modal -->
    <RemoveUnitModal
      :visible="isShownRemoveUnitModal"
      :unit="currentUnit"
      @close="isShownRemoveUnitModal = false"
      @reload-data="emit('reloadData')"
    />
    <!-- Modal that forbids opening units with obsolete API -->
    <NeModal
      :primary-label="t('common.close')"
      :close-aria-label="t('common.close')"
      :title="t('controller.units.cannot_open_unit')"
      :visible="showObsoleteApiModal"
      kind="info"
      @close="showObsoleteApiModal = false"
      @primary-click="showObsoleteApiModal = false"
    >
      {{
        t('controller.units.cannot_open_unit_description', { name: currentUnit?.info.unit_name })
      }}
    </NeModal>
    <!-- Modal that shows a warning if the API version is newer than the required one -->
    <NeModal
      :primary-label="t('controller.units.open_unit')"
      :cancel-label="t('common.close')"
      :close-aria-label="t('common.close')"
      :title="t('controller.units.warning_open_unit')"
      :visible="showGreaterApiModal"
      kind="info"
      @close="showGreaterApiModal = false"
      @primary-click="openUnit(currentUnit!, false)"
    >
      {{ t('controller.units.warning_open_unit_description') }}
    </NeModal>
  </div>
</template>
