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
  faCloud,
  faMagnifyingGlassPlus,
  faPenToSquare,
  faTrash
} from '@fortawesome/free-solid-svg-icons'
import type { DomainSet } from '@/composables/useDomainSets'

const props = defineProps({
  filteredDomainSets: {
    type: Array as PropType<DomainSet[]>,
    default: () => []
  },
  loading: {
    type: Boolean,
    required: true
  }
})

const emit = defineEmits<{
  editDomainSet: [item: DomainSet]
  deleteDomainSet: [item: DomainSet]
  showUsagesDomainSet: [item: DomainSet]
}>()

const { t } = useI18n()

const pageSize = ref(10)
const { currentPage, paginatedItems } = useItemPagination(() => props.filteredDomainSets, {
  itemsPerPage: pageSize
})

faLibrary.add(faCloud)

function getKebabMenuItems(domainSet: DomainSet) {
  return [
    {
      id: 'showUsagesDomainSet',
      label: t('standalone.objects.show_usages'),
      icon: faMagnifyingGlassPlus,
      action: () => emit('showUsagesDomainSet', domainSet),
      disabled: !domainSet.used
    },
    {
      id: 'deleteDomainSet',
      label: t('common.delete'),
      icon: faTrash,
      danger: true,
      action: () => emit('deleteDomainSet', domainSet)
    }
  ]
}
</script>

<template>
  <NeTable
    :aria-label="t('standalone.objects.domain_sets')"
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
        {{ t('standalone.objects.ip_version') }}
      </NeTableHeadCell>
      <NeTableHeadCell>
        {{ t('standalone.objects.domains') }}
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
            <font-awesome-icon :icon="faCloud" class="h-4 w-4" aria-hidden="true" />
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
        <!-- ip version -->
        <NeTableCell :data-label="t('standalone.objects.ip_version')">
          <template v-if="item.family === 'ipv4'"> IPv4 </template>
          <template v-else-if="item.family === 'ipv6'"> IPv6 </template>
          <template v-else> - </template>
        </NeTableCell>
        <!-- domains -->
        <NeTableCell :data-label="t('standalone.objects.domains')">
          {{ item.domain?.join(', ') }}
        </NeTableCell>
        <!-- actions -->
        <NeTableCell :data-label="t('common.actions')">
          <div class="-ml-2.5 flex items-center gap-2 xl:ml-0 xl:justify-end">
            <!-- edit button -->
            <NeButton kind="tertiary" size="lg" @click="emit('editDomainSet', item)">
              <template #prefix>
                <font-awesome-icon :icon="faPenToSquare" class="h-4 w-4" aria-hidden="true" />
              </template>
              {{ t('common.edit') }}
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
        :total-rows="props.filteredDomainSets?.length"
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
