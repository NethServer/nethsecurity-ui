<!--
  Copyright (C) 2024 Nethesis S.r.l.
  SPDX-License-Identifier: GPL-3.0-or-later
-->

<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { NeButton, NeInlineNotification, NeLink } from '@nethesis/vue-components'
import { NeSkeleton, NeTooltip, NeDropdown, NeBadge } from '@nethesis/vue-components'
import { ref, type PropType, watch, computed, onMounted } from 'vue'
import NeTable from '@/components/standalone/NeTable.vue'
import { isEmpty } from 'lodash-es'
import { type FirewallRule, type RuleType } from '@/stores/standalone/firewall'
import SourceOrDestinationRuleColumn from './SourceOrDestinationRuleColumn.vue'
import {
  faArrowRight,
  faBan,
  faCircleCheck,
  faCircleQuestion,
  faCircleXmark,
  faCopy,
  faEyeSlash,
  faGripVertical,
  faList,
  faPenToSquare,
  faTag,
  faTrash,
  faTriangleExclamation
} from '@fortawesome/free-solid-svg-icons'
import { useHostSets } from '@/composables/useHostSets'
import { useDomainSets } from '@/composables/useDomainSets'
import AutomatedBadge from '@/components/AutomatedBadge.vue'

const props = defineProps({
  rules: {
    type: Array as PropType<FirewallRule[]>,
    required: true
  },
  rulesType: {
    type: String as PropType<RuleType>,
    required: true
  },
  textFilter: {
    type: String,
    required: true
  },
  tagFilter: {
    type: Array as PropType<string[]>,
    required: true
  },
  loadingRules: {
    type: Boolean,
    required: true
  }
})

const emit = defineEmits([
  'reloadRules',
  'editRule',
  'duplicateRule',
  'deleteRule',
  'orderRules',
  'toggleRule'
])

const { t } = useI18n()
const { hostSets, listHostSets, loadingListHostSets, errorListHostSets, errorListHostSetsDetails } =
  useHostSets()
const {
  domainSets,
  listDomainSets,
  loadingListDomainSets,
  errorListDomainSets,
  errorListDomainSetsDetails
} = useDomainSets()

const internalRules = ref<FirewallRule[]>([])

const headers = [
  {
    key: 'vertical-grip'
  },
  {
    label: t('standalone.firewall_rules.name'),
    key: 'name'
  },
  {
    label: t('standalone.firewall_rules.source'),
    key: 'source'
  },
  {
    label: t('standalone.firewall_rules.destination'),
    key: 'destination'
  },
  {
    label: t('standalone.firewall_rules.service'),
    key: 'service'
  },
  {
    label: t('standalone.firewall_rules.action'),
    key: 'action'
  }
]

const ruleDragged = ref<number>()
const indexOver = ref<number>()
const disabledRuleClasses = 'bg-[#fcfdfd]! dark:bg-[#18212f]!'

const isFilterActive = computed(() => !!props.textFilter || props.tagFilter.length > 0)

const filteredRules = computed(() => {
  if (!isFilterActive.value) {
    // no filter
    return internalRules.value
  } else {
    // filter rules
    return internalRules.value.filter((rule) => {
      const matchesTextFilter = !props.textFilter || searchStringInRule(rule, props.textFilter)
      const matchesTagFilter =
        !props.tagFilter.length || rule.ns_tag.some((tag) => props.tagFilter.includes(tag))
      return matchesTextFilter && matchesTagFilter
    })
  }
})

// isEnable follows rule.enabled and rule.active_zone
function isEnabled(rule: FirewallRule): boolean {
  return !!rule.enabled && !!rule.active_zone
}

watch(
  () => props.rules,
  () => {
    internalRules.value = props.rules
  }
)

onMounted(() => {
  listHostSets()
  listDomainSets()
})

function drop(index: number): void {
  indexOver.value = undefined
  if (ruleDragged.value != undefined && ruleDragged.value != index) {
    if (ruleDragged.value - index < 0) {
      internalRules.value.splice(index - 1, 0, ...internalRules.value.splice(ruleDragged.value, 1))
    } else {
      internalRules.value.splice(index, 0, ...internalRules.value.splice(ruleDragged.value, 1))
    }
    emit('orderRules', internalRules.value)
  }
}

function getServiceText(rule: FirewallRule) {
  switch (rule.ns_service) {
    case '*':
      return t('common.any')
    case 'custom':
      return t(
        'standalone.firewall_rules.service_ports',
        {
          protocols: rule.proto.join('/').toUpperCase(),
          ports: rule.dest_port.join(', ')
        },
        rule.dest_port.length
      )
    default:
      return rule.ns_service
  }
}

function getRuleKebabMenuItems(rule: FirewallRule) {
  return [
    {
      id: 'enableOrDisable',
      label: rule.enabled ? t('common.disable') : t('common.enable'),
      icon: rule.enabled ? faCircleXmark : faCircleCheck,
      action: () => emit('toggleRule', rule)
    },
    {
      id: 'duplicate',
      label: t('standalone.firewall_rules.duplicate'),
      icon: faCopy,
      action: () => emit('duplicateRule', rule)
    },
    {
      id: 'delete',
      label: t('common.delete'),
      icon: faTrash,
      action: () => emit('deleteRule', rule),
      danger: true
    }
  ]
}

function getRuleActionIcon(ruleTarget: string) {
  switch (ruleTarget) {
    case 'ACCEPT':
      return faArrowRight
    case 'DROP':
    case 'REJECT':
      return faBan
    case 'NOTRACK':
      return faEyeSlash
    default:
      return faCircleQuestion
  }
}

function getRuleActionColor(rule: FirewallRule) {
  if (!isEnabled(rule)) {
    return 'text-gray-500 dark:text-gray-400'
  }

  switch (rule.target) {
    case 'ACCEPT':
      return 'text-green-700 dark:text-green-500'
    case 'DROP':
    case 'REJECT':
      return 'text-rose-700 dark:text-rose-500'
    case 'NOTRACK':
      return 'text-gray-700 dark:text-gray-500'
    default:
      return ''
  }
}

function searchStringInRule(rule: FirewallRule, queryText: string) {
  const regex = /[^a-zA-Z0-9]/g
  queryText = queryText.replace(regex, '')
  let found = false

  // search in string attributes
  found = ['name', 'src', 'dest', 'ns_service', 'target'].some((attrName) => {
    const attrValue = rule[attrName as keyof FirewallRule] as string
    return new RegExp(queryText, 'i').test(attrValue?.replace(regex, ''))
  })

  if (found) {
    return true
  }

  // search in source addresses
  found = !!rule.src_ip?.some((addr) => {
    return Object.values(addr).some((value) => {
      return new RegExp(queryText, 'i').test(value?.replace(regex, ''))
    })
  })

  if (found) {
    return true
  }

  // search in destination addresses
  found = !!rule.dest_ip?.some((addr) => {
    return Object.values(addr).some((value) => {
      return new RegExp(queryText, 'i').test(value?.replace(regex, ''))
    })
  })

  if (found) {
    return true
  }

  // search in array attributes
  found = ['src_mac', 'proto', 'dest_port', 'ns_tag'].some((attrName) => {
    const attrValue = rule[attrName as keyof FirewallRule] as string[]

    return attrValue?.some((value) => {
      return new RegExp(queryText, 'i').test(value?.replace(regex, ''))
    })
  })

  if (found) {
    return true
  }
  return false
}
</script>

<template>
  <div>
    <!-- list host sets error notification -->
    <NeInlineNotification
      v-if="errorListHostSets"
      kind="error"
      :title="t('error.cannot_retrieve_host_sets')"
      :description="errorListHostSets"
      class="mb-5"
    >
      <template v-if="errorListHostSetsDetails" #details>
        {{ errorListHostSetsDetails }}
      </template>
    </NeInlineNotification>
    <!-- list domain sets error notification -->
    <NeInlineNotification
      v-if="errorListDomainSets"
      kind="error"
      :title="t('error.cannot_retrieve_domain_sets')"
      :description="errorListDomainSets"
      class="mb-5"
    >
      <template v-if="errorListDomainSetsDetails" #details>
        {{ errorListDomainSetsDetails }}
      </template>
    </NeInlineNotification>
    <!-- rules table -->
    <NeTable
      v-if="loadingRules || !isEmpty(filteredRules)"
      :data="filteredRules"
      :headers="headers"
      :style="'card'"
      class="border-spacing-y-1!"
    >
      <template #tbody>
        <tbody>
          <template v-if="loadingRules">
            <tr>
              <td :colspan="headers.length">
                <NeSkeleton :lines="8" size="lg" />
              </td>
            </tr>
          </template>
          <template v-else>
            <template v-for="(rule, index) in filteredRules" :key="rule.id">
              <!-- drop target -->
              <tr
                v-if="!isFilterActive"
                :class="[
                  indexOver == index ? 'drop-over drop-target' : '',
                  ruleDragged != undefined ? 'drop-active' : ''
                ]"
                class="drop-target"
                @dragenter="indexOver = index"
                @dragleave="indexOver = undefined"
                @drop.prevent="drop(index)"
                @dragover.prevent
              >
                <td :colspan="headers.length + 1"></td>
              </tr>
              <!-- drop target disabled beacause of filter -->
              <tr v-else class="drop-target">
                <td :colspan="headers.length + 1"></td>
              </tr>
              <!-- rule -->
              <tr
                :class="{ 'opacity-30': ruleDragged == index }"
                :draggable="!isFilterActive"
                @dragend="ruleDragged = undefined"
                @dragstart="ruleDragged = index"
              >
                <!-- vertical grip -->
                <td
                  v-if="!isFilterActive"
                  :class="[
                    'cursor-move text-center hover:bg-gray-100 hover:dark:bg-gray-700',
                    !isEnabled(rule) ? disabledRuleClasses : ''
                  ]"
                >
                  <FontAwesomeIcon :icon="faGripVertical" />
                </td>
                <!-- cannot drag & drop rules with active filter -->
                <td v-else :class="!isEnabled(rule) ? disabledRuleClasses : ''">
                  <NeTooltip trigger-event="mouseenter focus" placement="top-start">
                    <template #trigger>
                      <FontAwesomeIcon
                        :icon="faGripVertical"
                        class="cursor-not-allowed opacity-50"
                      />
                    </template>
                    <template #content>
                      {{ t('standalone.firewall_rules.clear_filter_to_sort_rules') }}
                    </template>
                  </NeTooltip>
                </td>
                <!-- name -->
                <td :class="!isEnabled(rule) ? disabledRuleClasses : ''">
                  <div
                    class="flex w-full items-center justify-between gap-2 border-r border-gray-200 pr-4 dark:border-gray-600"
                  >
                    <div class="flex-1">
                      <div :class="{ 'opacity-50': !isEnabled(rule) }">
                        {{ rule.name }}
                      </div>
                      <div v-if="!rule.active_zone">
                        <NeTooltip trigger-event="mouseenter focus" placement="top-start">
                          <template #trigger>
                            <NeBadge
                              kind="warning"
                              size="xs"
                              class="mt-2"
                              :icon="faTriangleExclamation"
                              :text="t('standalone.firewall_rules.inactive')"
                            />
                          </template>
                          <template #content>
                            {{ t('standalone.firewall_rules.zone_no_longer_exists') }}
                          </template>
                        </NeTooltip>
                      </div>
                      <div v-else-if="!rule.enabled">
                        <NeTooltip trigger-event="mouseenter focus" placement="top-start">
                          <template #trigger>
                            <NeBadge
                              kind="secondary"
                              size="xs"
                              class="mt-2"
                              :icon="faCircleXmark"
                              :text="t('common.disabled')"
                            />
                          </template>
                          <template #content>
                            {{ t('standalone.firewall_rules.disabled_rule') }}
                          </template>
                        </NeTooltip>
                      </div>
                    </div>
                    <div class="flex flex-wrap items-center justify-end gap-4">
                      <!-- logging info -->
                      <NeTooltip v-if="rule.log" trigger-event="mouseenter focus">
                        <template #trigger>
                          <NeLink>
                            <FontAwesomeIcon
                              :icon="faList"
                              :class="[
                                'h-4',
                                'w-4',
                                isEnabled(rule)
                                  ? 'text-indigo-800 dark:text-indigo-300'
                                  : 'text-gray-500 opacity-50 dark:text-gray-400'
                              ]"
                            />
                          </NeLink>
                        </template>
                        <template #content>
                          <span> {{ t('standalone.firewall_rules.logging_enabled') }} </span>
                        </template>
                      </NeTooltip>
                      <!-- tags -->
                      <NeTooltip v-if="rule.ns_tag.length > 0" trigger-event="mouseenter focus">
                        <template #trigger>
                          <NeLink>
                            <FontAwesomeIcon
                              :icon="faTag"
                              class="h-4 w-4 text-indigo-800 dark:text-indigo-300"
                            />
                          </NeLink>
                        </template>
                        <template #content>
                          <span>{{ rule.ns_tag?.join(', ') }}</span>
                        </template>
                      </NeTooltip>
                    </div>
                  </div>
                </td>
                <!-- source -->
                <td :class="!isEnabled(rule) ? disabledRuleClasses : ''">
                  <SourceOrDestinationRuleColumn
                    :rule="rule"
                    column-type="source"
                    :rules-type="rulesType"
                    :enabled="isEnabled(rule)"
                    :host-sets="hostSets"
                    :domain-sets="domainSets"
                    :loading-objects="loadingListHostSets || loadingListDomainSets"
                  />
                </td>
                <!-- destination -->
                <td :class="!isEnabled(rule) ? disabledRuleClasses : ''">
                  <SourceOrDestinationRuleColumn
                    :rule="rule"
                    column-type="destination"
                    :rules-type="rulesType"
                    :enabled="isEnabled(rule)"
                    :host-sets="hostSets"
                    :domain-sets="domainSets"
                    :loading-objects="loadingListHostSets || loadingListDomainSets"
                  />
                </td>
                <!-- service -->
                <td :class="!isEnabled(rule) ? disabledRuleClasses : ''">
                  <span :class="{ 'opacity-50': !isEnabled(rule) }">
                    {{ getServiceText(rule) }}
                  </span>
                </td>
                <!-- action -->
                <td :class="!isEnabled(rule) ? disabledRuleClasses : ''">
                  <span :class="['flex items-center gap-x-2', { 'opacity-50': !isEnabled(rule) }]">
                    <font-awesome-icon
                      :icon="getRuleActionIcon(rule.target)"
                      :class="getRuleActionColor(rule)"
                    />
                    {{ rule.target }}
                  </span>
                </td>
                <td v-if="rule.ns_tag.includes('automated')">
                  <span class="flex justify-end">
                    <AutomatedBadge />
                  </span>
                </td>
                <td v-else :class="!isEnabled(rule) ? disabledRuleClasses : ''">
                  <!-- edit and kebab menu -->
                  <div class="flex justify-end gap-2">
                    <NeButton kind="tertiary" @click="emit('editRule', rule)">
                      <template #prefix>
                        <font-awesome-icon
                          :icon="faPenToSquare"
                          class="h-4 w-4"
                          aria-hidden="true"
                        />
                      </template>
                      {{ t('common.edit') }}
                    </NeButton>
                    <NeDropdown :items="getRuleKebabMenuItems(rule)" :align-to-right="true" />
                  </div>
                </td>
              </tr>
            </template>
          </template>
          <tr
            :class="[
              indexOver == internalRules.length ? 'drop-over' : '',
              ruleDragged != undefined ? 'drop-active' : ''
            ]"
            class="drop-target"
            @dragenter="indexOver = internalRules.length"
            @dragleave="indexOver = undefined"
            @drop.prevent="drop(internalRules.length)"
            @dragover.prevent
          >
            <td :colspan="headers.length"></td>
          </tr>
        </tbody>
      </template>
    </NeTable>
  </div>
</template>

<style scoped>
@reference "@/assets/main.css";

tr.drop-target > td {
  @apply bg-transparent py-1;
}

tr.drop-over > td {
  @apply bg-cyan-100 py-7 dark:bg-cyan-900;
}
</style>
