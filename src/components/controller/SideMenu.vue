<!--
  Copyright (C) 2024 Nethesis S.r.l.
  SPDX-License-Identifier: GPL-3.0-or-later
-->

<script setup lang="ts">
import { getControllerRoutePrefix } from '@/lib/router'
import { useLoginStore } from '@/stores/controller/controllerLogin'
import { ref, type Ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { useRoute } from 'vue-router'
import type { IconDefinition } from '@fortawesome/fontawesome-svg-core'
import {
  faGear as fasGear,
  faServer as fasServer,
  faUserGroup as fasUserGroup
} from '@fortawesome/free-solid-svg-icons'
import { faUnitGroups as fasUnitGroups } from '@nethesis/nethesis-solid-svg-icons'
import {
  faGear as falGear,
  faServer as falServer,
  faUnitGroups as falUnitGroups,
  faUserGroup as falUserGroup
} from '@nethesis/nethesis-light-svg-icons'

interface MenuItem {
  name: string
  to: string
  icon?: { active: IconDefinition; inactive: IconDefinition }
  children?: MenuItem[]
}

const { t } = useI18n()
const route = useRoute()
const controllerLogin = useLoginStore()

const navigation: Ref<MenuItem[]> = ref([
  {
    name: 'controller.units.title',
    to: 'units',
    icon: { active: fasServer, inactive: falServer }
  },
  ...(controllerLogin.isAdmin
    ? [
        {
          name: 'controller.unit_groups.title',
          to: 'unit-groups',
          icon: { active: fasUnitGroups, inactive: falUnitGroups }
        }
      ]
    : []),
  ...(controllerLogin.isAdmin
    ? [
        {
          name: 'controller.users.title',
          to: 'users',
          icon: { active: fasUserGroup, inactive: falUserGroup }
        }
      ]
    : []),
  {
    name: 'controller.account_settings.title',
    to: 'account',
    icon: { active: fasGear, inactive: falGear }
  }
])

function isCurrentRoute(itemPath: string) {
  return route.path.includes(itemPath)
}
</script>

<template>
  <li v-for="item in navigation" :key="item.name">
    <router-link
      :to="`${getControllerRoutePrefix()}/${item.to}`"
      :class="[
        isCurrentRoute(item.to)
          ? 'border-l-4 border-primary-700 bg-gray-100 text-gray-900 dark:border-primary-500 dark:bg-gray-800 dark:text-gray-50'
          : 'text-gray-600 hover:text-gray-900 dark:text-gray-300 dark:hover:text-gray-50',
        'group flex cursor-pointer items-center gap-x-3 rounded-md px-3 py-2 text-sm leading-6 font-semibold hover:bg-gray-100 dark:hover:bg-gray-800'
      ]"
    >
      <font-awesome-icon
        :icon="isCurrentRoute(item.to) ? item.icon?.active : item.icon?.inactive"
        class="h-6 w-8 shrink-0"
        aria-hidden="true"
      />
      {{ t(item.name) }}
    </router-link>
  </li>
</template>
