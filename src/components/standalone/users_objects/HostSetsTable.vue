<!--
  Copyright (C) 2024 Nethesis S.r.l.
  SPDX-License-Identifier: GPL-3.0-or-later
-->

<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import {
  NeButton,
  NeDropdown,
  NeTable,
  NeTableHead,
  NeTableHeadCell,
  NeTableBody,
  NeTableRow,
  NeTableCell,
  NePaginator,
  useItemPagination,
  NeBadge,
  NeTooltip
} from '@nethesis/vue-components'
import { ref, type PropType } from 'vue'
import { library as faLibrary } from '@fortawesome/fontawesome-svg-core'
import {
  faAddressCard,
  faArrowRight,
  faArrowsLeftRightToLine,
  faBoxArchive,
  faDesktop,
  faMagnifyingGlassPlus,
  faPenToSquare,
  faTrash
} from '@fortawesome/free-solid-svg-icons'
import HostSetRecords from './HostSetRecords.vue'
import { useRouter, useRoute } from 'vue-router'
import { getStandaloneRoutePrefix } from '@/lib/router'
import { type HostSet } from '@/composables/useHostSets'
import { useObjects } from '@/composables/useObjects'

const props = defineProps({
  filteredHostSets: {
    type: Array as PropType<HostSet[]>,
    default: () => []
  },
  allHostSets: {
    type: Array as PropType<HostSet[]>,
    default: () => []
  },
  loading: {
    type: Boolean,
    required: true
  }
})

const emit = defineEmits<{
  editHostSet: [item: HostSet]
  deleteHostSet: [item: HostSet]
  showUsagesHostSet: [item: HostSet]
}>()

const { t } = useI18n()
const router = useRouter()
const route = useRoute()
const { getObjectIcon } = useObjects()

const pageSize = ref(10)
const { currentPage, paginatedItems } = useItemPagination(() => props.filteredHostSets, {
  itemsPerPage: pageSize
})

faLibrary.add(faArrowsLeftRightToLine)
faLibrary.add(faAddressCard)
faLibrary.add(faDesktop)
faLibrary.add(faBoxArchive)

function getKebabMenuItems(hostSet: HostSet) {
  const kebabItems = [
    {
      id: 'showUsagesHostSet',
      label: t('standalone.objects.show_usages'),
      icon: faMagnifyingGlassPlus,
      action: () => emit('showUsagesHostSet', hostSet),
      disabled: !hostSet.used,
      danger: false
    }
  ]

  if (isHostSetEditable(hostSet)) {
    kebabItems.push({
      id: 'deleteHostSet',
      label: t('common.delete'),
      icon: faTrash,
      danger: true,
      action: () => emit('deleteHostSet', hostSet),
      disabled: false
    })
  }
  return kebabItems
}

function isHostSetEditable(hostSet: HostSet) {
  return ['host_set', 'host', 'cidr', 'range'].includes(hostSet.subtype)
}

function goToManagementPage(subtype: string) {
  let path = ''

  switch (subtype) {
    case 'dhcp_static_lease':
      path = 'network/dns-dhcp?tab=static-leases'
      break
    case 'dns_record':
      path = 'network/dns-dhcp?tab=dns-records'
      break
    case 'vpn_user':
      path = 'vpn/openvpn-rw'
  }
  router.push(`${getStandaloneRoutePrefix(route)}/${path}`)
}

function getManagementPageLabel(subtype: string) {
  switch (subtype) {
    case 'dhcp_static_lease':
      return t('common.go_to_page', { page: t('standalone.dns_dhcp.tabs.static_leases') })
    case 'dns_record':
      return t('common.go_to_page', { page: t('standalone.dns_dhcp.tabs.dns_records') })
    case 'vpn_user':
      return t('standalone.objects.go_to_rw_accounts')
  }
}
</script>

<template>
  <NeTable
    :aria-label="t('standalone.objects.host_sets')"
    card-breakpoint="xl"
    :loading="loading"
    :skeleton-rows="6"
  >
    <NeTableHead>
      <NeTableHeadCell>
        {{ t('standalone.objects.name') }}
      </NeTableHeadCell>
      <NeTableHeadCell>
        {{ t('standalone.objects.description') }}
      </NeTableHeadCell>
      <NeTableHeadCell>
        {{ t('standalone.objects.type') }}
      </NeTableHeadCell>
      <NeTableHeadCell>
        {{ t('standalone.objects.ip_version') }}
      </NeTableHeadCell>
      <NeTableHeadCell>
        {{ t('standalone.objects.records') }}
      </NeTableHeadCell>
      <NeTableHeadCell>
        <!-- no header for actions -->
      </NeTableHeadCell>
    </NeTableHead>
    <NeTableBody>
      <NeTableRow v-for="item in paginatedItems" :key="item.id">
        <!-- name -->
        <NeTableCell :data-label="t('standalone.objects.name')">
          <div class="flex items-center gap-2">
            <font-awesome-icon
              :icon="getObjectIcon(item.subtype)"
              class="h-4 w-4"
              aria-hidden="true"
            />
            {{ item.name }}
            <NeBadge
              v-if="!item.used"
              kind="secondary"
              :text="t('standalone.objects.not_used')"
              size="xs"
              class="shrink-0"
            />
          </div>
        </NeTableCell>
        <!-- description -->
        <NeTableCell :data-label="t('standalone.objects.description')">
          <!-- long text is cut, the tooltip shows all of it -->
          <NeTooltip
            v-if="item.description && item.description.length > 30"
            trigger-event="mouseenter focus"
            placement="top-start"
          >
            <template #trigger>
              <span
                tabindex="0"
                class="focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:outline-hidden dark:focus-visible:ring-primary-300"
              >
                <span aria-hidden="true">{{ item.description.slice(0, 30) }}…</span>
                <span class="sr-only">{{ item.description }}</span>
              </span>
            </template>
            <template #content>
              <span class="wrap-break-word">{{ item.description }}</span>
            </template>
          </NeTooltip>
          <template v-else>{{ item.description || '-' }}</template>
        </NeTableCell>
        <!-- type -->
        <NeTableCell :data-label="t('standalone.objects.type')">
          {{ t(`standalone.objects.subtype_${item.subtype}`) }}
        </NeTableCell>
        <!-- ip version -->
        <NeTableCell :data-label="t('standalone.objects.ip_version')">
          <template v-if="item.family === 'ipv4'"> IPv4 </template>
          <template v-else-if="item.family === 'ipv6'"> IPv6 </template>
          <template v-else> - </template>
        </NeTableCell>
        <!-- records -->
        <NeTableCell :data-label="t('standalone.objects.records')">
          <HostSetRecords :records="item.ipaddr" :all-host-sets="allHostSets" />
        </NeTableCell>
        <!-- actions -->
        <NeTableCell :data-label="t('common.actions')">
          <div class="-ml-2.5 flex items-center gap-2 xl:ml-0 xl:justify-end">
            <!-- edit button -->
            <NeButton
              v-if="isHostSetEditable(item)"
              kind="tertiary"
              size="lg"
              @click="emit('editHostSet', item)"
            >
              <template #prefix>
                <font-awesome-icon :icon="faPenToSquare" class="h-4 w-4" aria-hidden="true" />
              </template>
              {{ t('common.edit') }}
            </NeButton>
            <!-- go to management page -->
            <NeButton
              v-else
              kind="tertiary"
              class="shrink-0"
              @click="goToManagementPage(item.subtype)"
            >
              <template #prefix>
                <font-awesome-icon :icon="faArrowRight" class="h-4 w-4" aria-hidden="true" />
              </template>
              {{ getManagementPageLabel(item.subtype) }}
            </NeButton>
            <!-- kebab menu -->
            <NeDropdown :items="getKebabMenuItems(item)" :align-to-right="true" />
          </div>
        </NeTableCell>
      </NeTableRow>
    </NeTableBody>
    <template #paginator>
      <NePaginator
        :current-page="currentPage"
        :total-rows="props.filteredHostSets?.length || 0"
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
</template>
